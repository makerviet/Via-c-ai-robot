<p align="center"><img src="docs/images/logo-via-com.png" alt="Logo VIA Cốm: hạt cốm có bông lúa, chạy trên bánh xe" width="200"></p>

# VIA Cốm (VIA C) – Robot nông nghiệp mã nguồn mở của Làng Maker

**VIA Cốm** là thế hệ thứ ba của dự án [VIA – Vietnam Autonomous](https://via.makerviet.org/) do Maker Việt khởi xướng, nối tiếp VIA B (Bánh Mì). VIA B dạy robot **lái xe**; VIA Cốm đưa robot ra vườn để **làm việc thật**: đi dọc luống, nhìn cây, hái lá dâu và hái chanh.

> Từ ổ bánh mì chạy trên phố tới hạt cốm chạy trên đồng lúa: logo mới giữ bộ bánh xe ngôi sao của VIA B, thay ổ bánh mì bằng hạt cốm xanh có bông lúa.
>
> ![VIA Bánh Mì và VIA Cốm](docs/images/logo-via-b-va-com.png)

Repo này là nơi chung cho kiến trúc, kế hoạch, bộ dữ liệu và hệ mô phỏng của dự án.

![Robot VIA Cốm bản đầu đi giữa luống chanh và luống dâu, ảnh dựng 3D](docs/images/ban-dau/trong-vuon-truoc.jpg)

*Ảnh dựng 3D từ mô hình thiết kế, robot chưa chế tạo.*

## Thiết kế robot bản đầu

Bản đầu nhắm tới phổ biến và việc nhẹ: **bắt sâu, hái lá dâu**. Robot có đế bánh xích, hai tay SO-101 tháo thay được và trạm sạc mặt trời tại vườn. Thiết kế **đang chờ chốt**, mới chạy trong mô phỏng, chưa chế tạo.

| Tổng thể | Tháo thay tay | Trạm sạc tại vườn |
| --- | --- | --- |
| ![Tổng thể](docs/images/ban-dau/via-com-pho-bien-tong-the.png) | ![Tháo tay](docs/images/ban-dau/via-com-pho-bien-thao-tay.png) | ![Trạm sạc](docs/images/ban-dau/via-com-tram-sac-tong-the.png) |

**Xem:** [Giới thiệu bản đầu](docs/BAN-DAU.md) · [Kiến trúc](docs/KIEN-TRUC-BAN-DAU.md) · [Trạm sạc](docs/TRAM-SAC.md) · [Bản vẽ 3D và linh kiện](hardware/ban-dau/README.md) · [Mô hình trên Onshape](https://cad.onshape.com/documents/977847eb2d5f69829d79fdb5)

## Chưa có robot vẫn lập trình được

Thời Physical AI, rào cản lớn nhất là phần cứng. **Nông trang ảo** chạy ngay trên trình duyệt, không cần cài đặt, không cần card đồ hoạ:

```bash
pip install websockets
python tools/run_sim.py                 # mở nông trang ảo
python examples/hello_com/drive.py      # ở cửa sổ khác: robot tự đi dọc luống
```

Nông trang ảo giữ đúng cách kết nối của giả lập VIA B, nên bài học cũ dùng lại được. Mỗi giây nó gửi 10 gói dữ liệu gồm ảnh camera, lidar, vị trí, mốc đầu luống và **nhãn quả chanh tự động** để huấn luyện AI. Chi tiết ở [docs/SIMULATION.md](docs/SIMULATION.md).

## Tài liệu

| Tài liệu | Nội dung |
| --- | --- |
| [Robot bản đầu](docs/BAN-DAU.md) | Hai tay thay được trên cột nhôm, đế xích: hình ảnh, số đo, điểm cần chốt |
| [Kiến trúc bản đầu](docs/KIEN-TRUC-BAN-DAU.md) | Khối cơ khí, điện, phần mềm, vòng làm việc, an toàn |
| [Trạm sạc](docs/TRAM-SAC.md) | Trạm sạc mặt trời tại vườn, robot tự lùi vào |
| [Bản vẽ 3D](hardware/ban-dau/README.md) | File STEP và danh sách linh kiện của bản đầu |
| [Kiến trúc tổng thể](docs/ARCHITECTURE.md) | Mô hình robot, tải từng tầng, đế đổi được, bo mạch hai phần, phần mềm ROS 2, mô phỏng và dữ liệu |
| [Khung giải pháp v0](docs/KHUNG-GIAI-PHAP-v0.md) | Đế 2 bánh + tay SO-101 + nông trang ảo: các khối, giao diện chung, đường đi dữ liệu |
| [Phần cứng v0.1](docs/HARDWARE-v0.1.md) | Bản ghép thử đế 2 bánh v2.0 với tay SO-101, mô hình 3D và URDF |
| [Cổng công cụ VIA](docs/CONG-CONG-CU.md) | Chuẩn mở để thay nhanh đầu công cụ: tay mềm hái quả, đầu hái lá dâu, gieo hạt, laser |
| [Kế hoạch 2026–2030](docs/ROADMAP-2026-2030.md) | Năm phiên bản v0–v4, lộ trình tay và đầu công cụ, hệ sinh thái mở |
| [Bộ dữ liệu](docs/DATASET.md) | Quy cách và mục tiêu của bộ dữ liệu robot AI nông nghiệp Việt Nam |
| [Nông trại 3D Làng Maker](docs/NONG-TRAI-LANG-MAKER.md) | Nông trại dâu tằm, chanh, hoa với khu thí nghiệm năng lượng 1.000 m², vườn thông minh, vòng Vườn – Ao – Chuồng, sân FTC và FANROC, lab in 3D, sáu robot, lái tay hoặc tự động; lập trình bằng ThingBlock, Python hoặc C++ qua ROS 2 |
| [Mô phỏng](docs/SIMULATION.md) | Nông trang ảo, giao thức, cách nối với ROS 2 |
| [Đóng góp](CONTRIBUTING.md) | Cách tham gia |

## Cấu trúc repo

```
sim/web/        Nông trang ảo 3D chạy trên trình duyệt
sim/nong_trai/  Nông trại 3D Làng Maker với robot bản đầu
sim/maps/       Bản đồ vườn (tệp JSON, tự sửa hoặc tự tạo được)
examples/       Bài "Hello Cốm!" bằng Python
tools/          Công cụ chạy giả lập và ghi dữ liệu
ros2/           Gói ROS 2 nối nông trang ảo với ROS 2
dataset/        Quy cách và mẫu của bộ dữ liệu
hardware/       Bản vẽ 3D: bản đầu (STEP) và v0.1 (URDF, lưới 3D)
docs/           Kiến trúc, kế hoạch, hướng dẫn
```

## Trạng thái (12/2026)

Dự án đang ở giai đoạn khởi động. Đã có: nông trang ảo bản 0.1, bài Hello Cốm!, công cụ ghi dữ liệu, quy cách dữ liệu bản 0.1. Gói ROS 2 đã viết nhưng **chưa chạy thử trên máy có ROS 2**. Robot thật đang ở bước thiết kế: bản hai tay trên đế xích đã có mô hình 3D và mô phỏng, chờ chốt trước khi chế tạo.

## Kế thừa từ VIA B

VIA Cốm dùng lại mạch [VIA B Bánh Mì](https://github.com/makerviet/via-docs), cách chia khối của [via-ros-2](https://github.com/makerviet/via-ros-2), ý tưởng giả lập nhẹ và bản đồ tự tạo của [via-simulation-jeep](https://github.com/makerviet/via-simulation-jeep), và cách mở dữ liệu của [via-datasets](https://github.com/makerviet/via-datasets).

## Giấy phép

Phần mềm: MIT. Tài liệu và dữ liệu: CC BY 4.0. Thiết kế phần cứng (khi công bố): CERN-OHL. Đây là đề xuất trong tài liệu định hướng, chờ Maker Việt chốt.

## Liên hệ

Maker Việt · <http://makerviet.org/> · makerviet.official@gmail.com
