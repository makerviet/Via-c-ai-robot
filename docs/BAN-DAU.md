# VIA Cốm bản đầu: robot phổ biến cho việc nhẹ trong vườn

Bản thiết kế 26/12/2026 · **Đang chờ chốt.** Số đo lấy từ mô hình 3D; khối lượng, góc lật và tầm với là ước tính hoặc kết quả mô phỏng. Chưa có phần nào được chế tạo hay thử ngoài vườn.

![VIA Cốm bản đầu giữa luống chanh và luống dâu, ảnh dựng 3D](images/ban-dau/trong-vuon-truoc.jpg)

Bản đầu nhắm tới **phổ biến**: dễ làm, dễ sửa, làm những việc nhẹ mà con người ngại, trước hết là **bắt sâu** và **hái lá dâu**. Hai tay là phần thay được, nên cùng một thân robot có thể nhận việc mới bằng cách đổi tay hoặc đổi đầu công cụ.

| Tài liệu của bản đầu | Nội dung |
| --- | --- |
| Trang này | Robot làm gì, hình dáng, số đo, điều đã biết và chưa biết |
| [Kiến trúc bản đầu](KIEN-TRUC-BAN-DAU.md) | Các khối cơ khí, điện, phần mềm và cách chúng nối với nhau |
| [Trạm sạc tự động](TRAM-SAC.md) | Trạm điện mặt trời đặt tại vườn, robot tự lùi vào sạc |
| [Bản vẽ 3D và linh kiện](../hardware/ban-dau/README.md) | File STEP mở bằng Onshape hoặc phần mềm CAD khác, danh sách linh kiện |
| [Mô hình trên Onshape](https://cad.onshape.com/documents/977847eb2d5f69829d79fdb5) | Xem, xoay, sao chép và xuất mô hình cả robot ngay trên trình duyệt, cần tài khoản Onshape |

## Robot làm việc gì

| Việc | Tay trái | Tay phải | Sản phẩm đi đâu |
| --- | --- | --- | --- |
| Hái lá dâu | Giữ cành | Càng chữ V gạt lá dọc cành | Lá rơi vào giỏ |
| Bắt sâu | Nhíp mềm gắp sâu | Nghỉ | Sâu thả vào hũ treo cạnh giỏ |

![Mô phỏng: hái lá (hàng trên), bắt sâu (hàng giữa), nâng cao và xoay ra sau (hàng dưới)](images/ban-dau/via-com-pho-bien-mo-phong.png)

Trong mô phỏng, robot đưa được 6 lá vào giỏ và 2 con sâu vào hũ. Vị trí lá và sâu được cho sẵn, robot chưa tự tìm bằng camera.

## Hình dáng

![Bốn góc nhìn của VIA Cốm bản đầu](images/ban-dau/via-com-pho-bien-bon-goc.png)

![Mặt sau robot trong vườn, ảnh dựng 3D](images/ban-dau/trong-vuon-sau.jpg)

Xem và xoay mô hình trên trình duyệt: chạy `python tools/run_sim.py`, rồi mở `http://localhost:8000/web/robot-ban-dau.html`.

Từ dưới lên:

1. **Đế bánh xích tam giác.** Phần chạm đất dài, bánh kéo nằm cao khỏi bùn. Pin đặt thấp ở giữa thân.
2. **Thân và giỏ.** Thân bo tròn như hạt cốm để không vướng cành khi quay. Giỏ tre khoảng 10 lít nhấc ra được, hũ đựng sâu móc ở vành giỏ.
3. **Mâm xoay và cột nhôm.** Cả cột quay được 180° về mỗi bên, nên tay làm việc được cả phía trước lẫn phía sau. Vai trượt lên xuống 48 cm.
4. **Hai tay SO-101** treo dưới xà vai, mỗi tay một camera ở cổ tay.
5. **Đầu cảm biến** xoay và cúi được, chứa camera đôi. Hai lá lúa là chỗ giấu ăng-ten.

## Số đo chính

| Hạng mục | Giá trị | Cơ sở |
| --- | --- | --- |
| Thân đế | 34 × 54 cm | Mô hình 3D |
| Bề ngang cả xích | khoảng 51 cm | Mô hình 3D |
| Khoảng sáng gầm | 10,5 cm | Mô hình 3D |
| Chiều cao tới đỉnh đầu, chưa tính lá lúa | khoảng 1,2 m | Mô hình 3D |
| Hành trình nâng vai | 48 cm | Mô hình 3D |
| Góc xoay cột | ±180° | Mô hình 3D |
| Tầm với cao | khoảng 1,2 m | Tính toán |
| Khối lượng cả robot | khoảng 31 kg | Ước tính |
| Khối lượng mỗi tay | khoảng 0,9 kg | Ước tính |
| Góc nghiêng bắt đầu đổ, thế xấu nhất đã tính | khoảng 24° | Tính tĩnh, chưa tính rung và dốc trơn |
| Pin | LiFePO4 24 V 10 Ah, khoảng 256 Wh | Chốt mức 24 V ngày 26/12/2026; dung lượng là đề xuất |

## Thay tay ở hai mức

![Rút chốt đỏ, tay trượt ra khỏi vai](images/ban-dau/via-com-pho-bien-thao-tay.png)

- **Thay cả tay:** rút chốt đỏ ở vai, kéo tay trượt ngang ra khỏi ray đuôi én.
- **Thay đầu công cụ:** vặn vòng vàng ở cổ tay, theo hướng của [Cổng công cụ VIA](CONG-CONG-CU.md).

Khớp ở cổ tay hiện mới là khối hình: chưa có răng khoá, chân điện hay đường khí. Dây servo của tay cũng cần một đầu cắm nhanh ở vai, chưa có trong mô hình.

## Vì sao chọn cột nhôm

Nhóm đã dựng hai kiểu thân trên cùng một đế xích:

| | Cột nhôm (bản này) | Thân gập v0.4 |
| --- | --- | --- |
| Hình | ![Cột nhôm](images/ban-dau/via-com-pho-bien-tong-the.png) | ![Thân gập](images/ban-dau/via-com-v0.4-tong-the.png) |
| Nâng hạ | Một động cơ nhỏ và trục vít | Ba khớp lớn ở hông, gối, eo |
| Khối lượng ước tính | 31 kg | 35 kg |
| Góc bắt đầu đổ, ước tính | 24° | 19° |
| Tầm với cao | khoảng 1,2 m | khoảng 1,5 m |

Cột nhôm nhẹ hơn, vững hơn và ít động cơ lớn hơn, nên được đề xuất cho bản đầu. Thân gập với cao hơn và được giữ lại để so sánh. **Lựa chọn này chưa chốt.**

## Đường đi tới bản này

| Bản | Thay đổi chính |
| --- | --- |
| [v0.1](HARDWARE-v0.1.md) · 11/2026 | Đế 2 bánh nhỏ, một tay trên cột cố định 12 cm. Đang dùng trong nông trang ảo |
| v0.2 · 12/2026 | Thân lớn hơn, có giỏ, tay trượt lên xuống trên cột |
| v0.3 · 12/2026 | Đổi sang bánh xích để đi vườn, cả cột xoay được ra sau |
| v0.4 · 12/2026 | Hai tay, thân gập |
| **Bản đầu** · 12/2026 | Hai tay thay được trên cột nhôm, chuyên việc nhẹ |

| v0.2 | v0.3 |
| --- | --- |
| ![v0.2](images/ban-dau/via-com-v0.2-hai-chanh.png) | ![v0.3](images/ban-dau/via-com-v0.3-banh-xich.png) |

## Chưa kiểm

- Nhận ra sâu và lá bằng camera thật.
- Lực bứt lá dâu thật. Tay SO-101 kéo yếu khi duỗi thẳng, còn lá trong mô phỏng trượt nhẹ hơn lá thật.
- Xích chạy trên đất, bùn và dốc.
- Độ bền của cột, vai và khớp tháo tay; độ rung khi vai lên cao.
- Khớp nối ở cổ tay: vòng nối công cụ và camera đang lấn vào chi tiết tay khoảng 1–2 mm, cần chỉnh trước khi in.
- Chống nước. Servo của tay không chống nước, nên chỉ chạy khi trời khô.
- Tổng dòng điện khi hai tay cùng làm việc, và thời gian chạy của pin.

Kỹ sư cơ khí và điện cần xem lại trước khi mua hay gia công linh kiện.

## Cần chốt

- [ ] Cột nhôm hay thân gập cho bản đầu.
- [ ] Vị trí của bản này trong [kế hoạch 2026–2030](ROADMAP-2026-2030.md): kế hoạch đang để bản 1 là đế 2 bánh, một tay, và chỉ làm xích khi số đo ngoài vườn đòi hỏi.
- [ ] Khoảng cách giữa hai hàng cây ở vườn thật. Số trong nông trang ảo là giả định.
- [ ] Khớp khoá, chân điện và giao thức của Cổng công cụ.
