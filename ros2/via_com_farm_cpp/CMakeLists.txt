cmake_minimum_required(VERSION 3.16)
project(via_com_farm_cpp LANGUAGES CXX)

find_package(ament_cmake REQUIRED)
find_package(rclcpp REQUIRED)
find_package(std_msgs REQUIRED)

# Dán bài của bạn vào src/bai_lam.cpp rồi colcon build lại.
add_executable(bai_lam src/bai_lam.cpp)
target_compile_features(bai_lam PRIVATE cxx_std_17)
target_include_directories(bai_lam PRIVATE include)
target_link_libraries(bai_lam PRIVATE rclcpp::rclcpp ${std_msgs_TARGETS})

install(TARGETS bai_lam DESTINATION lib/${PROJECT_NAME})
install(DIRECTORY include/ DESTINATION include)
ament_package()
