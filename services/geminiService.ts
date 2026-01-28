import { GoogleGenAI, Type } from "@google/genai";
import { Question } from "../types";

// Helper to sanitize JSON string if necessary
const cleanJsonString = (str: string) => {
  // Sometimes models add markdown code blocks
  return str.replace(/```json/g, '').replace(/```/g, '').trim();
};

export const generateQuestions = async (topicName: string, count: number): Promise<Question[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Bạn là một giáo viên Toán lớp 6 giỏi, chuyên ôn luyện thi VioEdu.
    Nhiệm vụ: Tạo ra ${count} câu hỏi trắc nghiệm Toán lớp 6 về chủ đề: "${topicName}".
    
    Yêu cầu nội dung:
    1. Bám sát chương trình GDPT 2018 và cấu trúc VioEdu.
    2. Chỉ ra câu hỏi có 1 đáp án đúng duy nhất trong 4 phương án.
    3. Phân bổ mức độ khó: 40% Nhận biết, 40% Thông hiểu, 20% Vận dụng.
    4. Ngôn ngữ tiếng Việt trong sáng, dễ hiểu cho học sinh lớp 6.
    5. Các ký hiệu toán học (lũy thừa, độ, vv) hãy viết dưới dạng text unicode đẹp mắt (ví dụ: 2², 5³, x², 90°) hoặc mô tả rõ ràng, không dùng LaTeX phức tạp gây lỗi hiển thị.
    6. Giải thích đáp án phải mang tính sư phạm, chỉ ra vì sao đúng/sai.

    Yêu cầu định dạng JSON:
    Trả về một mảng JSON các đối tượng câu hỏi.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              text: { 
                type: Type.STRING,
                description: "Nội dung câu hỏi"
              },
              options: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "Danh sách 4 phương án trả lời"
              },
              correctIndex: { 
                type: Type.INTEGER,
                description: "Chỉ số của đáp án đúng (0-3)"
              },
              explanation: { 
                type: Type.STRING,
                description: "Giải thích chi tiết cho đáp án đúng"
              },
              difficulty: { 
                type: Type.STRING,
                description: "Mức độ: Nhận biết, Thông hiểu, hoặc Vận dụng"
              }
            },
            required: ["text", "options", "correctIndex", "explanation", "difficulty"]
          }
        }
      }
    });

    if (!response.text) {
      throw new Error("Không nhận được dữ liệu từ AI");
    }

    const rawData = JSON.parse(cleanJsonString(response.text));
    
    // Map to ensure IDs and type safety
    return rawData.map((q: any, index: number) => ({
      id: `q_${Date.now()}_${index}`,
      text: q.text,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      difficulty: q.difficulty
    }));

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};