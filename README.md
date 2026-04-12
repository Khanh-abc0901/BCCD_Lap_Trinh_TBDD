# BCCD_Lap_Trinh_TBDD

Dự án Hệ thống quản lý bảo trì thiết bị.

## 👥 Hướng dẫn làm việc nhóm (Git Workflow)

Để tránh xung đột code (conflict), các thành viên hãy tuân thủ quy trình sau:

### 1. Quy tắc đặt tên Nhánh (Branch)
Mỗi thành viên khi làm tính năng mới hãy tạo một nhánh riêng từ `main`:
- `feature/ten-tinh-nang` (VD: `feature/login`, `feature/device-list`, ...)

### 2. Quy trình làm việc hàng ngày
1. **Cập nhật code mới nhất từ main:**
   ```bash
   git checkout main
   git pull origin main
   ```
2. **Chuyển về nhánh của mình và lấy code mới từ main sang:**
   ```bash
   git checkout feature/ten-cua-ban
   git merge main
   ```
3. **Thực hiện code và commit:**
   ```bash
   git add .
   git commit -m "Mô tả việc vừa làm"
   git push origin feature/ten-cua-ban
   ```

### 3. Cách tổng hợp bài (Merge)
- **KHÔNG** tự ý merge vào `main` tại máy cục bộ.
- Truy cập vào GitHub của dự án, chọn **New Pull Request**.
- Chọn nhánh của bạn để merge vào `main`.
- Nhờ 1 thành viên khác trong nhóm kiểm tra rồi mới nhấn **Confirm Merge**.

### 4. Cách xử lý khi bị Xung đột (Conflict)
Nếu GitHub báo "This branch has conflicts":
1. Chuyển về nhánh của bạn: `git checkout feature/ten-cua-ban`
2. Lấy code mới nhất: `git pull origin main`
3. Git sẽ báo các tệp bị lỗi. Mở code ra, tìm các đoạn có dấu `<<<< HEAD`, chọn đoạn code đúng và xóa các dấu đánh dấu của Git.
4. `git add .`, `git commit` và push lại lên GitHub.

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
