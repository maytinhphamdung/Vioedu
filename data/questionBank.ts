import { Question } from '../types';

// Hàm hỗ trợ tạo ID duy nhất
const createId = (prefix: string, index: number) => `${prefix}_${index}_${Date.now()}`;

// Dữ liệu mẫu - Bạn hãy copy và thêm nhiều câu hỏi vào mảng này
// Key của object là ID của chủ điểm (khớp với constants.ts)
export const QUESTION_BANK: Record<string, Omit<Question, 'id'>[]> = {
  'luythua_sosanh': [
    {
      text: "So sánh 2³ và 3².",
      options: ["2³ > 3²", "2³ < 3²", "2³ = 3²", "Không so sánh được"],
      correctIndex: 1,
      explanation: "Ta có: 2³ = 8 và 3² = 9. Vì 8 < 9 nên 2³ < 3².",
      difficulty: "Thông hiểu"
    },
    {
      text: "So sánh 4³ và 2⁶.",
      options: ["4³ > 2⁶", "4³ < 2⁶", "4³ = 2⁶", "4³ ≥ 2⁶"],
      correctIndex: 2,
      explanation: "Ta có: 4³ = (2²)³ = 2⁶. Vậy hai số này bằng nhau.",
      difficulty: "Vận dụng"
    },
    {
      text: "Số nào lớn hơn: 5² hay 2⁵?",
      options: ["5²", "2⁵", "Bằng nhau", "Không xác định"],
      correctIndex: 1,
      explanation: "5² = 25; 2⁵ = 32. Vì 32 > 25 nên 2⁵ lớn hơn.",
      difficulty: "Thông hiểu"
    },
    {
      text: "Kết quả so sánh 1¹⁰⁰ và 100⁰ là?",
      options: ["1¹⁰⁰ > 100⁰", "1¹⁰⁰ < 100⁰", "1¹⁰⁰ = 100⁰", "Khác nhau"],
      correctIndex: 2,
      explanation: "1¹⁰⁰ = 1; 100⁰ = 1 (mọi số khác 0 mũ 0 đều bằng 1). Vậy hai số bằng nhau.",
      difficulty: "Nhận biết"
    },
    {
      text: "So sánh 10²⁰ và 90¹⁰",
      options: ["10²⁰ < 90¹⁰", "10²⁰ > 90¹⁰", "10²⁰ = 90¹⁰", "Đáp án khác"],
      correctIndex: 1,
      explanation: "10²⁰ = (10²)¹⁰ = 100¹⁰. Vì 100 > 90 nên 100¹⁰ > 90¹⁰. Vậy 10²⁰ > 90¹⁰.",
      difficulty: "Vận dụng"
    }
  ],
  'luythua_nhan': [
    {
      text: "Viết kết quả phép tính 3⁴ . 3⁵ dưới dạng một lũy thừa.",
      options: ["3²⁰", "3⁹", "9²⁰", "3¹"],
      correctIndex: 1,
      explanation: "Khi nhân hai lũy thừa cùng cơ số, ta giữ nguyên cơ số và cộng các số mũ: 3^(4+5) = 3⁹.",
      difficulty: "Nhận biết"
    },
    {
      text: "Tính x⁵ . x . x²",
      options: ["x⁷", "x⁸", "x¹⁰", "x⁹"],
      correctIndex: 1,
      explanation: "x⁵ . x . x² = x⁵ . x¹ . x² = x^(5+1+2) = x⁸.",
      difficulty: "Thông hiểu"
    }
  ],
  'songuyento': [
    {
      text: "Trong các số sau, số nào là số nguyên tố?",
      options: ["9", "15", "2", "27"],
      correctIndex: 2,
      explanation: "Số 2 là số nguyên tố chẵn duy nhất. Các số 9, 15, 27 đều chia hết cho 3 nên là hợp số.",
      difficulty: "Nhận biết"
    },
    {
      text: "Số nguyên tố nhỏ nhất có hai chữ số là?",
      options: ["10", "11", "13", "12"],
      correctIndex: 1,
      explanation: "10 là hợp số, 11 là số nguyên tố. Vậy 11 là số nguyên tố nhỏ nhất có 2 chữ số.",
      difficulty: "Thông hiểu"
    },
    {
      text: "Khẳng định nào sau đây là đúng?",
      options: ["Mọi số nguyên tố đều là số lẻ", "Hợp số phải là số chẵn", "Số 0 là số nguyên tố", "Có duy nhất một số nguyên tố chẵn"],
      correctIndex: 3,
      explanation: "Số 2 là số nguyên tố chẵn duy nhất.",
      difficulty: "Nhận biết"
    }
  ],
  'hinh_vuong': [
    {
      text: "Diện tích hình vuông có cạnh 5cm là:",
      options: ["20 cm²", "25 cm²", "10 cm²", "25 cm"],
      correctIndex: 1,
      explanation: "Diện tích hình vuông = cạnh x cạnh = 5 x 5 = 25 (cm²).",
      difficulty: "Nhận biết"
    },
    {
      text: "Một hình vuông có chu vi 16m. Diện tích của nó là bao nhiêu?",
      options: ["16 m²", "4 m²", "8 m²", "32 m²"],
      correctIndex: 0,
      explanation: "Cạnh hình vuông là: 16 : 4 = 4(m). Diện tích là: 4 x 4 = 16 (m²).",
      difficulty: "Thông hiểu"
    }
  ],
  'thutu_pheptinh': [
      {
        text: "Thứ tự thực hiện phép tính trong biểu thức không có dấu ngoặc là:",
        options: ["Cộng trừ → Nhân chia → Lũy thừa", "Lũy thừa → Nhân chia → Cộng trừ", "Nhân chia → Cộng trừ → Lũy thừa", "Từ trái sang phải"],
        correctIndex: 1,
        explanation: "Ưu tiên: Lũy thừa trước, rồi đến Nhân và Chia, cuối cùng là Cộng và Trừ.",
        difficulty: "Nhận biết"
      },
      {
        text: "Giá trị của biểu thức 2 . 5² - 3 . 4 là:",
        options: ["92", "38", "88", "16"],
        correctIndex: 1,
        explanation: "2 . 25 - 12 = 50 - 12 = 38.",
        difficulty: "Thông hiểu"
      }
  ],
  'cong_khacdau': [
      {
          text: "Tính: (-15) + 5",
          options: ["-10", "10", "-20", "20"],
          correctIndex: 0,
          explanation: "Hai số trái dấu, ta lấy số lớn trừ số bé và mang dấu của số lớn: -(15 - 5) = -10.",
          difficulty: "Nhận biết"
      },
      {
          text: "Kết quả của phép tính 20 + (-35) là:",
          options: ["15", "-15", "55", "-55"],
          correctIndex: 1,
          explanation: "-(35 - 20) = -15.",
          difficulty: "Thông hiểu"
      }
  ]
  // ... Bạn có thể tiếp tục thêm các chủ điểm khác tương tự
};

// Hàm lấy ngẫu nhiên câu hỏi
export const getRandomQuestions = (topicId: string, count: number): Question[] => {
  const sourceQuestions = QUESTION_BANK[topicId] || [];
  
  if (sourceQuestions.length === 0) {
     // Dữ liệu dự phòng nếu chủ điểm chưa được nhập
     return Array.from({ length: count }).map((_, i) => ({
        id: `fallback_${i}`,
        text: `Câu hỏi mẫu cho chủ điểm ${topicId} (Dữ liệu đang cập nhật). 1 + 1 = ?`,
        options: ["1", "2", "3", "4"],
        correctIndex: 1,
        explanation: "Đây là câu hỏi giữ chỗ do ngân hàng câu hỏi chưa có dữ liệu cho chủ đề này.",
        difficulty: "Nhận biết"
     }));
  }

  // Thuật toán xáo trộn Fisher-Yates
  const shuffled = [...sourceQuestions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  // Lấy n câu đầu tiên
  const selected = shuffled.slice(0, count);

  // Map thêm ID duy nhất cho mỗi lượt chơi
  return selected.map((q, index) => ({
    ...q,
    id: createId(topicId, index)
  }));
};