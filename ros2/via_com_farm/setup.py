from setuptools import setup

package_name = "via_com_farm"

setup(
    name=package_name,
    version="0.1.0",
    packages=[package_name],
    data_files=[
        ("share/ament_index/resource_index/packages", ["resource/" + package_name]),
        ("share/" + package_name, ["package.xml"]),
        ("share/" + package_name + "/launch", ["launch/nong_trai.launch.py"]),
    ],
    install_requires=["setuptools", "websockets"],
    zip_safe=True,
    maintainer="Maker Viet",
    maintainer_email="makerviet.official@gmail.com",
    description="Nối nông trại 3D Làng Maker với ROS 2.",
    license="MIT",
    entry_points={"console_scripts": ["cau_noi = via_com_farm.cau_noi:main", "bai_mau = via_com_farm.bai_mau:main"]},
)
