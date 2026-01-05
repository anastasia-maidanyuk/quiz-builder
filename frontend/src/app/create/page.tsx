'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { quizApi } from '@/src/services/api';
import { Question, QuestionType } from '@/src/types/quiz';
import { Plus, ArrowLeft } from "lucide-react";
import Link from 'next/link';
import { theme } from '@/src/styles';
import QuestionEditor from '@/src/components/QuestionEditor'; 

export default function CreateQuizPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState<Omit<Question, 'id'>[]>([
    { type: QuestionType.INPUT, text: '', options: [] }
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleUpdateQuestion = (index: number, field: keyof Question, value: string | QuestionType | string[]) => {
    const updated = [...questions];
    
    updated[index] = { ...updated[index], [field]: value };
    
    if (field === 'type' && value !== QuestionType.CHECKBOX) {
        updated[index].options = [];
    }
    setQuestions(updated);
  };

  const addQuestion = () => {
    setQuestions([...questions, { type: QuestionType.INPUT, text: '', options: [] }]);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const hasInvalidCheckbox = questions.some(
        q => q.type === QuestionType.CHECKBOX && (!q.options || q.options.length < 2)
    );

    if (hasInvalidCheckbox) {
      alert('Multiple Choice questions must have at least 2 options.');
      setIsSubmitting(false);
      return;
    }

    try {
      await quizApi.createQuiz({ title, questions });
      router.push('/');
    } catch { 
      alert('Error creating quiz'); 
      setIsSubmitting(false); 
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <Link href="/" className={theme.button.back}><ArrowLeft size={18} /> Back</Link>
      <h1 className="text-3xl font-bold text-slate-800 mb-8">Create New Quiz</h1>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label className={theme.form.label}>Quiz Title</label>
          <input 
            required 
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="e.g., Math Test" 
            className={theme.form.input} 
          />
        </div>

        <div className="space-y-6">
          {questions.map((q, i) => (
            <QuestionEditor 
              key={i}
              index={i}
              question={q}
              onUpdate={(field, value) => handleUpdateQuestion(i, field, value)}
              onDelete={() => removeQuestion(i)}
              canDelete={questions.length > 1}
            />
          ))}
        </div>

        <div className="space-y-4 pt-4">
          <button type="button" onClick={addQuestion} className={theme.button.dashed}>
            <Plus size={20} className="inline mr-2" /> Add Question
          </button>
          
          <button type="submit" disabled={isSubmitting} className={theme.button.primary + " w-full justify-center"}>
            {isSubmitting ? 'Creating...' : 'Save Quiz'}
          </button>
        </div>
      </form>
    </div>
  );
}