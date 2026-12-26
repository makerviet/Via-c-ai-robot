"""Mở cầu nối ROS 2 cho nông trại 3D. Trang nông trại mở riêng bằng tools/run_farm.py."""
from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument
from launch.substitutions import LaunchConfiguration
from launch_ros.actions import Node
from launch_ros.parameter_descriptions import ParameterValue


def generate_launch_description():
    return LaunchDescription([
        DeclareLaunchArgument("port", default_value="4567", description="Cổng websocket chờ trang nông trại"),
        Node(package="via_com_farm", executable="cau_noi", output="screen",
             parameters=[{"port": ParameterValue(LaunchConfiguration("port"), value_type=int)}]),
    ])
