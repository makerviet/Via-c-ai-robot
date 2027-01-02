# Nông trại 3D Làng Maker

Một nông trại 96 × 40 m trên trình duyệt, có khu thí nghiệm năng lượng, vườn thông minh, ao cá, chuồng gà, nhà tằm, vườn dâu, vườn chanh, hoa hồng, hoa đào, hoa mai, trạm sạc, gian trưng bày Blue Silk, quầy lưu niệm, Phố Xưởng và sáu robot VIA C: năm robot bản phổ biến, một VIA C Full (v0.4, hai tay, thân gập). Robot có vòng đỏ dưới chân ở sân làng là của người học.

![Toàn cảnh nông trại](images/nong-trai/toan-canh.jpg)

## Tự động hoặc lái tay

Bấm **Lái tay robot**, chọn một trong sáu robot, rồi chọn **Tự động** hoặc **Lái tay**. Cũng có thể bấm thẳng vào robot trong cảnh.

| Phím | Việc |
| --- | --- |
| Mũi tên hoặc W A S D | Tiến, lùi, quay |
| 1 đến 6 | Đổi robot |
| E | Làm việc ở chỗ đang đứng: hái lá, bắt sâu, tỉa hoa, khám cây... |
| Esc | Thôi lái, robot tự làm tiếp |

Muốn nhìn cảnh rộng hơn thì bấm **Thu gọn** trên bảng lái và **Ẩn menu** ở mép phải; bàn phím và tay cầm vẫn lái được.

Điện thoại có nút bấm thay phím. Khi lái tay robot chạy nhanh gấp 3 robot thật. Robot đang được lái không tính điểm bài.

![Lái tay VIA C Full trong vườn mai](images/nong-trai/lai-tay.jpg)

Cắm tay cầm vào máy tính rồi bấm một nút bất kỳ là dùng được:

| Tay cầm | Việc |
| --- | --- |
| Cần trái hoặc phím chữ thập | Tiến, lùi, quay |
| A | Làm việc ở chỗ đang đứng |
| LB, RB | Đổi robot |
| B | Thôi lái |
| Start | Bắt đầu lái |

Robot không đi xuyên nhau: thấy robot khác phía trước thì dừng chờ, nhường đường hoặc tìm lối vòng. Lái tay cũng bị chặn lại như vậy.

## Chạy mượt trên máy yếu

Trang chỉ cần Chrome hoặc Edge, không phải cài gì. Mục **Hình ảnh** ở đầu thẻ Tham quan có ba mức Nhẹ, Vừa, Đẹp và nút **Tự chọn** (mặc định): trang tự đo số hình mỗi giây, chậm thì hạ một mức, máy chạy đều 30 giây thì thử nâng lại một lần.

| | Trước | Nay, mức Đẹp | Nay, mức Nhẹ |
| --- | --- | --- | --- |
| Lệnh vẽ trung bình mỗi khung, nhìn toàn cảnh | khoảng 3.200 | khoảng 580 | khoảng 460 |
| Lệnh vẽ trung bình mỗi khung, trong vườn dâu | khoảng 980 | khoảng 310 | khoảng 190 |
| Tam giác trung bình mỗi khung, nhìn toàn cảnh | khoảng 3,5 triệu | khoảng 2,1 triệu | khoảng 1,5 triệu |

Cách làm nằm ở `muot.js`: gom đồ đứng yên cùng vật liệu thành ít lưới (khối nào bị dời, ẩn, đổi màu thì tự tách ra), bỏ món quá nhỏ ở xa. `cay.js` vẽ bớt lá khi nhìn từ xa. Số trên đếm bằng trình duyệt thử; số hình mỗi giây trên từng loại máy thật chưa đo.

## Vào nhà và vật cản

Xưởng Maker có cửa mở, bên trong có bàn thợ, kệ đồ và robot ở ba chặng lắp (`xuong.js`). Xưởng gỗ, xưởng điện tử và xưởng cơ khí cũng vào được, mỗi xưởng là một phòng lab sáu trạm (`xuong_lab.js`, khung phòng ở `vo_lab.js`): xưởng gỗ làm hộp đựng lá dâu, xưởng điện tử làm cảm biến nhà tằm cắm ThingBot, xưởng cơ khí làm trụ nhôm nâng tay robot. Chọn sai thì hỏng ở trạm sau và được chỉ về trạm cần sửa; chọn không an toàn thì máy không chạy. Bộ máy là đề xuất, chờ danh sách máy thật của xưởng. Giếng, chum nước, cây cau, cột, hàng rào phía nam và robot đều chặn người đi bộ; danh sách ở `VATCAN` trong `ban_do.js`.

