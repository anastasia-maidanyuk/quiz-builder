'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { quizApi } from '../services/api';
import { QuizListItem } from '../types/quiz';
import { Plus, LayoutList, Loader2, FileQuestion } from 'lucide-react';
import QuizCard from '../components/QuizCard';
import { theme } from '../styles'; // Імпорт
import EmptyState from '../components/EmptyState';

export default function Home() {
  const [quizzes, setQuizzes] = useState<QuizListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadQuizzes();
  }, []);

  const loadQuizzes = async () => {
    try {
      setIsLoading(true);
      setQuizzes(await quizApi.getAllQuizzes());
    } catch { setError('Failed to load quizzes.'); } 
    finally { setIsLoading(false); }
  };

  const handleDelete = async (e: React.MouseEvent, id: number, title: string) => {
    e.preventDefault();
    if (confirm(`Delete "${title}"?`)) {
      await quizApi.deleteQuiz(id);
      setQuizzes((prev) => prev.filter((q) => q.id !== id));
    }
  };

  if (isLoading) return <div className={theme.state.loading}><Loader2 className="animate-spin h-8 w-8" /></div>;

  return (
    <div className={theme.layout.container}>
      <div className={theme.layout.header}>
        <div>
          <h1 className={theme.layout.title}><LayoutList className="text-blue-600" /> All Quizzes</h1>
          <p className={theme.layout.subtitle}>Total: {quizzes.length}</p>
        </div>
        <Link href="/create" className={theme.button.primary}><Plus size={20} /> Create New</Link>
      </div>

      {error && <div className={theme.state.error}>{error}</div>}

      {quizzes.length === 0 ? (
        <EmptyState icon={FileQuestion} title="No quizzes yet" description="Create your first quiz." actionText="Create First Quiz" actionLink="/create"/>
      ) : (
        <div className={theme.layout.grid}>
          {quizzes.map((quiz) => <QuizCard key={quiz.id} quiz={quiz} onDelete={handleDelete} />)}
        </div>
      )}
    </div>
  );
}