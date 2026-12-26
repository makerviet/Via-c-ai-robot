# Tạo lại lưới robot cho nông trại 3D

Giải nén file STEP trong `hardware/ban-dau/step/`, rồi trong một thư mục làm việc có sẵn thư mục con `web/`:

```bash
pip install cadquery-ocp numpy fast-simplification
python step2npz.py VIA-Com-ca-robot.step robot.pkl 0.6
python step2npz.py VIA-Com-tram-sac.step tram.pkl 0.6
python pack_robot.py
```

Chép bốn tệp `web/robot.*` và `web/tram.*` vào `sim/nong_trai/`. Tham số cuối của `step2npz.py` là độ mịn lưới, tính bằng mm.
