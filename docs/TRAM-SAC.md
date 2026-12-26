# Trạm sạc tự động tại vườn

Bản thiết kế 26/12/2026 · **Để xem và góp ý, chưa phải bản vẽ thi công.** Còn các rủi ro an toàn chưa xử lý, xem bên dưới.

![Trạm sạc với robot đậu bên trong, mái pin mặt trời](images/ban-dau/via-com-tram-sac-tong-the.png)

Robot tự lùi vào trạm khi gần hết pin, chạm bốn chốt lò xo 24 V và sạc bằng điện mặt trời. Trạm chiếm khoảng 1 × 1,25 m và không cần kéo điện lưới ra vườn. Trạm khớp với [đế xích của bản đầu](BAN-DAU.md), không phụ thuộc kiểu thân phía trên.

## Robot tự về sạc như thế nào

1. Pin xuống thấp, robot về điểm chờ trước cửa trạm rồi quay lưng lại.
2. Camera lùi nhìn tấm mã AprilTag trên tủ, vừa lùi vừa chỉnh hướng.
3. Miệng ray loe dẫn hai bánh xích vào giữa, đoạn ray thẳng nắn robot ngay ngắn.
4. Bốn chốt đồng có lò xo chạm hai tấm tiếp điểm sau lưng robot.
5. Trạm nhận ra điện trở nhận dạng, robot đóng rơ le, trạm đo điện áp pin (20 đến 29,2 V), đúng thì mới đóng điện sạc. Bình thường các chốt không có điện sạc.
6. Sạc đầy, trạm ngắt điện trước, robot mở rơ le rồi mới chạy ra.

![Ba thời điểm robot lùi vào trạm trong mô phỏng](images/ban-dau/via-com-tram-sac-robot-vao-tram.png)

Trong mô phỏng, robot vào được trạm ở cả bốn kiểu lệch đã thử, lệch ngang tới 9 cm và lệch góc tới 12°. Từ lúc bắt đầu lùi tới lúc sạc mất khoảng 9 giây.

## Kích thước chính

| Hạng mục | Số đo |
| --- | --- |
| Sàn thép, ngang mặt đất | 1,00 × 1,25 m |
| Mái, hai tấm pin 100 W | khoảng 1,06 × 1,08 m, dốc 12° về phía sau |
| Cột trước / cột sau | khoảng 1,68 m / 1,48 m |
| Cột thép hộp mạ kẽm | 60 × 60 × 4 mm |
| Cọc xoắn neo đất | 4 cọc, sâu 0,6 m |
| Tủ điện | rộng 38 cm, sâu 24 cm, cao khoảng 65 cm |
| Khe hở mỗi bên xích | 12 mm |

Cửa vào quay về hướng Bắc để mái dốc về hướng Nam đón nắng.

![Mặt cắt dọc trạm: robot chạm chốt sạc, ắc quy nằm đáy tủ](images/ban-dau/via-com-tram-sac-mat-cat.png)

## Năng lượng (ước tính)

| Khoản | Giá trị |
| --- | --- |
| Một lần sạc đầy robot, pin 24 V 10 Ah | khoảng 300 Wh lấy từ trạm |
| Điện thu được mỗi ngày nắng trung bình | khoảng 560 Wh, tức khoảng 1,8 lần sạc |
| Ắc quy trạm 24 V 50 Ah, dùng 80% | khoảng 1.020 Wh, đủ khoảng 3,4 lần sạc khi không có nắng |
| Thời gian sạc đầy ở dòng 5 A | khoảng 2 đến 2,5 giờ |

Số điện mỗi ngày dựa trên giả định 4 giờ nắng quy đổi và hao hụt 30%. Mùa đông miền Bắc có thể thấp hơn nhiều.

## Chịu gió (ước tính)

Cột mái đạt hệ số an toàn khoảng 2,5 so với mục tiêu 2, theo tải gió ước tính của vùng III. Phép tính chỉ kiểm một cột trước, **chưa kiểm cả khung, kẹp giữ tấm pin và cọc neo**.

Lực nhổ lên mỗi cọc ước tính từ 1 kN trở lên. Trước khi lắp mái, cần kéo thử từng cọc trên đúng đất vườn với ít nhất 1,2 kN. Ở vùng gió IV và V, nên tháo tấm pin trước bão.

## Rủi ro an toàn chưa xử lý

Các điểm dưới đây chưa được sửa trong mô hình, và danh sách có thể còn thiếu. **Cần kỹ sư kết cấu và thợ điện có chuyên môn kiểm tra trước khi chế tạo và sử dụng.**

| Nguy cơ | Hướng xử lý đề xuất |
| --- | --- |
| Mái thấp, xà sau chỉ cao 1,43 m, người lớn dễ va đầu | Bọc cao su cạnh và góc mái, dán vạch phản quang, hoặc nâng mái |
| Mái bị gió bốc khi cọc neo yếu | Kéo thử cọc, tháo tấm pin trước bão |
| Kẹp tay giữa robot và tủ, khe khoảng 11 mm | Còi và đèn báo khi lùi, giới hạn lực đẩy, cảm biến va chạm |
| Tủ kín phơi nắng làm ắc quy quá nóng | Ngắt sạc theo nhiệt độ, thông gió có lưới chắn côn trùng |
| Vật kim loại rơi ngang các chốt gây chập | Chỉ đóng điện khi nhận ra robot, cầu chì sát ắc quy, rơ le trên robot |
| Vấp ray, trượt trên sàn thép ướt | Sơn nổi bật đầu ray, dùng tôn gân chống trượt |
| Sét, điện lưới ngoài trời, dây tấm pin tới khoảng 50 V khi có nắng | Nối đất khung, chống giật 30 mA nếu dùng điện lưới, công tắc ngắt riêng cho dây tấm pin |

