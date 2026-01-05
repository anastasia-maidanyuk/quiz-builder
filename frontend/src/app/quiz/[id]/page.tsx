'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { quizApi } from '@/src/services/api';
import { Quiz } from '@/src/types/quiz';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { theme } from '@/src/styles';
import QuestionCard from '@/src/components/QuestionCard';

export default function QuizDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadQuiz();
  }, [params.id]);

  const loadQuiz = async () => {
    try {
      setIsLoading(true);
      const id = parseInt(Array.isArray(params.id) ? params.id[0] : params.id as string);
      if (isNaN(id)) throw new Error('Invalid ID');
      const data = await quizApi.getQuizById(id);
      setQuiz(data);
    } catch (e) {
      console.error(e);
      setError('Quiz not found or deleted.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (quiz && confirm(`Delete "${quiz.title}"?`)) {
      try {
        await quizApi.deleteQuiz(quiz.id!);
        router.push('/'); 
      } catch (e) {
        alert('Failed to delete.');
      }
    }
  };

  if (isLoading) return <div className={theme.state.loading}>Loading...</div>;
  
  if (error || !quiz) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center p-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">❌ Error</h2>
        <p className="text-gray-600 mb-6">{error}</p>
        <Link href="/" className={theme.button.primary}>Back to Home</Link>
      </div>
    );
  }

  return (
    <div className={theme.layout.container}>
      
      <div className="mb-6">
        <Link href="/" className="inline-flex items-center text-slate-500 hover:text-blue-600 font-medium transition">
          <ArrowLeft size={20} className="mr-1" /> Back to Quizzes
        </Link>
      </div>

      <div className={theme.card.base + " mb-6 flex justify-between items-start"}>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">{quiz.title}</h1>
          <p className="text-gray-500 mt-2 flex items-center gap-2 text-sm">
            <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded font-semibold">{quiz.questions.length} Questions</span>
            <span>• Created {new Date(quiz.createdAt || '').toLocaleDateString()}</span>
          </p>
        </div>
        <button 
          onClick={handleDelete} 
          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
          title="Delete Quiz"
        >
          <Trash2 size={24} />
        </button>
      </div>

      <div className="space-y-4">
        {quiz.questions.length === 0 ? (
          <div className={theme.state.empty}>
            No questions in this quiz yet.
          </div>
        ) : (
          quiz.questions.map((q, i) => (
            <QuestionCard 
              key={q.id || i} 
              question={q} 
              index={i}
            />
          ))
        )}
      </div>

    </div>
  );
}