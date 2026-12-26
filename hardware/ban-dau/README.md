# Bản vẽ 3D và linh kiện: VIA Cốm bản đầu

Mô hình hình khối để xem, góp ý và phát triển tiếp, **chưa phải bản vẽ chế tạo**. Giới thiệu robot ở [docs/BAN-DAU.md](../../docs/BAN-DAU.md).

## File STEP

Mỗi file được nén zip cho nhẹ. Bấm vào tên, chọn **Download raw file**, rồi giải nén.

| File | Nội dung | Sau giải nén |
| --- | --- | --- |
| [Cả robot](step/VIA-Com-ca-robot.zip) | Toàn bộ robot, đã lắp đúng vị trí | 22 MB |
| [1. Xoay thân giữa](step/VIA-Com-1-xoay-than-giua.zip) | Tháp đỡ, vòng bi, mâm quay, động cơ xoay | dưới 0,1 MB |
| [2. Trục lên xuống và vai](step/VIA-Com-2-truc-len-xuong-va-vai.zip) | Trụ nhôm, trục vít, động cơ nâng, con trượt, xà vai, ổ cắm tay | 0,4 MB |
| [3. Tay trái](step/VIA-Com-3-tay-trai-bat-sau.zip) | Tay SO-101 với nhíp bắt sâu | 19 MB |
| [4. Tay phải](step/VIA-Com-4-tay-phai-hai-la.zip) | Tay SO-101 với càng hái lá | 19 MB |
| [Trạm sạc](step/VIA-Com-tram-sac.zip) | Nền, mái, ray, tủ điện, chốt sạc | 3 MB |

**Xem nhanh, không cần phần mềm CAD:** chạy `python tools/run_sim.py`, rồi mở `http://localhost:8000/web/robot-ban-dau.html`. Mô hình ở `sim/web/models/via_com_ban_dau.glb`, tạo từ bản STEP trước, nên chi tiết in của tay khác nhẹ so với file hiện tại.

**Xem trên Onshape:** mở [mô hình cả robot](https://cad.onshape.com/documents/977847eb2d5f69829d79fdb5). Ai có tài khoản Onshape đều xem, sao chép và xuất được.

**Tự nhập vào Onshape:** bấm Create, chọn Import, chọn file `.step` đã giải nén, rồi nhập thành Assembly để giữ từng chi tiết. File cả robot đã nhập thử, Onshape không báo lỗi chi tiết nào.

Cần biết khi dùng:

- File STEP và mô hình trên Onshape chưa có khớp chuyển động. Phải gắn lại: thân xoay ±180°, vai trượt 0–480 mm, các khớp của tay.
- Thân, cột và mâm xoay là khối đặc, sửa trực tiếp được.
- Tay SO-101 và servo dùng bản CAD gốc của [SO-ARM100](https://github.com/TheRobotStudio/SO-ARM100), là khối thật. Chi tiết in theo bản CAD mới hơn bản trong mô phỏng, nên vài chỗ khác nhỏ.
- **Cần chỉnh trước khi in:** vòng nối công cụ và camera ở cổ tay đang lấn vào chi tiết tay khoảng 1–2 mm.

## Linh kiện chính

Đếm từ mô hình 3D. Chưa có mã hàng và giá; ốc vít, dây điện và mạch lái chưa liệt kê.

| Nhóm | Linh kiện | Số lượng |
| --- | --- | --- |
| Đế | Vỏ thân nhôm 2 mm gập, sàn nhôm 3 mm, nắp vỏ, cản mềm | 1 bộ |
| Đế | Dải xích cao su rộng 68 mm | 2 |
| Đế | Bánh kéo xích / bánh dẫn hướng / bánh đỡ | 2 / 4 / 6 |
| Đế | Động cơ kéo xích có hộp số | 2 |
| Xoay thân | Vòng bi mâm xoay Ø198 mm | 1 |
| Xoay thân | Động cơ xoay cột | 1 |
| Trục nâng | Trụ nhôm định hình 20×40, dài 689 mm | 2 |
| Trục nâng | Trục vít Tr8 dài 700 mm và đai ốc | 1 bộ |
| Trục nâng | Động cơ NEMA 17 | 1 |
| Trục nâng | Bánh dẫn hướng con trượt | 4 |
| Vai | Xà nhôm 20×40, dài 410 mm | 1 |
| Vai | Ổ cắm tay, đế tay tháo nhanh, chốt khoá lò xo | 2 bộ |
| Tay | Bộ khung in 3D SO-101 | 2 |
| Tay | Servo STS3215 bản 12 V | 12 |
| Đầu công cụ | Càng hái lá chữ V, in TPU | 1 |
| Đầu công cụ | Nhíp mềm bắt sâu hai ngón, in TPU | 1 |
| Cảm biến | Camera đôi trên đầu | 1 |
| Cảm biến | Camera cổ tay | 2 |
| Cảm biến | Camera lùi | 1 |
| Cảm biến | Lidar 2D | 1 |
| Điện | Pin LiFePO4 24 V 10 Ah | 1 |
| Điện | Bộ hạ áp 24 V xuống 12 V, mỗi tay một bộ | 2 |
| Điện | Bo não và bo công suất | 1 mỗi loại |
| Điện | Nút dừng khẩn | 1 |
| Chứa đồ | Giỏ tre khoảng 10 lít, hũ đựng sâu | 1 mỗi loại |

Động cơ xoay và cúi đầu chưa chọn nên chưa có trong mô hình.

## Nguồn và giấy phép

Tay SO-101 và servo lấy từ [TheRobotStudio/SO-ARM100](https://github.com/TheRobotStudio/SO-ARM100), giấy phép Apache-2.0, bản sao ở [LICENSE-SO-ARM100](LICENSE-SO-ARM100). Nhóm VIA Cốm đã đặt các chi tiết vào tư thế của robot, giảm chi tiết cho bản GLB xem trên trình duyệt, gắn thêm khớp tháo nhanh và đầu công cụ.

Giấy phép cho phần thiết kế riêng của VIA Cốm đang chờ Maker Việt chốt, đề xuất CERN-OHL như ghi ở [README](../../README.md#giấy-phép).
