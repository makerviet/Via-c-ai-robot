"""Bài mẫu: hái lá dâu mang về cho tằm ăn. Chạy: ros2 run via_com_farm bai_mau"""
from via_com_farm.via_c import ViaC


def main():
    robot = ViaC()
    robot.di_toi("luong_dau_10")
    for _ in range(2):
        robot.hai_la()
        robot.di_thang(0.8)
    robot.di_toi("nha_tam_1")
    for _ in range(6):
        if robot.kiem_tra("nong_doi") and robot.kiem_tra("con_la"):
            robot.cho_tam_an()
        robot.di_thang(0.9)
    robot.xong()


if __name__ == "__main__":
    main()
