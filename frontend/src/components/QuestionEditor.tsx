import { Question, QuestionType } from '../types/quiz';
import { Trash2 } from 'lucide-react';
import { theme } from '../styles';

interface QuestionEditorProps {
  question: Question | Omit<Question, 'id'>;
  index: number;
  onUpdate: (field: keyof Question, value: string | QuestionType | string[]) => void;
  onDelete: () => void;
  canDelete: boolean;
}

export default function QuestionEditor({ question, index, onUpdate, onDelete, canDelete }: QuestionEditorProps) {
  
  // Обробка вводу опцій (String -> Array)
  const handleOptionsChange = (value: string) => {
    const optionsArray = value.split(',').map(o => o.trim()).filter(o => o.length > 0);
    onUpdate('options', optionsArray);
  };

  return (
    <div className={theme.card.base + " relative"}>
      {/* Заголовок картки */}
      <div className="flex justify-between mb-4">
        <span className="font-semibold text-slate-400">Question {index + 1}</span>
        {canDelete && (
          <button type="button" onClick={onDelete} className="text-red-400 hover:text-red-600 transition">
            <Trash2 size={18} />
          </button>
        )}
      </div>

      <div className="grid gap-4">
        {/* Вибір типу */}
        <select 
          value={question.type} 
          onChange={(e) => onUpdate('type', e.target.value)} 
          className={theme.form.select}
        >
          <option value={QuestionType.INPUT}>Text Input</option>
          <option value={QuestionType.BOOLEAN}>True/False</option>
          <option value={QuestionType.CHECKBOX}>Multiple Choice</option>
        </select>
        
        {/* Текст питання */}
        <input 
          required 
          type="text" 
          value={question.text} 
          onChange={(e) => onUpdate('text', e.target.value)} 
          placeholder="Question text..." 
          className={theme.form.input} 
        />
        
        {/* Специфічне поле для Multiple Choice */}
        {(question.type === QuestionType.CHECKBOX) && (
          <div className="animate-fadeIn">
            <input 
              type="text" 
              placeholder="Options separated by comma (e.g. Red, Blue, Green)" 
              // Тут ми не прив'язуємо value напряму до масиву, бо це складно редагувати
              // Користувач вводить текст, ми конвертуємо його в масив "на льоту"
              onChange={(e) => handleOptionsChange(e.target.value)} 
              className={`${theme.form.input} border-dashed mb-3`} 
            />
            
            {/* Відображення бейджів (твоя фіча) */}
            {question.options && question.options.length > 0 && (
              <div className="flex flex-wrap gap-2 p-3 bg-slate-50 rounded-lg border border-slate-100">
                {question.options.map((opt, idx) => (
                  <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full font-medium shadow-sm">
                    {opt}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}