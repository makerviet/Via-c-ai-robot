"""Cầu nối nông trại 3D Làng Maker <-> ROS 2.

Node này là "server" websocket; trang nông trại (sim/nong_trai) nối vào và gửi
dữ liệu cảm biến 10 lần mỗi giây. Danh sách topic: docs/NONG-TRAI-LANG-MAKER.md.
"""
import asyncio
import base64
import json
import math
import threading

import rclpy
import websockets
from geometry_msgs.msg import PoseStamped, TransformStamped, Twist
from nav_msgs.msg import Odometry
from rclpy.executors import ExternalShutdownException
from rclpy.node import Node
from sensor_msgs.msg import BatteryState, CompressedImage, JointState, LaserScan
from std_msgs.msg import String
from tf2_ros import StaticTransformBroadcaster, TransformBroadcaster

COT_NANG = "nang"  # khớp trượt duy nhất: trang dùng mm, ROS dùng m; các khớp khác: độ <-> radian


def sang_ros(ten, v):
    return v / 1000 if ten == COT_NANG else math.radians(v)


def sang_trang(ten, v):
    return v * 1000 if ten == COT_NANG else math.degrees(v)


def goi_json(d):
    """JSON không có dấu cách, để lớp ViaC bên C++ đọc được mà không cần thư viện."""
    return String(data=json.dumps(d, ensure_ascii=False, separators=(",", ":")))


