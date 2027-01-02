# Vùng khối ThingBlock

Các tệp trong thư mục này lấy nguyên từ [ThingEdu/thingblock-editor](https://github.com/ThingEdu/thingblock-editor), gói `packages/thingblock-blocks`, commit `15c7e48c83c530cb5137eb1feba8adeea9a0c4c6`. Không sửa mã của ThingBlock, chỉ đóng gói lại thành một tệp.

- `thingblock-khoi.js`: gói khối, đóng gói bằng esbuild cùng Blockly 12.5.1, `@blockly/continuous-toolbox` 7.0.9 và `@blockly/field-colour` 6.0.12
- `media/`: hình trong khối
- `LICENSE`, `TRADEMARK`: giấy phép Apache 2.0 và ghi chú nhãn hiệu của gói gốc. Blockly và hai gói đi kèm cũng theo Apache 2.0

Cập nhật bản mới: `tools/nong_trai/dong_goi_thingblock.sh <commit>`.

Nhóm khối VIA C nằm ở `../khoi.js`, viết theo dạng gói ngoại vi của ThingBlock.