## Vườn thông minh và vòng Vườn – Ao – Chuồng

Thẻ **Vườn** điều khiển từng vườn: lưới che, đèn, tưới nhỏ giọt bằng nước ao, độ ẩm đất, ánh sáng, giờ trong ngày. Vườn có thể tự tưới và tự kéo lưới khi cho ngày trôi.

![Vườn chanh buổi trưa, đã kéo lưới và mở tưới](images/nong-trai/vuon-thong-minh.jpg)

![Ban đêm bật đèn vườn](images/nong-trai/vuon-toi.jpg)

Rau lá nuôi gà, phân gà đem ủ rồi bón vườn hoặc thả xuống ao, nước ao tưới lại cho vườn. Các em đổi số gà, số cá, chỗ đưa phân, rồi cho ngày trôi để xem hệ giữ được cân bằng hay không. Ví dụ 30 con gà thả hết phân xuống ao thì sau vài ngày cá thiếu oxy.

**Mọi con số trong mô hình này là giả định**, chọn để thấy quan hệ nhân quả. Không dùng để tính cho vườn thật.

![Ao cá, chuồng gà và sơ đồ vòng khép kín](images/nong-trai/vac.jpg)

Robot phối hợp với vườn qua các lệnh tưới, kéo lưới, mở lưới, bật đèn, tắt đèn và hai cảm biến độ ẩm đất, ánh sáng. Robot **VIA C chăm nước** ở trạm sạc tự ra tưới khi thấy vườn khô.

## Từ làng ảo tới làng Maker thật

Làng là bản mẫu, mỗi khu là một phần ghép có kích thước. Thẻ **Bản vẽ** cho chọn bốn cỡ đất hoặc nhập diện tích đang có, rồi xem sơ đồ xếp thử, danh sách khu và khung đất đúng cỡ trong cảnh 3D.

| Mức | Cỡ đất |
| --- | --- |
| Một phòng | 8 × 8 m, 64 m² |
| Sân trường | 20 × 15 m, 300 m² |
| Nông trại nhỏ | 40 × 25 m, 1.000 m² |
| Cả làng | 96 × 40 m, 3.840 m² |

Bốn mức, các khu rút gọn và cách xếp là **đề xuất**, chưa đo ở địa điểm nào. Mã ở `quy_mo.js`.

![Chọn cỡ đất và xem khung đất trong làng](images/nong-trai/quy-mo.jpg)

## Khu thí nghiệm năng lượng

Nằm ngay phía tây vườn dâu và vườn đào, rộng 25 × 40 m, tức 1.000 m². Đây không phải chỗ trưng bày: các em tự thử, thấy cách nào hay thì đem lắp ra vườn.

![Khu thí nghiệm năng lượng](images/nong-trai/nang-luong-khu.jpg)

| Trạm | Các em thử gì | Đem ra vườn |
| --- | --- | --- |
| 1. Đạp xe phát điện | Chân mình nuôi được đèn, quạt, bơm hay ấm nước | Xe đạp bơm nước |
| 2. Đón nắng | Xoay, ngửa tấm pin, đổi giờ trong ngày, nhìn vòi nước phun cao hay thấp | Hai tấm pin giữ đúng góc đã chọn |
| 3. Đồi gió | Số cánh, độ nghiêng cánh, sức gió | Cột gió |
| 4. Guồng nước | Cửa nước và số ống tre, đưa nước lên cao không cần điện | Bồn nước trên cao, vườn tưới bằng nước tự chảy |
| 5. Khí từ phân gà | Tỉ lệ phân, nước, rau, đậy kín hay hở | Khí sưởi gà con ban đêm |
| 6. Nhà trữ điện | Mấy khối pin, bật món nào để đèn sáng tới sáng | Kho pin |
| 7. Góc chế tác | Nơi tự tay làm đồ thật, nối với các xưởng của làng | |

Tên khái niệm và lời giải thích chỉ hiện sau khi các em đã tự làm được. Không chấm điểm, không xếp hạng.

![Guồng nước](images/nong-trai/nang-luong-guong-nuoc.jpg)

Thử thách cuối là **một ngày không điện lưới**, từ 6 giờ sáng tới 6 giờ hôm sau. Biểu đồ cho thấy lúc nào bơm đứng, vườn tối, robot hay gà con thiếu điện, để các em sửa rồi thử lại. Có nhiều cách làm vườn sống trọn ngày.

![Một ngày không điện lưới](images/nong-trai/nang-luong-mot-ngay.jpg)

Bình thường vườn vẫn nối điện lưới, nên các bài lập trình tưới và chăm vườn không bị ảnh hưởng.

