import Link from 'next/link';
import { QuizListItem } from '../types/quiz';
import { Trash2, Calendar, FileQuestion } from 'lucide-react';
import { theme } from '../styles'; 

interface QuizCardProps {
  quiz: QuizListItem;
  onDelete: (e: React.MouseEvent, id: number, title: string) => void;
}

export default function QuizCard({ quiz, onDelete }: QuizCardProps) {
  return (
    <Link href={`/quiz/${quiz.id}`} className={theme.card.hoverable}>
      <div className={theme.card.header}>
        <div>
          <h2 className={`${theme.card.title} group-hover:text-blue-600`}>
            {quiz.title}
          </h2>
          <div className={theme.card.meta}>
            <span className="flex items-center gap-1">
              <FileQuestion size={14} /> {quiz.questionCount} q
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={14} /> {new Date(quiz.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
        <button
          onClick={(e) => onDelete(e, quiz.id, quiz.title)}
          className={theme.button.icon}
          title="Delete quiz"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </Link>
  );
}