# Gặp nhau trong Làng Maker 3D

Bấm **Đi bộ trong làng** trên trang nông trại 3D.

- **Khách, không tài khoản:** đi lại, xem và thử mọi khu như bình thường, chỉ có một mình.
- **Học sinh có tài khoản Thing Notebook:** thấy các bạn cùng làng, chỉnh phong cách, nhắn chữ và nói chuyện khi đứng gần nhau.

![Hai bạn trong Lab in 3D](images/nong-trai/gap-nhau.jpg)

![Thay đồ](images/nong-trai/phong-cach.jpg)

**Thay đồ** làm theo cách của BlueSilk VR: mỗi mục một nút, bấm là sang lựa chọn kế tiếp, nhân vật mặc thử ngay. **Nhảy** bằng phím cách hoặc nút "Nhảy"; nhảy lên và qua được hàng rào dâm bụt phía nam và rào sân gà. Nhà, cột, cây, giếng, ao, bảng hiệu và robot vẫn chặn. Robot không nhảy, với robot rào vẫn là vật cản.

**Làm nhiệm vụ khi đang đi bộ:** bảng thẻ tự thu lại cho rộng, bấm "Mở menu" ở mép phải là mở ra, không phải thoát đi bộ. Đứng cạnh robot, phòng lab, trạm năng lượng hay vườn thì có nút đỏ (phím E) mở đúng việc ở đó. Khi chạy bài hoặc lái robot, máy quay theo robot; "Về nhân vật", "Đi bộ tiếp" hoặc phím đi là quay lại. Lúc gõ chữ hay xếp khối, phím không điều khiển nhân vật.

## Ai nghe được ai

| Ở đâu | Nhắn chữ | Nói bằng mic |
| --- | --- | --- |
| Cùng một phòng | Cả phòng đọc được | Nghe khi cách nhau dưới 6 m, càng xa càng nhỏ |
| Ngoài đường | Đọc được khi cách dưới 5 m | Không |
| Khác phòng | Không | Không |

Luật này nằm ở `sim/nong_trai/gap/phong.js`. Máy chủ tự kiểm tra, nên sửa trang trên máy mình cũng không nghe được phòng khác. Vị trí thì do máy của từng em gửi lên: em nào sửa trang có thể đặt nhân vật vào phòng bất kỳ, nhưng các bạn trong phòng sẽ thấy nhân vật đó.

An toàn cho các em:

- Mic chỉ mở khi có thầy cô (tài khoản mentor, admin) đang ở trong làng. Đổi bằng biến `MIC`: `co-lon`, `luon`, `tat`.
- Không ghi âm. Tên hiện ra chỉ là hai tiếng cuối của họ tên. Số điện thoại và liên kết trong lời nhắn bị che.
- Mỗi em có nút Không nghe và Báo thầy cô. Lời báo kèm tối đa 20 tin chữ gần nhất, ghi vào tệp `BAO_CAO` nếu có đặt. Thầy cô có nút Tắt mic và Mời ra.
- Chưa có bộ lọc từ xấu.
- Trước khi mở cho học sinh thật, cần có sự đồng ý của phụ huynh và người rà soát pháp lý về dữ liệu trẻ em.

## Tài nguyên

Đo bằng `node tools/gap_nhau/do_tai.mjs 30,60,120,300` trên một máy 4 nhân, khách giả nối trong cùng máy. Kịch bản: 60% đang đi lại, 40% đứng theo nhóm, mỗi nhóm một bạn đang nói.

| Số bạn cùng lúc | CPU (một nhân) | RAM | Gửi ra |
| --- | --- | --- | --- |
| 30 | 2,8% | 56 MB | 0,4 Mbit/s |
| 60 | 3,3% | 66 MB | 1,0 Mbit/s |
| 120 | 4,7% | 61 MB | 2,1 Mbit/s |
| 300 | 8,9% | 78 MB | 5,5 Mbit/s |

Cột gửi ra chưa gồm phần đóng gói của mạng (TCP, TLS, đường hầm), ước tính cộng thêm khoảng 40 đến 50%. **Chưa đo trên máy 202**, chưa đo đường truyền ở đó, và chưa thử với máy tính, điện thoại thật của học sinh.

Cách giảm tải:

1. Cảnh 3D, robot và mô phỏng chạy trên máy của từng em. Máy chủ chỉ chuyển vị trí, chữ và tiếng. Khách không nối vào máy chủ này.
2. Vị trí gửi 8 lần mỗi giây, mỗi bạn 8 byte, và chỉ khi có di chuyển. Bạn ở xa hơn 25 m thì mỗi giây một lần.
3. Mic chỉ gửi khi đang nói và có người đứng gần; nén 24 kbit/s; mỗi người nghe tối đa 3 bạn cùng lúc.
4. Mỗi bản làng tối đa 60 bạn, đông hơn thì tự mở bản làng mới.
5. Mỗi nhân vật vẽ bằng một lệnh, cộng một lệnh cho bóng dưới chân.
6. Tệp trang nén sẵn; lần sau mở lại thì trình duyệt dùng bản đã lưu.

Tiếng đi qua chính máy chủ thay vì nối thẳng máy với máy. Nhờ vậy các em không lộ địa chỉ mạng cho nhau, mạng trường ít bị chặn hơn, và máy chủ giữ được luật theo phòng. Đổi lại máy chủ tốn thêm phần băng thông ở bảng trên.

## Chạy

```bash
KHOA=$(openssl rand -hex 32) node tools/gap_nhau/may_chu.mjs   # Node 20 trở lên, không cần cài gói
node --test tools/gap_nhau/thu.test.mjs
```

**Vào bằng mã phòng (để thử):** đặt `MA_PHONG=<mã từ 6 ký tự>`. Ai nhập đúng mã và một cái tên thì vào chung một làng, không cần tài khoản. Làng này tách riêng khỏi làng của học sinh có tài khoản và được mở mic luôn, nên chỉ đưa mã cho người mình biết. Sai mã 20 lần một phút thì phải chờ; đổi mã thì người đang giữ vé cũ phải nhập lại. Đặt `TAI_KHOAN=tat` khi chưa muốn cho học sinh đăng nhập.

Giữ nguyên `KHOA` giữa các lần chạy, nếu không mọi người phải đăng nhập lại. Mic cần https (hoặc localhost) và Chrome, Edge 94+, Firefox 130+, Safari 26+.

Mở trang không có máy chủ này thì vẫn đi bộ một mình được. Thêm `?gapthu` để xem với sáu bạn giả lập.

## Chưa làm

- Chưa đăng nhập thử bằng tài khoản Thing Notebook thật, mới thử với máy chủ giả trả lời cùng kiểu.
- Robot, vườn, máy in của mỗi em vẫn là của riêng em đó. Làm chung một robot hay một bản in là bước sau.