class CauNoi(Node):
    def __init__(self):
        super().__init__("via_com_farm")
        self.port = self.declare_parameter("port", 4567).value
        self.host = self.declare_parameter("host", "127.0.0.1").value
        self.loop = None
        self.trang = None

        self.p_anh = self.create_publisher(CompressedImage, "camera/image_raw/compressed", 10)
        self.p_scan = self.create_publisher(LaserScan, "scan", 10)
        self.p_odom = self.create_publisher(Odometry, "odom", 10)
        self.p_khop = self.create_publisher(JointState, "joint_states", 10)
        self.p_pin = self.create_publisher(BatteryState, "battery_state", 10)
        self.p_chu = {k: self.create_publisher(String, k, 10) for k in ("tags", "plant_labels", "farm_state", "task_status")}
        self.tf = TransformBroadcaster(self)
        self.tf_tinh = StaticTransformBroadcaster(self)
        self.tf_tinh.sendTransform([self.bien_doi("map", "odom"), self.bien_doi("base_footprint", "base_link")])

        self.create_subscription(Twist, "cmd_vel", lambda m: self.gui({"linear": m.linear.x, "angular": m.angular.z}), 10)
        self.create_subscription(String, "task", lambda m: self.gui({"task": m.data}, can_trang=True), 10)
        self.create_subscription(String, "mission", lambda m: self.gui({"mission": m.data}, can_trang=True), 10)
        self.create_subscription(PoseStamped, "goal_pose", self.nhan_dich, 10)
        self.create_subscription(JointState, "joint_command", self.nhan_khop, 10)

    def bien_doi(self, cha, con, x=0.0, y=0.0, th=0.0, luc=None):
        t = TransformStamped()
        t.header.stamp = luc or self.get_clock().now().to_msg()
        t.header.frame_id, t.child_frame_id = cha, con
        t.transform.translation.x, t.transform.translation.y = x, y
        t.transform.rotation.z, t.transform.rotation.w = math.sin(th / 2), math.cos(th / 2)
        return t

    # --- ROS 2 -> nông trại ---
    def gui(self, d, can_trang=False):
        trang, loop = self.trang, self.loop
        if trang is None or loop is None:
            if can_trang:
                self.get_logger().warning("Chưa có trang nông trại nào nối vào, bỏ qua lệnh.")
            return
        asyncio.run_coroutine_threadsafe(self.gui_ws(trang, json.dumps(d)), loop)

    @staticmethod
    async def gui_ws(trang, chu):
        try:
            await trang.send(chu)
        except websockets.ConnectionClosed:
            pass

    def nhan_dich(self, m):
        if m.header.frame_id not in ("", "map", "odom"):
            self.get_logger().warning(f"goal_pose phải ở hệ map hoặc odom, không phải {m.header.frame_id}")
            return
        q = m.pose.orientation
        th = math.atan2(2 * (q.w * q.z + q.x * q.y), 1 - 2 * (q.y * q.y + q.z * q.z))
        self.gui({"goal": [m.pose.position.x, m.pose.position.y, th]}, can_trang=True)

    def nhan_khop(self, m):
        self.gui({"joints": {k: sang_trang(k, v) for k, v in zip(m.name, m.position)}}, can_trang=True)

    # --- nông trại -> ROS 2 ---
    def phat(self, d):
        luc = self.get_clock().now().to_msg()
        if d.get("image"):
            a = CompressedImage(format="jpeg", data=base64.b64decode(d["image"]))
            a.header.stamp, a.header.frame_id = luc, "camera_link"
            self.p_anh.publish(a)

        li = d["lidar"]
        s = LaserScan(angle_min=li["angle_min"], angle_increment=li["angle_increment"], range_min=0.05,
                      angle_max=li["angle_min"] + li["angle_increment"] * (len(li["ranges"]) - 1), range_max=float(li["range_max"]),
                      ranges=[math.inf if r is None else float(r) for r in li["ranges"]])
        s.header.stamp, s.header.frame_id = luc, "base_link"
        self.p_scan.publish(s)

        p, v = d["pose"], d["velocity"]
        t = self.bien_doi("odom", "base_footprint", float(p["x"]), float(p["y"]), p["theta"], luc)
        self.tf.sendTransform(t)
        o = Odometry(child_frame_id="base_footprint")
        o.header = t.header
        o.pose.pose.position.x, o.pose.pose.position.y = t.transform.translation.x, t.transform.translation.y
        o.pose.pose.orientation = t.transform.rotation
        o.twist.twist.linear.x, o.twist.twist.angular.z = float(v["linear"]), float(v["angular"])
        self.p_odom.publish(o)

        k = JointState(name=list(d["joints"]), position=[float(sang_ros(n, x)) for n, x in d["joints"].items()])
        k.header.stamp = luc
        self.p_khop.publish(k)
        b = BatteryState(percentage=d["battery"] / 100, present=True, voltage=math.nan)
        b.header.stamp = luc
        self.p_pin.publish(b)

        self.p_chu["tags"].publish(goi_json(d["tags"]))
        self.p_chu["plant_labels"].publish(goi_json(d["labels"]))
        self.p_chu["farm_state"].publish(goi_json({"time": d["time"], **d["farm"]}))
        self.p_chu["task_status"].publish(goi_json({"time": d["time"], **d["task"]}))

    async def nhan_trang(self, ws, path=None):
        if self.trang is not None:
            self.get_logger().warning("Có trang nông trại mới, chuyển sang trang mới.")
        self.trang = ws
        self.get_logger().info("Nông trại 3D đã kết nối.")
        try:
            async for m in ws:
                if self.trang is ws:
                    try:
                        self.phat(json.loads(m))
                    except (KeyError, TypeError, ValueError) as e:
                        self.get_logger().warning(f"Bỏ qua gói tin hỏng: {e!r}", throttle_duration_sec=5)
        except websockets.ConnectionClosed:
            pass
        finally:
            if self.trang is ws:
                self.trang = None
                self.get_logger().info("Nông trại 3D đã ngắt.")

    async def phuc_vu(self):
        self.loop = asyncio.get_running_loop()
        async with websockets.serve(self.nhan_trang, self.host, self.port, ping_interval=None, max_size=2**22):
            self.get_logger().info(f"Đang chờ nông trại 3D ở cổng {self.port} ...")
            while rclpy.ok():
                await asyncio.sleep(0.2)


def quay(node):
    try:
        rclpy.spin(node)
    except ExternalShutdownException:
        pass


def main():
    rclpy.init()
    node = CauNoi()
    threading.Thread(target=quay, args=(node,), daemon=True).start()
    try:
        asyncio.run(node.phuc_vu())
    except KeyboardInterrupt:
        pass
    finally:
        rclpy.try_shutdown()


if __name__ == "__main__":
    main()
