// Bắt sâu vườn chanh. Thay phần này bằng mã chép từ trang nông trại, mục Lập trình.
#include "via_com_farm_cpp/via_c.hpp"

int main(int argc, char ** argv)
{
  ViaC robot(argc, argv);
  robot.di_toi("luong_chanh_2");
  for (int i = 0; i < 11; ++i) {
    if (robot.kiem_tra("thay_sau")) {
      robot.bat_sau();
    }
    robot.di_thang(1);
  }
  return 0;
}