Mỗi trạm là một phần ghép riêng, có cỡ rút gọn và danh sách vật liệu đề xuất trong mục **Dựng thật**, để nơi nhỏ chọn vài trạm, nơi rộng dựng cả khu. **Công suất và sản lượng là giả định**, phải tính và đo lại khi làm thật. Trạm khí và phần pin phải có người lớn lắp.

## Phố Xưởng

| Nhà | Bên trong |
| --- | --- |
| Sân FTC | Sân cỡ thật, nút mở phần mềm Tre Việt |
| Sân và xưởng FANROC | Sân cỡ thật, nút mở phần mềm TiFa |
| Lab in 3D | Sáu trạm thực hành: chọn chi tiết, cắt lớp, in, làm sạch, đo, lắp |
| Xưởng gỗ, điện tử, cơ khí | Đã có sáu trạm mỗi xưởng; bộ máy là đề xuất, chưa theo máy thật |

![Phố Xưởng](images/nong-trai/pho-xuong.jpg)

![Máy in trong Lab in 3D](images/nong-trai/lab-in-3d.jpg)

![Ba xưởng gỗ, điện tử, cơ khí](images/nong-trai/ba-xuong-lab.jpg)

## Nhà tằm, Blue Silk và quầy lưu niệm

![Nhà tằm](images/nong-trai/nha-tam.jpg)

Con tằm có đủ đầu, ba đôi chân ngực, bốn đôi chân bụng, chân đuôi và sừng đuôi, vẽ to hơn thật để dễ nhìn. Gian Blue Silk trưng bày 10 sản phẩm và tư liệu của đội, bấm số để đọc. Quầy lưu niệm có VIA C mini cao 20 cm; vỏ hộp chỉ là minh họa.

![Gian Blue Silk](images/nong-trai/blue-silk.jpg)

![Quầy lưu niệm](images/nong-trai/luu-niem.jpg)

## Ba cách lập trình, cùng một bộ lệnh

| Người học | Công cụ | Trạng thái |
| --- | --- | --- |
| Trẻ em | **ThingBlock**: vùng khối của ThingBlock chạy ngay trên trang, thêm nhóm khối VIA C | Chạy được, 9 bài đều đạt |
| Học sinh cấp 3, sinh viên | Python qua ROS 2 | Đã chạy thử trên ROS 2 Jazzy |
| Học sinh cấp 3, sinh viên | C++ qua ROS 2 | Đã chạy thử trên ROS 2 Jazzy |

