# Bảo tàng khoa học Làng Maker

Một bảo tàng 3D bằng khối vuông chạy trên trình duyệt. Trẻ tự đi lại và tự tay làm sáu thí nghiệm. Bản thử đầu tiên, 01/2027.

Mở trên máy: `python3 -m http.server 8000 --directory sim` rồi vào `http://localhost:8000/bao_tang/`. Mở thẳng một thí nghiệm bằng đuôi địa chỉ, ví dụ `#con-lac`.

| Thí nghiệm | Tệp | Gợi ý từ | Phần tính thật | Phần đơn giản hóa |
| --- | --- | --- | --- | --- |
| Con lắc Trái Đất `#con-lac` | `con_lac.js` | Panthéon, Paris | Chu kỳ theo chiều dài dây, tốc độ xoay theo sin vĩ độ | Không tắt dần; nút Nhanh 600 lần chỉ tăng tốc Trái Đất |
| Bóng nhiều màu `#bong-mau` | `bong_mau.js` | Exploratorium, San Francisco | Ba nguồn sáng và bóng đổ từ thân nhân vật | Ánh sáng không yếu đi theo khoảng cách |
| Bắt tia sét `#tia-set` | `tia_set.js` | Deutsches Museum, Munich | | Tia đi tới đỉnh gần nhất; không tính điện trường |
| Mưa bi `#mua-bi` | `mua_bi.js` | Triển lãm Mathematica, nhà Eames | Mỗi chốt rẽ ngẫu nhiên độc lập | Đường bay giữa các chốt là hoạt hình |
| Đường bi `#duong-bi` | `duong_bi.js` | Tinkering Studio, Exploratorium | Trọng lực, nảy, lăn 2 chiều | Trọng lực giảm còn 60% cho dễ nhìn |
| Bàn động đất `#dong-dat` | `dong_dat.js` | Viện Khoa học California | Vật lý khối cứng (cannon-es) | Không theo thang động đất nào |

Đây không phải trang chính thức của các bảo tàng trên; không dùng logo, hình ảnh hay bản vẽ của họ.

Nguyên tắc: trẻ thử trước, tên khái niệm hiện trong Sổ khám phá sau khi trẻ đã tự thấy; không chấm điểm, không xếp hạng; mỗi thí nghiệm có gợi ý làm lại bằng đồ thật ở xưởng. Sổ và các món trẻ xếp chỉ lưu trong trình duyệt của máy đó.

Thêm thí nghiệm: viết một tệp trả về `{ id, ten, hoi, vung, dung, rb, thay, goi, that, nguon, nut(), nhip(dt) }` như các tệp trên, rồi thêm vào danh sách `TN` trong `chinh.js`.

Thư viện kèm theo: three.js và cannon-es, đều giấy phép MIT.
