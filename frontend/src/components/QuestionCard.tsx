import { QuestionType, Question } from '../types/quiz';
import { CheckCircle, ListChecks, Type } from 'lucide-react';
import { theme } from '../styles';

interface QuestionCardProps {
  question: Question;
  index: number;
}

export default function QuestionCard({ question, index }: QuestionCardProps) {
  
  const getIcon = (type: QuestionType) => {
    if (type === QuestionType.BOOLEAN) return <CheckCircle size={16} />;
    if (type === QuestionType.CHECKBOX) return <ListChecks size={16} />;
    return <Type size={16} />;
  };

  return (
    <div className={`${theme.card.base} mb-4`}>
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-sm">
            {index + 1}
          </span>
          <h3 className="text-lg font-medium text-slate-900">{question.text}</h3>
        </div>
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600">
          {getIcon(question.type)} {question.type}
        </span>
      </div>

      {(question.type === QuestionType.CHECKBOX || question.type === QuestionType.BOOLEAN) && question.options && (
        <div className="space-y-2 pl-11">
          {question.options.map((opt, idx) => (
            <div
              key={idx}
              className={`${theme.form.optionBox} bg-white border-slate-200 text-slate-700 cursor-default hover:border-slate-200`}
            >
              <div className={`w-5 h-5 flex items-center justify-center border border-slate-300 ${question.type === QuestionType.CHECKBOX ? 'rounded' : 'rounded-full'}`}>
              </div>
              <span className="font-medium">{opt}</span>
            </div>
          ))}
        </div>
      )}

      {question.type === QuestionType.INPUT && (
        <div className="pl-11 mt-2">
          <input type="text" placeholder="Text answer..." disabled className={theme.form.input + " bg-slate-50 cursor-default"} />
        </div>
      )}
    </div>
  );
}