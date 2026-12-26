# Kiến trúc VIA Cốm bản đầu

Bản thiết kế 26/12/2026 · **Đang chờ chốt.** Áp dụng cho [bản hai tay trên cột nhôm](BAN-DAU.md). Nguyên tắc chung của cả dự án nằm ở [ARCHITECTURE.md](ARCHITECTURE.md); trang này chỉ nói phần riêng của bản đầu.

## Nhìn tổng thể

```mermaid
flowchart TB
    subgraph ROBOT["Robot VIA Cốm bản đầu"]
        subgraph CB["Mắt và cảm biến"]
            C1["Camera đôi trên đầu"]
            C2["Camera ở hai cổ tay"]
            C3["Camera lùi"]
            L["Lidar ở mũi xe"]
        end
        NAO["Bo não<br/>ROS 2, AI, LeRobot"]
        CO["Bo công suất<br/>thời gian thực, dừng khẩn"]
        subgraph CD["Phần chuyển động"]
            X["Hai cụm bánh xích"]
            COT["Mâm xoay và trục nâng"]
            D["Đầu xoay, cúi"]
            T1["Tay trái · nhíp bắt sâu"]
            T2["Tay phải · càng hái lá"]
        end
        PIN["Pin 24 V 10 Ah"]
    end
    TRAM["Trạm sạc tại vườn<br/>pin mặt trời, mã AprilTag"]
    CB --> NAO
    NAO <--> CO
    CO --> X
    CO --> COT
    CO --> D
    CO --> T1
    CO --> T2
    PIN --> CO
    TRAM -->|"tiếp điểm 24 V"| PIN
    TRAM -.->|"mã vuông"| C3
```

Robot chia thành **bo não** và **bo công suất**. Bo não nhìn, suy nghĩ và ra lệnh. Bo công suất chạy động cơ và tự dừng robot khi có sự cố, kể cả khi bo não treo.

## Các khối cơ khí

| Khối | Gồm | Thay được không |
| --- | --- | --- |
| Đế xích | Thân nhôm gập, hai cụm xích tam giác, hai động cơ kéo có hộp số | Trạm sạc dựa theo đế này; cùng đế với bản v0.3 và v0.4 |
| Cụm xoay thân | Tháp đỡ, vòng bi, mâm quay, động cơ xoay | Tháo rời theo cụm |
| Trục nâng và vai | Hai trụ nhôm 20×40, trục vít Tr8, động cơ NEMA 17, con trượt, xà vai | Đổi chiều dài trụ để đổi tầm cao |
| Tay | Hai tay SO-101, mỗi tay 6 servo STS3215 12 V | Rút chốt đỏ ở vai |
| Đầu công cụ | Càng hái lá, nhíp bắt sâu | Vặn vòng vàng ở cổ tay |
| Chỗ chứa | Giỏ tre, hũ đựng sâu | Nhấc ra |

### Các trục chuyển động

| Trục | Số lượng | Phạm vi trong mô hình | Truyền động |
| --- | --- | --- | --- |
| Bánh xích trái, phải | 2 | Quay liên tục | Động cơ DC có hộp số |
| Xoay cột | 1 | ±180° | Động cơ và vành răng trong |
| Nâng vai | 1 | 0–48 cm | NEMA 17 và trục vít |
| Đầu xoay, cúi | 2 | ±100°; −10° đến 40° | Chưa chọn động cơ |
| Tay SO-101 | 2 × 6 | Theo giới hạn khớp của LeRobot, vai nâng giới hạn −60° đến 100° | Servo STS3215 |

Tổng cộng 18 trục.

## Điện

| Nhánh | Nuôi gì | Điểm cần lưu ý |
| --- | --- | --- |
| Pin LiFePO4 24 V 10 Ah | Cả robot | Đặt thấp giữa thân để hạ trọng tâm. Mức 24 V đã chốt ngày 26/12/2026 để giảm một nửa dòng điện |
| Kéo xích, xoay cột | 3 động cơ | Qua bo công suất VIA Cốm, thiết kế có 4 kênh DC |
| Nâng vai | 1 động cơ bước | Bo công suất hiện chưa có kênh động cơ bước, cần mạch lái rời hoặc thêm kênh |
| Hai tay | 12 servo nối chuỗi | Qua bộ hạ áp 12 V ổn áp, mỗi tay một bộ. Servo STS3215 chỉ chịu tối đa 12,6 V, không được nối thẳng vào pin |
| Bo não, camera, lidar | Nhánh 5 V | Hạ áp riêng để không sụt khi động cơ khởi động |
| Sạc | Hai tấm tiếp điểm sau lưng, 28,0 V 5 A | Bo công suất có rơ le thường mở, để hai tấm không có điện khi rời trạm. Có cầu chì và điện trở nhận dạng, xem [TRAM-SAC.md](TRAM-SAC.md) |

Nút dừng khẩn cần cắt thẳng nguồn động cơ bằng phần cứng, không đi qua phần mềm. Khi mất điện, hai tay sẽ rũ xuống; vai chỉ giữ được độ cao nếu chọn trục vít có bước ren nhỏ, tự hãm. Cả hai điểm này cần thử trên mẫu thật.

