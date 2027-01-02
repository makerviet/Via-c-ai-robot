// Lớp ViaC: điều khiển VIA C trong nông trại 3D bằng những câu lệnh ngắn.
// Mỗi lệnh gửi một dòng chữ lên topic /task rồi chờ /task_status báo xong.
#pragma once

#include <chrono>
#include <cmath>
#include <cstdlib>
#include <functional>
#include <iostream>
#include <memory>
#include <random>
#include <sstream>
#include <stdexcept>
#include <string>
#include <utility>

#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/string.hpp"

class ViaC
{
public:
  ViaC(int argc, char ** argv, double cho = 20.0)
  {
    rclcpp::init(argc, argv);
    node_ = rclcpp::Node::make_shared("bai_lam");
    gui_ = node_->create_publisher<std_msgs::msg::String>("task", 10);
    nghe_tt_ = node_->create_subscription<std_msgs::msg::String>(
      "task_status", 10, [this](std_msgs::msg::String::ConstSharedPtr m) {tt_ = m->data;});
    nghe_vuon_ = node_->create_subscription<std_msgs::msg::String>(
      "farm_state", 10, [this](std_msgs::msg::String::ConstSharedPtr m) {vuon_ = m->data;});
    std::cout << "Đang tìm nông trại 3D ..." << std::endl;
    if (!doi_toi([this] {
        return !tt_.empty() && !vuon_.empty() && gui_->get_subscription_count() > 0;
      }, cho))
    {
      dung("không thấy nông trại 3D: hãy chạy cầu nối và bấm “Nối ROS 2” trên trang");
    }
  }

  ~ViaC()
  {
    std::cout << (doc(vuon_, "dat") == "true" ? "Hoàn thành nhiệm vụ! " : "Chạy xong, chưa đạt: ")
              << doc(vuon_, "tien_do") << std::endl;
    rclcpp::shutdown();
  }

  ViaC(const ViaC &) = delete;
  ViaC & operator=(const ViaC &) = delete;

  // Gửi một lệnh dạng chữ, ví dụ "di_toi luong_dau_3", chờ robot làm xong.
  void lenh(const std::string & chu, double toi_da = 600.0)
  {
    const long cu = so(tt_, "seq");
    std::cout << "-> " << chu << std::endl;
    std_msgs::msg::String m;
    m.data = chu;
    gui_->publish(m);
    if (!doi_toi([&] {return so(tt_, "seq") > cu;}, 5.0)) {
      dung("nông trại không nhận lệnh, hãy kiểm tra kết nối");
    }
    const long nay = so(tt_, "seq");
    const bool kip = doi_toi([&] {
          const auto s = doc(tt_, "state");
          return so(tt_, "seq") != nay || s == "done" || s == "failed";
        }, toi_da);
    if (!kip) {dung("quá lâu chưa xong: " + chu);}
    if (so(tt_, "seq") != nay) {dung("lệnh bị một chương trình khác thay thế");}
    if (doc(tt_, "state") == "failed") {dung(chu + ": " + doc(tt_, "message"));}
    // chờ trạng thái vườn mới hơn, để kiem_tra() không đọc số cũ
    const double luc = std::atof(doc(tt_, "time").c_str());
    doi_toi([&] {return std::atof(doc(vuon_, "time").c_str()) >= luc;}, 2.0);
  }

  void di_toi(const std::string & dia_diem) {lenh("di_toi " + dia_diem);}
  void di_thang(double met) {lenh("di_thang " + chuoi(met));}
  void quay(double d) {lenh("quay " + chuoi(d));}
  void doi(double giay) {lenh("doi " + chuoi(giay));}
  void hai_la() {lenh("hai_la");}
  void bat_sau() {lenh("bat_sau");}
  void cho_tam_an() {lenh("cho_tam_an");}
  void tia_hoa() {lenh("tia_hoa");}
  void tuot_la() {lenh("tuot_la");}
  void do_phan() {lenh("do_phan");}
  void tuoi(double giay = 8) {lenh("tuoi " + chuoi(giay));}
  void keo_luoi() {lenh("keo_luoi");}
  void mo_luoi() {lenh("mo_luoi");}
  void bat_den() {lenh("bat_den");}
  void tat_den() {lenh("tat_den");}
  void ve_tram() {lenh("ve_tram");}

  // thay_sau, thay_hoa_tan, con_la, nong_doi, dat_kho hoặc nang_gat
  bool kiem_tra(const std::string & dieu_kien) const
  {
    const auto v = doc(vuon_, dieu_kien);
    if (v != "true" && v != "false") {dung("không có điều kiện “" + dieu_kien + "”");}
    return v == "true";
  }

  // gio_la, hu_sau, hoa_tan, pin, do_am hoặc anh_sang (ba số cuối là phần trăm)
  double gia_tri(const std::string & ten) const
  {
    const auto v = doc(vuon_, ten);
    if (v.empty() || (v[0] != '-' && (v[0] < '0' || v[0] > '9'))) {
      dung("không có giá trị “" + ten + "”");
    }
    return std::atof(v.c_str());
  }

  // Số ngẫu nhiên từ a đến b; hai đầu nguyên thì cho số nguyên.
  static double ngau_nhien(double a, double b)
  {
    static std::mt19937 may{std::random_device{}()};
    if (a > b) {std::swap(a, b);}
    if (std::floor(a) == a && std::floor(b) == b) {
      return static_cast<double>(std::uniform_int_distribution<long>(std::lround(a), std::lround(b))(may));
    }
    return std::uniform_real_distribution<double>(a, b)(may);
  }

  // Node bên trong, để tự thêm publisher và subscription của bạn.
  rclcpp::Node::SharedPtr node() const {return node_;}

private:
  // Báo lỗi rồi thoát gọn, để người mới học thấy lý do thay vì "terminate called".
  [[noreturn]] static void dung(const std::string & ly_do)
  {
    std::cerr << "Dừng lại: " << ly_do << std::endl;
    rclcpp::shutdown();
    std::exit(1);
  }

  static std::string chuoi(double v) {std::ostringstream o; o << v; return o.str();}

  // Đọc một giá trị trong JSON phẳng, không dấu cách, do cầu nối gửi.
  static std::string doc(const std::string & j, const std::string & khoa)
  {
    const std::string k = "\"" + khoa + "\":";
    auto i = j.find(k);
    if (i == std::string::npos) {return "";}
    i += k.size();
    if (i < j.size() && j[i] == '"') {return j.substr(i + 1, j.find('"', i + 1) - i - 1);}
    return j.substr(i, j.find_first_of(",}", i) - i);
  }
  static long so(const std::string & j, const std::string & khoa)
  {
    return std::atol(doc(j, khoa).c_str());
  }

  bool doi_toi(const std::function<bool()> & dk, double giay)
  {
    const auto han = std::chrono::steady_clock::now() + std::chrono::duration<double>(giay);
    while (!dk()) {
      if (!rclcpp::ok()) {std::exit(130);}
      if (std::chrono::steady_clock::now() > han) {return false;}
      rclcpp::spin_some(node_);
      rclcpp::sleep_for(std::chrono::milliseconds(10));
    }
    return true;
  }

  rclcpp::Node::SharedPtr node_;
  rclcpp::Publisher<std_msgs::msg::String>::SharedPtr gui_;
  rclcpp::Subscription<std_msgs::msg::String>::SharedPtr nghe_tt_, nghe_vuon_;
  std::string tt_, vuon_;
};