## Phần phải thêm trên robot

File STEP của robot **chưa có** các chi tiết sạc này:

- Hai tấm tiếp điểm mạ niken 70 × 52 mm sau lưng, dưới thanh nắm, có gờ cách điện ở giữa.
- Điện trở nhận dạng và cầu chì, để trạm không sạc nhầm robot 12 V.
- Rơ le thường mở, để hai tấm tiếp điểm không có điện khi robot rời trạm. Nếu pin cạn hẳn, rơ le không tự đóng được và phải sạc tay, nên robot cần về trạm khi pin còn dự trữ.
- Camera lùi nhìn rõ tấm mã ở khoảng cách từ 7 cm đến 1,3 m.
- Phần mềm: gói docking của [Nav2](https://docs.nav2.org/jazzy/configuration_and_development/configuration_guide/core_servers/configuring_docking_server/).

## Vật tư chính

| Nhóm | Vật tư | Số lượng |
| --- | --- | --- |
| Nền | Tôn mạ kẽm 3 mm có khe thoát bùn, khung hộp 40 × 40 | 1 bộ |
| Nền | Cọc xoắn neo đất dài 0,6 m | 4 |
| Khung | Cột hộp 60 × 60 × 4 mm, chân đế 12 mm, má ốp | 4 |
| Khung | Xà hộp 40 × 40 × 2 mm | 4 |
| Khung | Ke hình lá thép 4 mm | 8 |
| Dẫn hướng | Ống thép Ø42 uốn loe | 2 |
| Dẫn hướng | Cữ chặn cao su | 2 |
| Điện | Tấm pin mặt trời 100 W, khoảng 1064 × 532 × 35 mm | 2 |
| Điện | Ắc quy LiFePO4 25,6 V 50 Ah có mạch bảo vệ | 1 |
| Điện | Bộ sạc mặt trời loại 75 V, từ 10 A; hai tấm pin đấu nối tiếp, hở mạch khoảng 49 V | 1 |
| Điện | Bộ sạc robot loại tăng và giảm áp, vào 20–30 V, ra 28,0 V, giới hạn 5 A | 1 |
| Điện | Rơ le, cầu chì, công tắc tổng, bộ điều khiển | 1 bộ |
| Tiếp xúc | Chốt đồng lò xo, hành trình 20 mm, chịu ít nhất 10 A | 4 |
| Nhận dạng | Tấm mã AprilTag 36h11 số 0, cạnh 108 mm | 1 |

Khi in tấm mã, dùng tệp gốc của AprilTag, không chụp lại từ mô hình 3D. Kích thước tấm pin cần đo lại theo tấm mua thật. Chưa có báo giá.

## Chưa kiểm

- Camera thật khi ngược nắng, trời tối hoặc mã dính bùn.
- Xích chạy vào trạm trên bùn, đất dốc hoặc đất lún.
- Mạch điện, nhiệt trong tủ, độ bền của chốt sau nhiều lần cắm.
- Cữ chặn cao su: trong mô phỏng robot dừng chủ yếu nhờ lò xo của chốt.

## Cần chốt

- [ ] Vườn đặt trạm ở tỉnh nào, để tính lại gió và nắng.
- [ ] Dùng điện mặt trời, điện lưới, hay cả hai.
- [ ] Giữ mái thấp cho gọn, hay nâng cao để người đi dưới không va đầu.

## Nguồn

- [Pin LiFePO4 24 V 10 Ah, Power-Sonic](https://www.power-sonic.com/product/psl-24100): sạc 28,0 đến 29,2 V, nhiệt độ sạc 0 đến 45 °C. Mẫu này chỉ xả liên tục 15 A, cần đối chiếu với động cơ trước khi mua.
- [Ắc quy LiFePO4 24 V 50 Ah, Renogy](https://ca.renogy.com/content/Datasheet/RBT2450LFP-Datasheet.pdf).
- [Bộ sạc mặt trời MPPT 75/10, Victron](https://www.victronenergy.com/media/pg/Manual_SmartSolar_MPPT_75-10_up_to_100-20/en/technical-specifications.html): chịu tới 75 V.
- [Hướng dẫn TCVN 2737:2023, Viện Khoa học Công nghệ Xây dựng](https://ibst.vn/upload/documents/file_upload/1746602210Huong-dan-TCVN-2737-2023-Phan-2-.pdf): áp lực gió vùng III là 125 daN/m².
- [Số liệu nắng Việt Nam, ProfileSolar](https://profilesolar.com/countries/VN).

File 3D: [`VIA-Com-tram-sac.zip`](../hardware/ban-dau/step/VIA-Com-tram-sac.zip).
