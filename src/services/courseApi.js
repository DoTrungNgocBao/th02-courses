
const API_URL = 'https://dummyjson.com/products/category/laptops';

const courseNames = [
  'Lập trình React Native',
  'Lập trình JavaScript',
  'Thiết kế giao diện UI/UX',
  'Lập trình Node.js',
  'Phát triển ứng dụng di động',
];

const categories = [
  'Di động',
  'Lập trình',
  'Thiết kế',
  'Backend',
  'Di động',
];

export async function fetchCourses() {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 15000);

  try {
    const response = await fetch(API_URL, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(
        `Máy chủ trả về lỗi ${response.status}`
      );
    }

    const data = await response.json();

    if (!Array.isArray(data.products)) {
      throw new Error('Dữ liệu API không hợp lệ.');
    }

    return data.products.map((item, index) => ({
      id: item.id,
      title: courseNames[index % courseNames.length],
      category: categories[index % categories.length],
      description:
        'Khóa học thực hành từ cơ bản đến nâng cao.',
      instructor: 'BAO COURSE Academy',
      image: item.thumbnail,
      rating: item.rating,
      duration: `${12 + index * 4} giờ`,
      lessons: 20 + index * 5,
      price: 199000 + index * 50000,
    }));
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error(
        'Kết nối quá thời gian. Vui lòng thử lại.'
      );
    }

    throw new Error(
      'Không thể tải khóa học. Vui lòng kiểm tra kết nối Internet và thử lại.'
    );
  } finally {
    clearTimeout(timeout);
  }
}