## Phần mềm

```mermaid
flowchart LR
    NV["Nhiệm vụ<br/>via_com_mission"] --> DD["Dẫn đường<br/>via_com_navigation"]
    NV --> TM["Hai tay<br/>via_com_manipulation"]
    NV --> SAC["Về trạm sạc<br/>Nav2 docking"]
    NT["Nhận thức<br/>via_com_perception"] --> NV
    NT --> TM
    TOOL["Đầu công cụ<br/>via_com_tools"] --> TM
    DD --> BASE["Giao diện robot<br/>via_com_base"]
    TM --> BASE
    SAC --> BASE
    BASE --> CO["Bo công suất"]
    BASE -.->|"cùng giao diện"| SIM["Nông trang ảo"]
```

Bản đầu giữ cách chia gói của [ARCHITECTURE.md](ARCHITECTURE.md#3-bộ-não-ros-2). Hiện mới có cầu nối với nông trang ảo (`via_com_sim_bridge`), các gói khác là dự kiến.

### Giao diện cần thêm cho hai tay

Cầu nối hiện chỉ phục vụ một tay. Tên dưới đây là **đề xuất**, chưa có trong mã:

| Tên | Trạng thái | Dùng để |
| --- | --- | --- |
| `/cmd_vel`, `/odom`, `/scan` | Đã có trong cầu nối | Lái đế, vị trí, lidar |
| `/joint_states` | Đã có cho một tay | Mở rộng cho hai tay, cột và đầu |
| `/arm/joint_commands` | Đã có cho một tay | Giữ cho robot một tay |
| `/arm_left/joint_commands`, `/arm_right/joint_commands` | Đề xuất | Lệnh 6 khớp cho từng tay, giữ tên khớp của LeRobot |
| `/torso/joint_commands` | Đề xuất | Xoay cột, nâng vai |
| `/head/joint_commands` | Đề xuất | Xoay và cúi đầu |

## Một vòng làm việc

```mermaid
stateDiagram-v2
    state "Đi dọc luống" as Di
    state "Dừng, nhìn cây" as Nhin
    state "Hái lá" as La
    state "Bắt sâu" as Sau
    state "Về trạm sạc" as Tram
    state "Dừng an toàn" as Dung
    [*] --> Di
    Di --> Nhin: tới cây kế tiếp
    Nhin --> La: thấy lá đủ tuổi
    Nhin --> Sau: thấy sâu
    Nhin --> Di: không có việc
    La --> Di
    Sau --> Di
    Di --> Tram: pin thấp
    Tram --> Di: sạc đầy
    Di --> Dung: vướng người, vật cản, nút dừng
    La --> Dung
    Sau --> Dung
    Dung --> Di: người cho phép chạy lại
```

Robot đứng yên hẳn mới đưa tay ra làm. Trước khi đi tiếp, tay thu về và vai hạ xuống để trọng tâm thấp.

## An toàn

| Tình huống | Cách xử lý thiết kế |
| --- | --- |
| Người đứng gần khi robot đi | Lidar phát hiện và dừng, cản mềm phía trước, nút dừng khẩn trên nắp |
| Tay chạm người | Đầu công cụ mềm in TPU, giới hạn lực servo |
| Đứng trên dốc | Đo độ nghiêng, không nâng vai khi nghiêng quá ngưỡng; ngưỡng chọn sau khi thử thật |
| Mất liên lạc với bo não | Bo công suất tự dừng |
| Tay lắp chưa chặt | Cần công tắc báo chốt vai đã khoá, chưa có trong mô hình |

## Đã có và còn thiếu

| Phần | Đã có | Còn thiếu |
| --- | --- | --- |
| Cơ khí | Mô hình 3D đầy đủ, file STEP | Bản vẽ chế tạo, kiểm bền, khớp khoá thật |
| Mô phỏng | Hái lá, bắt sâu, xoay ra sau, lùi vào trạm sạc | Đưa bản đầu vào nông trang ảo (nơi này vẫn dùng v0.1), xích trên đất |
| Điện | Sơ đồ khối | Tính dòng, sơ đồ mạch, chọn động cơ đầu |
| Phần mềm | Cầu nối ROS 2 một tay, chưa chạy trên máy có ROS 2 | Giao diện hai tay, driver robot thật |
| AI | Nhãn quả chanh tự động trong nông trang ảo | Dữ liệu lá dâu và sâu thật, policy hai tay |

## Bước tiếp theo đề xuất

1. Chốt kiểu thân, rồi lập danh sách linh kiện có giá.
2. Thử trên bàn: một tay SO-101 với càng hái lá trên cành dâu thật, đo lực bứt lá.
3. Thử trên bàn: nhíp bắt sâu, đồng thời chụp ảnh sâu và lá để làm dữ liệu.
4. Dựng đế xích, chạy thử trên đất vườn trước khi lắp cột và tay.
5. Đưa mô hình bản đầu vào nông trang ảo để cộng đồng lập trình trước.
