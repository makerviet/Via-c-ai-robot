# Nông trại 3D Làng Maker

Một nông trại 52 × 40 m trên trình duyệt, có nhà tằm, vườn dâu, vườn chanh, hoa hồng, hoa đào, hoa mai, trạm sạc và năm robot VIA C bản phổ biến đang làm việc. Robot có vòng đỏ dưới chân ở sân làng là của người học.

![Toàn cảnh nông trại](images/nong-trai/toan-canh.jpg)

## Ba cách lập trình, cùng một bộ lệnh

| Người học | Công cụ | Trạng thái |
| --- | --- | --- |
| Trẻ em | Khối kéo thả ngay trên trang, làm theo kiểu ThingBlock | Chạy được. **Chưa phải ThingBlock thật**, cần tài liệu mở rộng của ThingBlock để nối |
| Học sinh cấp 3, sinh viên | Python qua ROS 2 | Đã chạy thử trên ROS 2 Jazzy |
| Học sinh cấp 3, sinh viên | C++ qua ROS 2 | Đã chạy thử trên ROS 2 Jazzy |

Các khối tự đổi thành mã Python và C++ tương đương. Nút **Chép đề cho Cú AI** chép đề bài, danh sách lệnh và bài đang làm để dán vào Cú AI. Chưa có kết nối trực tiếp với Cú AI.

![Lập trình robot bắt sâu](images/nong-trai/lap-trinh.jpg)

## Chạy trên máy

Chỉ xem và lập trình khối:

```bash
python tools/run_farm.py
```

Lập trình bằng ROS 2 (cần ROS 2 Jazzy và gói `python3-websockets`):

```bash
cd ros2 && colcon build && source install/setup.bash
ros2 launch via_com_farm nong_trai.launch.py     # cửa sổ 1: cầu nối
python ../tools/run_farm.py --ros                # cửa sổ 2: mở nông trại, tự nối
ros2 run via_com_farm bai_mau                    # cửa sổ 3: bài mẫu Python
ros2 run via_com_farm_cpp bai_lam                # hoặc bài mẫu C++
```

Bài Python của bạn chạy thẳng bằng `python bai_cua_toi.py`. Bài C++ thì dán vào `ros2/via_com_farm_cpp/src/bai_lam.cpp` rồi `colcon build` lại. Giữ trang nông trại hiện trên màn hình khi chạy, vì trình duyệt ngừng vẽ và robot sẽ đứng lại khi trang bị ẩn.

## Các module ROS 2

| Module | Topic | Kiểu | Chiều |
| --- | --- | --- | --- |
| Di chuyển | `/cmd_vel` | `geometry_msgs/Twist` | nhận, tối đa 0,4 m/s; quá 0,5 giây không có lệnh mới thì dừng |
| Tự tìm đường | `/goal_pose` | `geometry_msgs/PoseStamped`, hệ `map` | nhận |
| Tay máy | `/joint_command` | `sensor_msgs/JointState` | nhận, radian; cột nâng `nang` tính bằng mét |
| Nhiệm vụ | `/task` | `std_msgs/String`, ví dụ `di_toi luong_dau_3` | nhận; `dung` để dừng |
| Nhiệm vụ | `/task_status` | JSON: `seq`, `task`, `state` (`idle`, `running`, `done`, `failed`), `message` | phát |
| Chọn bài | `/mission` | `std_msgs/String`: `m1` tới `m7` | nhận |
| Định vị | `/odom` và TF `map → odom → base_footprint → base_link` | `nav_msgs/Odometry` | phát |
| Lidar | `/scan` | `sensor_msgs/LaserScan` | phát |
| Camera | `/camera/image_raw/compressed` | `sensor_msgs/CompressedImage`, 320 × 240 | phát |
| Nhận dạng | `/plant_labels` | JSON: khung quanh sâu và hoa tàn trong ảnh | phát |
| Mốc | `/tags` | JSON: địa điểm trong 6 m | phát |
| Khớp, pin | `/joint_states`, `/battery_state` | `JointState`, `BatteryState` | phát |
| Nông trại | `/farm_state` | JSON: tiến độ bài, giỏ lá, hũ sâu, điều kiện để kiểm tra | phát |

Hệ trục theo chuẩn ROS: x về phía đông, y về phía bắc, gốc ở giữa sân làng.

Lệnh cho `/task`, cũng là tên hàm của lớp `ViaC`: `di_toi`, `di_thang`, `quay`, `doi`, `hai_la`, `bat_sau`, `cho_tam_an`, `tia_hoa`, `tuot_la`, `do_phan`, `ve_tram`. Điều kiện cho `kiem_tra`: `thay_sau`, `thay_hoa_tan`, `con_la`, `nong_doi`. Tên các địa điểm nằm ở `DIEM` trong `sim/nong_trai/ban_do.js`.

## Đã kiểm tra gì

- 7 bài nhiệm vụ chạy đạt bằng khối, bằng mã Python và mã C++ do trang sinh ra, không va chạm. Hai bài bắt sâu và tỉa hoa được chạy lại bằng khối sau lần chỉnh vị trí sâu cuối cùng.
- `/cmd_vel`, `/goal_pose`, `/joint_command`, TF, ảnh camera, và các lệnh sai đều đã thử với ROS 2 Jazzy trên Linux.
- Robot nền chạy liên tục 50 phút giả lập không kẹt; robot vườn hoa có 10 lần chạm vật cản nhẹ.

## Giới hạn

- Robot chỉ có động học: không tính lực, bùn, dốc hay trượt xích. Lá, sâu và hoa biến mất theo kịch bản khi tay tới nơi.
- Động tác **hái lá** và **bắt sâu** lấy từ mô phỏng trên bản vẽ. Cho tằm ăn, tỉa hoa, tuốt lá đào và mai **mới là ý tưởng**; đầu kéo và khay rải lá chưa có thiết kế.
- Mốc và nhãn do giả lập trả thẳng, không phải kết quả nhận dạng từ ảnh.
- Chưa thử với Nav2, chưa thử trên robot thật. Kích thước đất là đề xuất, chưa đo.

## Mã nguồn

`sim/nong_trai/` là trang web, không cần bước biên dịch. Sửa mặt bằng ở `ban_do.js`: cảnh 3D, tìm đường và bản vẽ đều đọc từ đó. `robot.json` và `tram.json` sinh từ file STEP trong `hardware/ban-dau/step/` bằng `tools/nong_trai/`.