Vùng khối lấy nguyên từ gói `thingblock-blocks` của [ThingEdu/thingblock-editor](https://github.com/ThingEdu/thingblock-editor): khối Sự kiện, Điều khiển, Các phép toán và chữ tiếng Việt đều là của ThingBlock. Phần thêm vào chỉ là nhóm khối **VIA C** (đi tới, hái lá, bắt sâu, các cảm biến), viết theo dạng gói ngoại vi của ThingBlock trong `sim/nong_trai/khoi.js`. Chưa đưa vào: biến số, khối tự tạo, xử lý chữ. Nhóm khối VIA C cũng chưa có trong ứng dụng ThingBlock.

Các khối tự đổi thành mã Python và C++ tương đương. Nút **Chép đề cho Cú AI** chép đề bài, danh sách lệnh và bài đang làm để dán vào Cú AI. Chưa có kết nối trực tiếp với Cú AI.

![Lập trình robot bắt sâu](images/nong-trai/lap-trinh.jpg)

## Chạy trên máy

Chỉ xem và lập trình bằng ThingBlock:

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
| Chọn bài | `/mission` | `std_msgs/String`: `m1` tới `m9` | nhận |
| Định vị | `/odom` và TF `map → odom → base_footprint → base_link` | `nav_msgs/Odometry` | phát |
| Lidar | `/scan` | `sensor_msgs/LaserScan` | phát |
| Camera | `/camera/image_raw/compressed` | `sensor_msgs/CompressedImage`, 320 × 240 | phát |
| Nhận dạng | `/plant_labels` | JSON: khung quanh sâu và hoa tàn trong ảnh | phát |
| Mốc | `/tags` | JSON: địa điểm trong 6 m | phát |
| Khớp, pin | `/joint_states`, `/battery_state` | `JointState`, `BatteryState` | phát |
| Nông trại | `/farm_state` | JSON: tiến độ bài, giỏ lá, hũ sâu, điều kiện để kiểm tra | phát |

Hệ trục theo chuẩn ROS: x về phía đông, y về phía bắc, gốc ở giữa sân làng.

Lệnh cho `/task`, cũng là tên hàm của lớp `ViaC`: `di_toi`, `di_thang`, `quay`, `doi`, `hai_la`, `bat_sau`, `cho_tam_an`, `tia_hoa`, `tuot_la`, `do_phan`, `tuoi`, `keo_luoi`, `mo_luoi`, `bat_den`, `tat_den`, `ve_tram`. Điều kiện cho `kiem_tra`: `thay_sau`, `thay_hoa_tan`, `con_la`, `nong_doi`, `dat_kho`, `nang_gat`. Số đọc bằng `gia_tri`: `gio_la`, `hu_sau`, `hoa_tan`, `pin`, `do_am`, `anh_sang`. Tên các địa điểm nằm ở `DIEM` trong `sim/nong_trai/ban_do.js`.

## Đã kiểm tra gì

- 9 bài nhiệm vụ chạy đạt bằng khối ThingBlock, không va chạm. Bản hiện tại thử lại qua ROS 2, cả Python và C++, với bài 1, 8 và 9; các bài 2 đến 7 đã đạt qua ROS 2 ở bản trước. Thêm hai chương trình thử vòng lặp, nếu không thì, phép toán và số ngẫu nhiên, cũng đạt bằng cả ba cách.
- `/cmd_vel`, `/goal_pose`, `/joint_command`, TF, ảnh camera, và các lệnh sai đều đã thử với ROS 2 Jazzy trên Linux.
- Lái tay bằng phím và nút trên điện thoại, đổi robot, trả về tự động đã thử trên trình duyệt. Tay cầm mới thử bằng tín hiệu giả lập, chưa cắm tay cầm thật.
- Sáu robot đi ngẫu nhiên khắp nông trại 25 phút giả lập: không xuyên nhau, không kẹt cứng; có 27 lần chạm vật cản nhẹ và một số chuyến phải bỏ giữa đường. Chạy nền bình thường 20 phút: không chạm.
- Vòng Vườn – Ao – Chuồng đã chạy thử bảy tình huống (mặc định, nhiều gà, không gà, nhiều cá, không tưới...): mặc định giữ cân bằng trong 10 ngày mô phỏng, các tình huống lệch đều cho lời nhắc đúng nguyên nhân.

- Khu thí nghiệm năng lượng: đã thử đủ sáu thí nghiệm, lắp cả sáu món ra vườn và chạy thử sáu cách cho ngày không điện lưới. Chín bài lập trình chạy lại đạt trên trình duyệt, không va chạm; bài 1, 8, 9 chạy lại đạt qua ROS 2 trên đất mới. Chưa thử trên điện thoại thật và chưa thử với trẻ em.

## Giới hạn

- Robot chỉ có động học: không tính lực, bùn, dốc hay trượt xích. Lá, sâu và hoa biến mất theo kịch bản khi tay tới nơi.
- Động tác **hái lá** và **bắt sâu** lấy từ mô phỏng trên bản vẽ. Cho tằm ăn, tỉa hoa, tuốt lá đào và mai **mới là ý tưởng**; đầu kéo và khay rải lá chưa có thiết kế.
- Mốc và nhãn do giả lập trả thẳng, không phải kết quả nhận dạng từ ảnh.
- Chưa thử với Nav2, chưa thử trên robot thật. Van tưới, lưới và đèn nhận lệnh trực tiếp trong mô phỏng, chưa có thiết kế phần cứng. Kích thước đất là đề xuất, chưa đo.

## Mã nguồn

`sim/nong_trai/` là trang web, không cần bước biên dịch. Sửa mặt bằng ở `ban_do.js`: cảnh 3D, tìm đường và bản vẽ đều đọc từ đó. `robot.json` và `tram.json` sinh từ file STEP trong `hardware/ban-dau/step/` bằng `tools/nong_trai/`. `full.json` (VIA C Full) và `mini.json` (VIA C mini) sinh bằng `tools/nong_trai/pack_full_mini.py` từ lưới 3D của dự án, chưa có trong repo. Nhà tằm ở `tam.js`, gian trưng bày và quầy lưu niệm ở `gian.js`, vườn thông minh ở `vuon.js` và `vuon_gd.js`, Phố Xưởng ở `pho.js`, lab in 3D ở `lab3d.js`.

Vùng khối ThingBlock nằm ở `sim/nong_trai/thingblock/` (Apache 2.0, giữ nguyên giấy phép gốc); cập nhật bằng `tools/nong_trai/dong_goi_thingblock.sh`. `sinh_ma.js` đổi khối thành Python và C++. Logo trong `sim/nong_trai/logo/` là ảnh gốc thu nhỏ của Làng Maker, Maker Việt và ThingEdu; huy hiệu Blue Silk là của đội Blue Silk; logo thuộc về các đơn vị đó, không theo giấy phép của mã nguồn.
