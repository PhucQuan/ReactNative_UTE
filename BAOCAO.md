# Báo cáo Bài tập Tuần 1 - Lập trình di động

**Sinh viên:** Thân Hoàng Minh  
**MSSV:** [Mã số sinh viên]  
**Lớp:** [Tên lớp]  

## 1. Yêu cầu bài tập
- Cài đặt môi trường React Native.
- Viết ứng dụng gồm 2 trang:
    - **Trang Intro**: Hiển thị logo trong 10 giây rồi tự động chuyển sang trang Home.
    - **Trang Homepage**: Giới thiệu bản thân.
- Upload lên Github với comment "bài tập tuần 1".

## 2. Các bước thực hiện

### Bước 1: Khởi tạo dự án
- Sử dụng Expo để tạo dự án mới nhằm đơn giản hóa việc cài đặt môi trường.
- Lệnh thực hiện:
  ```bash
  npx create-expo-app BaiTapTuan1
  cd BaiTapTuan1
  ```

### Bước 2: Cài đặt thư viện điều hướng (Navigation)
- Cài đặt `React Navigation` và `Native Stack` để quản lý chuyển màn hình.
- Các lệnh đã chạy:
  ```bash
  npm install @react-navigation/native @react-navigation/native-stack
  npx expo install react-native-screens react-native-safe-area-context
  ```

### Bước 3: Cấu trúc thư mục và Code
Dự án bao gồm các file chính sau:

#### a. `screens/IntroScreen.js`
- Màn hình chứa Logo.
- Sử dụng `useEffect` và `setTimeout` để đếm ngược 10 giây (10000ms).
- Sử dụng `navigation.replace('Home')` để chuyển sang trang chủ sau khi hết giờ.

#### b. `screens/HomeScreen.js`
- Hiển thị thông tin cá nhân của sinh viên.
- Sử dụng các thành phần `View`, `Text` cơ bản.

#### c. `App.js` & `index.js`
- `App.js`: Khởi tạo `NavigationContainer` và `Stack.Navigator`. Định nghĩa 2 màn hình `Intro` và `Home`.
- `index.js`: Đăng ký component gốc (Root Component) để ứng dụng chạy đúng luồng mà không phụ thuộc vào Expo Router mặc định.
- Cập nhật `package.json` để trỏ entry point về `index.js`.

### Bước 4: Đẩy code lên Github
- Khởi tạo Git repository (nếu chưa có).
- Add và Commit code:
  ```bash
  git add .
  git commit -m "bài tập tuần 1"
  ```
- Push lên remote repository (Link bên dưới).

## 3. Link Github cá nhân
[Điền Link Github của bạn vào đây]
