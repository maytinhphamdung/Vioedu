import { Question } from "../types";
import { getRandomQuestions } from "../data/questionBank";

export const generateQuestions = async (topicId: string, count: number): Promise<Question[]> => {
  // Giả lập độ trễ mạng để UI mượt mà hơn (như đang tải thật)
  await new Promise(resolve => setTimeout(resolve, 600));

  try {
    const questions = getRandomQuestions(topicId, count);
    
    // Nếu số lượng câu hỏi trong kho ít hơn số lượng yêu cầu,
    // ta có thể nhân bản lên hoặc chỉ trả về tối đa số có sẵn.
    // Ở đây ta trả về tối đa số có sẵn để đảm bảo chất lượng.
    return questions;
  } catch (error) {
    console.error("Error generating questions:", error);
    throw error;
  }
};