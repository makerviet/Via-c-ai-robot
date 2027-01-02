"""Lớp ViaC: điều khiển VIA C trong nông trại 3D bằng những câu lệnh ngắn.

    from via_com_farm.via_c import ViaC
    robot = ViaC()
    robot.di_toi("luong_dau_3")
    robot.hai_la()
    robot.xong()

Mỗi lệnh gửi một dòng chữ lên topic /task rồi chờ /task_status báo xong.
"""
import json
import random
import time

import rclpy
from std_msgs.msg import String


class LoiRobot(RuntimeError):
    """Robot báo không làm được lệnh, kèm lý do."""


class ViaC:
    def __init__(self, cho=20.0):
        rclpy.init()
        self.node = rclpy.create_node("bai_lam")
        self._tt, self._vuon = None, None
        self._gui = self.node.create_publisher(String, "task", 10)
        self.node.create_subscription(String, "task_status", self._nhan_tt, 10)
        self.node.create_subscription(String, "farm_state", self._nhan_vuon, 10)
        print("Đang tìm nông trại 3D ...")
        if not self._doi(lambda: self._tt and self._vuon and self._gui.get_subscription_count() > 0, cho):
            raise LoiRobot("không thấy nông trại 3D: hãy chạy cầu nối và bấm “Nối ROS 2” trên trang")

    def _nhan_tt(self, m):
        self._tt = json.loads(m.data)

    def _nhan_vuon(self, m):
        self._vuon = json.loads(m.data)

    def _doi(self, dk, giay):
        han = time.monotonic() + giay
        while not dk():
            if time.monotonic() > han:
                return False
            rclpy.spin_once(self.node, timeout_sec=0.1)
        return True

    def lenh(self, chu, toi_da=600.0):
        """Gửi một lệnh dạng chữ, ví dụ "di_toi luong_dau_3", chờ robot làm xong."""
        cu = self._tt["seq"]
        print("->", chu)
        self._gui.publish(String(data=chu))
        if not self._doi(lambda: self._tt["seq"] > cu, 5.0):
            raise LoiRobot("nông trại không nhận lệnh, hãy kiểm tra kết nối")
        so = self._tt["seq"]
        if not self._doi(lambda: self._tt["seq"] != so or self._tt["state"] in ("done", "failed"), toi_da):
            raise LoiRobot(f"quá {toi_da:.0f} giây chưa xong: {chu}")
        if self._tt["seq"] != so:
            raise LoiRobot("lệnh bị một chương trình khác thay thế")
        if self._tt["state"] == "failed":
            raise LoiRobot(f"{chu}: {self._tt['message']}")
        luc = self._tt["time"]  # chờ trạng thái vườn mới hơn, để kiem_tra() không đọc số cũ
        self._doi(lambda: self._vuon["time"] >= luc, 2.0)

    def di_toi(self, dia_diem):
        self.lenh(f"di_toi {dia_diem}")

    def di_thang(self, met):
        self.lenh(f"di_thang {met}")

    def quay(self, do):
        self.lenh(f"quay {do}")

    def doi(self, giay):
        self.lenh(f"doi {giay}")

    def hai_la(self):
        self.lenh("hai_la")

    def bat_sau(self):
        self.lenh("bat_sau")

    def cho_tam_an(self):
        self.lenh("cho_tam_an")

    def tia_hoa(self):
        self.lenh("tia_hoa")

    def tuot_la(self):
        self.lenh("tuot_la")

    def do_phan(self):
        self.lenh("do_phan")

    def tuoi(self, giay=8):
        """Tưới khu vườn đang đứng trong số giây cho trước."""
        self.lenh(f"tuoi {giay}")

    def keo_luoi(self):
        self.lenh("keo_luoi")

    def mo_luoi(self):
        self.lenh("mo_luoi")

    def bat_den(self):
        self.lenh("bat_den")

    def tat_den(self):
        self.lenh("tat_den")

    def ve_tram(self):
        self.lenh("ve_tram")

    def kiem_tra(self, dieu_kien):
        """thay_sau, thay_hoa_tan, con_la, nong_doi, dat_kho hoặc nang_gat."""
        if not isinstance(self._vuon.get(dieu_kien), bool):
            raise LoiRobot(f"không có điều kiện “{dieu_kien}”")
        return self._vuon[dieu_kien]

    def gia_tri(self, ten):
        """gio_la, hu_sau, hoa_tan, pin, do_am hoặc anh_sang (ba số cuối là phần trăm)."""
        v = self._vuon.get(ten)
        if isinstance(v, bool) or not isinstance(v, (int, float)):
            raise LoiRobot(f"không có giá trị “{ten}”")
        return v

    @staticmethod
    def ngau_nhien(a, b):
        """Số ngẫu nhiên từ a đến b; hai đầu nguyên thì cho số nguyên."""
        a, b = min(a, b), max(a, b)
        if float(a).is_integer() and float(b).is_integer():
            return random.randint(int(a), int(b))
        return random.uniform(a, b)

    def trang_thai(self):
        """Toàn bộ /farm_state: nhiệm vụ, giỏ lá, hũ sâu, số lần va chạm..."""
        rclpy.spin_once(self.node, timeout_sec=0.2)
        return dict(self._vuon)

    def xong(self):
        v = self._vuon
        print("Hoàn thành nhiệm vụ!" if v["dat"] else "Chạy xong, chưa đạt:", v["tien_do"])
        self.node.destroy_node()
        rclpy.shutdown()
