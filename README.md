# 🎓 BAO COURSE – TH02

## 🔗 LIÊN KẾT SẢN PHẨM

- 📱 **Expo Snack:** [Chạy ứng dụng BAO COURSE trực tuyến](https://snack.expo.dev/@dotrungngocbao/bao-course-th02)
- 💻 **GitHub:** [Xem mã nguồn BAO COURSE](https://github.com/DoTrungNgocBao/th02-courses)

Giảng viên có thể truy cập Expo Snack để kiểm tra giao diện và các chức năng trực tiếp mà không cần cài đặt mã nguồn trên máy tính.

---

## 1. Thông tin sinh viên

| Nội dung | Thông tin |
|---|---|
| Họ và tên | Đỗ Trung Ngọc Bảo |
| Mã sinh viên | CDCNTT18A05 |
| Lớp | CDCNTT18A |
| Môn học | Lập trình ứng dụng di động |
| Bài thực hành | TH02 |
| Tên ứng dụng | BAO COURSE |
| Nền tảng | React Native & Expo |

## 2. Yêu cầu bài thực hành

**TH02 – Ứng dụng danh sách khóa học sử dụng REST API**

- Đọc dữ liệu JSON từ API.
- Sử dụng state và effect.
- Tải và hiển thị danh sách dữ liệu từ API kiểm thử.
- Có trạng thái đang tải, thành công và thất bại.
- Có chức năng tìm kiếm hoặc lọc dữ liệu.
- Xử lý tình huống mất mạng và thao tác tải lại.
- Cung cấp liên kết GitHub và README hướng dẫn kiểm thử.
- Có hình ảnh minh chứng kết quả bình thường và lỗi.

## 3. Giới thiệu ứng dụng

BAO COURSE là ứng dụng danh sách khóa học trực tuyến được xây dựng bằng React Native và Expo.

Ứng dụng sử dụng REST API để tải dữ liệu JSON, chuyển đổi dữ liệu thành danh sách khóa học minh họa và hiển thị trên giao diện điện thoại.

Giao diện được thiết kế với màu xanh dương đậm kết hợp màu trắng, hướng đến phong cách hiện đại, trực quan và dễ sử dụng.

**Thông điệp:** Học hôm nay, dẫn đầu ngày mai.

## 4. Công nghệ sử dụng

- React Native.
- Expo.
- Expo Go.
- Expo Snack.
- JavaScript.
- REST API.
- JSON.
- Fetch API.
- React Hooks.
- Visual Studio Code.
- Git và GitHub.
- Trợ lý học lập trình PLAI.

## 5. Chức năng ứng dụng

- Tải danh sách dữ liệu từ REST API.
- Hiển thị danh sách bằng FlatList.
- Hiển thị hình ảnh và thông tin khóa học.
- Thống kê số lượng khóa học.
- Thống kê số lượng danh mục.
- Tìm kiếm theo tên khóa học.
- Hỗ trợ tìm kiếm tiếng Việt không dấu.
- Lọc khóa học theo danh mục.
- Hiển thị trạng thái đang tải.
- Hiển thị trạng thái tải thành công.
- Hiển thị thông báo lỗi kết nối.
- Tải lại dữ liệu sau khi khôi phục Internet.
- Kéo xuống để làm mới danh sách.
- Xử lý trường hợp không tìm thấy khóa học.
- Tái sử dụng các component giao diện.

## 6. REST API sử dụng

**API kiểm thử:**

https://dummyjson.com/products/category/laptops

**Phương thức:** GET

**Định dạng dữ liệu:** JSON

Ứng dụng sử dụng fetch() để gửi yêu cầu đến máy chủ, tiếp nhận dữ liệu JSON và chuyển đổi dữ liệu sản phẩm thành danh sách khóa học minh họa.

Các thông tin như tên khóa học, học phí, giảng viên, thời lượng và số bài học là dữ liệu mô phỏng phục vụ bài thực hành.

Hình ảnh và điểm đánh giá được lấy từ dữ liệu API sản phẩm.

Đây là API kiểm thử, không phải hệ thống cung cấp khóa học thực tế.

Ứng dụng sử dụng AbortController để giới hạn thời gian chờ kết nối trong 15 giây.

## 7. Cấu trúc mã nguồn

```text
th02-courses/
├── App.js
├── app.json
├── index.js
├── package.json
├── package-lock.json
├── assets/
├── src/
│   ├── components/
│   │   ├── CourseCard.js
│   │   ├── LoadingView.js
│   │   └── ErrorView.js
│   ├── screens/
│   │   └── CourseListScreen.js
│   └── services/
│       └── courseApi.js
├── screenshots/
│   ├── 01-danh-sach.png
│   ├── 02-tim-kiem.png
│   ├── 03-loc-danh-muc.png
│   ├── 04-dang-tai.png
│   ├── 05-loi-ket-noi.png
│   └── 06-tai-lai.png
├── .gitignore
└── README.md
```

## 8. Vai trò của các component

| Thành phần | Vai trò |
|---|---|
| App.js | Khởi tạo ứng dụng |
| CourseListScreen.js | Quản lý giao diện và danh sách khóa học |
| CourseCard.js | Hiển thị thông tin từng khóa học |
| LoadingView.js | Hiển thị trạng thái đang tải dữ liệu |
| ErrorView.js | Hiển thị lỗi kết nối và nút tải lại |
| courseApi.js | Kết nối REST API và xử lý JSON |
| useState | Quản lý trạng thái dữ liệu |
| useEffect | Tải dữ liệu khi khởi động ứng dụng |
| useCallback | Quản lý hàm tải dữ liệu |
| FlatList | Hiển thị danh sách khóa học |
| TextInput | Nhập từ khóa tìm kiếm |
| TouchableOpacity | Xử lý thao tác nhấn |
| RefreshControl | Làm mới danh sách |

## 9. Các đoạn mã quan trọng

### 9.1. Kết nối REST API

```javascript
const response = await fetch(API_URL, {
  signal: controller.signal,
});

if (!response.ok) {
  throw new Error(
    `Máy chủ trả về lỗi ${response.status}`
  );
}

const data = await response.json();
```

### 9.2. Quản lý trạng thái

```javascript
const [courses, setCourses] = useState([]);
const [loading, setLoading] = useState(true);
const [refreshing, setRefreshing] = useState(false);
const [error, setError] = useState('');
const [search, setSearch] = useState('');
const [category, setCategory] = useState('Tất cả');
```

### 9.3. Tải dữ liệu khi mở ứng dụng

```javascript
useEffect(() => {
  loadCourses();
}, [loadCourses]);
```

### 9.4. Hiển thị danh sách

```jsx
<FlatList
  data={filteredCourses}
  keyExtractor={(item) => String(item.id)}
  renderItem={({ item }) => (
    <CourseCard course={item} />
  )}
/>
```

### 9.5. Xử lý trạng thái tải và lỗi

```jsx
{loading ? (
  <LoadingView />
) : error ? (
  <ErrorView
    message={error}
    onRetry={() => loadCourses()}
  />
) : (
  // Hiển thị giao diện danh sách khóa học
  <View />
)}
```

Đoạn mã trên minh họa cách lựa chọn giao diện theo trạng thái. Phần giao diện danh sách đầy đủ được triển khai trong CourseListScreen.js.

## 10. Hướng dẫn cài đặt và chạy ứng dụng

### Bước 1: Tải mã nguồn

```bash
git clone https://github.com/DoTrungNgocBao/th02-courses.git
```

### Bước 2: Mở thư mục dự án

```bash
cd th02-courses
```

### Bước 3: Cài đặt thư viện

```bash
npm install
```

### Bước 4: Khởi động ứng dụng

```bash
npx expo start
```

Nếu gặp vấn đề kết nối mạng, sử dụng:

```bash
npx expo start --tunnel --clear
```

Đối với Windows PowerShell khi gặp lỗi thực thi script:

```powershell
npx.cmd expo start --tunnel --clear
```

### Bước 5: Chạy trên điện thoại

- Cài đặt Expo Go.
- Mở Expo Go.
- Quét mã QR xuất hiện trên Terminal.
- Chờ ứng dụng tải hoàn tất.
- Kiểm tra các chức năng.

### Chạy trực tuyến bằng Expo Snack

Truy cập:

https://snack.expo.dev/@dotrungngocbao/bao-course-th02

Chọn Web hoặc sử dụng thiết bị di động để kiểm tra ứng dụng.

## 11. Bảng kiểm thử

| Mã | Nội dung kiểm thử | Kết quả |
|---|---|---|
| TC01 | Tải dữ liệu từ REST API | Thành công |
| TC02 | Hiển thị danh sách khóa học | Thành công |
| TC03 | Tìm kiếm khóa học | Thành công |
| TC04 | Lọc theo danh mục | Thành công |
| TC05 | Hiển thị trạng thái đang tải | Thành công |
| TC06 | Tắt Internet và tải lại | Hiển thị lỗi |
| TC07 | Bật Internet và nhấn tải lại | Thành công |

## 12. Xử lý tình huống mất mạng

Khi thiết bị không có kết nối Internet, yêu cầu fetch() có thể thất bại hoặc vượt quá thời gian chờ.

Ứng dụng sử dụng try...catch để tiếp nhận và xử lý lỗi, sau đó hiển thị component ErrorView thay vì tiếp tục hiển thị trạng thái đang tải.

Các bước kiểm thử:

1. Mở ứng dụng khi có Internet.
2. Kiểm tra danh sách khóa học.
3. Tắt Wi-Fi và dữ liệu di động.
4. Nhấn nút tải lại.
5. Kiểm tra thông báo kết nối thất bại.
6. Bật lại kết nối Internet.
7. Nhấn nút Tải lại dữ liệu.
8. Kiểm tra danh sách khóa học xuất hiện trở lại.

## 13. Hình ảnh minh chứng

### Ảnh 01 – Hiển thị danh sách khóa học

Ứng dụng tải dữ liệu từ REST API và hiển thị danh sách thành công.

![Danh sách khóa học](screenshots/01-danh-sach.png)

### Ảnh 02 – Tìm kiếm khóa học

Người dùng nhập từ khóa để tìm kiếm khóa học phù hợp.

![Tìm kiếm khóa học](screenshots/02-tim-kiem.png)

### Ảnh 03 – Lọc theo danh mục

Ứng dụng hiển thị các khóa học thuộc danh mục được lựa chọn.

![Lọc danh mục](screenshots/03-loc-danh-muc.png)

### Ảnh 04 – Trạng thái đang tải

Ứng dụng hiển thị ActivityIndicator trong quá trình chờ dữ liệu từ API.

![Trạng thái đang tải](screenshots/04-dang-tai.png)

### Ảnh 05 – Lỗi kết nối Internet

Ứng dụng hiển thị thông báo kết nối thất bại khi không thể tải dữ liệu.

![Lỗi kết nối](screenshots/05-loi-ket-noi.png)

### Ảnh 06 – Tải lại dữ liệu thành công

Sau khi khôi phục Internet và nhấn tải lại, danh sách khóa học được hiển thị trở lại.

![Tải lại thành công](screenshots/06-tai-lai.png)

## 14. Quá trình học tập với PLAI

### PC1 – Hiểu đề bài

Phân tích yêu cầu xây dựng ứng dụng danh sách khóa học sử dụng REST API, JSON, state và effect.

### PC2 – Tìm cách giải quyết

Thiết kế cấu trúc thư mục, lựa chọn API kiểm thử, xây dựng giao diện và phân chia các component.

### PC3 – Hỗ trợ viết mã

Triển khai các component, kết nối API, hiển thị danh sách, tìm kiếm và lọc dữ liệu.

### PC4 – Tìm và sửa lỗi

Xây dựng cơ chế xử lý lỗi kết nối, kiểm tra dữ liệu JSON và giới hạn thời gian chờ phản hồi từ máy chủ.

### PC5 – Tự kiểm thử

Thực hiện kiểm thử ứng dụng trên điện thoại, bao gồm trạng thái đang tải, tải thành công, tìm kiếm, lọc danh mục, mất mạng và tải lại dữ liệu.

**Ghi chú:** Các nội dung trên mô tả quá trình thực hiện bài tập. Việc tương tác và nhận phản hồi PC1–PC5 của TH02 trên hệ thống PLAI chưa hoàn tất do hết hạn mức hỗ trợ AI trong ngày.

## 15. Đối chiếu yêu cầu bài tập

| Yêu cầu | Kết quả thực hiện |
|---|---|
| Tải dữ liệu từ API kiểm thử | Đã triển khai |
| Đọc dữ liệu JSON | Đã triển khai |
| Sử dụng state và effect | Đã triển khai |
| Trạng thái đang tải | Đã triển khai |
| Trạng thái thành công | Đã triển khai |
| Trạng thái thất bại | Đã triển khai |
| Tìm kiếm dữ liệu | Đã triển khai |
| Lọc dữ liệu | Đã triển khai |
| Xử lý mất mạng | Đã triển khai |
| Tải lại dữ liệu | Đã triển khai |
| README hướng dẫn chạy | Đã bổ sung |
| Hình ảnh minh chứng | 6 ảnh |
| Expo Snack | Đã triển khai |

## 16. Hạn chế và hướng phát triển

### Hạn chế

- Sử dụng API sản phẩm kiểm thử thay cho API khóa học thực tế.
- Chưa có chức năng đăng nhập và đăng ký.
- Chưa hỗ trợ lưu dữ liệu ngoại tuyến.
- Chưa có chức năng đăng ký khóa học hoặc thanh toán thực tế.

### Hướng phát triển

- Xây dựng REST API quản lý khóa học riêng.
- Bổ sung màn hình chi tiết khóa học.
- Bổ sung chức năng đăng nhập.
- Lưu danh sách khóa học yêu thích.
- Theo dõi tiến độ học tập.
- Hỗ trợ lưu trữ dữ liệu ngoại tuyến.

## 17. Kết luận

Thông qua bài thực hành TH02, em đã vận dụng kiến thức về React Native, component, props, state, effect, REST API, JSON, FlatList và xử lý sự kiện.

Ứng dụng BAO COURSE có khả năng tải dữ liệu, tìm kiếm, lọc danh mục, xử lý lỗi kết nối và khôi phục dữ liệu sau khi có Internet.

Bài thực hành giúp em hiểu rõ hơn về quá trình xây dựng ứng dụng di động kết nối với máy chủ thông qua REST API.

---

**Sinh viên thực hiện: Đỗ Trung Ngọc Bảo**

**Mã sinh viên: CDCNTT18A05**

**Lớp: CDCNTT18A**

**BAO COURSE – REACT NATIVE & EXPO – TH02**

**© 2026 – Đỗ Trung Ngọc Bảo**
