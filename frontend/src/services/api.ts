import { CreateQuizRequest, Quiz, QuizListItem } from "../types/quiz";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

class QuizApiService {
  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  async createQuiz(data: CreateQuizRequest): Promise<Quiz> {
    return this.request<Quiz>('/quizzes', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getAllQuizzes(): Promise<QuizListItem[]> {
    return this.request<QuizListItem[]>('/quizzes');
  }

  async getQuizById(id: number): Promise<Quiz> {
    return this.request<Quiz>(`/quizzes/${id}`);
  }

  async deleteQuiz(id: number): Promise<{ message: string; id: number }> {
    return this.request(`/quizzes/${id}`, {
      method: 'DELETE',
    });
  }

  async checkHealth(): Promise<{ status: string; timestamp: string }> {
    return this.request('/health');
  }
}

export const quizApi = new QuizApiService();