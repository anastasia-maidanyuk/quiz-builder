import Link from 'next/link';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionText?: string;
  actionLink?: string;
}

export default function EmptyState({ icon: Icon, title, description, actionText, actionLink }: EmptyStateProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-12 text-center shadow-sm">
      <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon className="text-blue-500 h-8 w-8" />
      </div>
      <h2 className="text-xl font-semibold text-slate-800">{title}</h2>
      <p className="text-slate-500 mt-2 mb-6">{description}</p>
      
      {actionText && actionLink && (
        <Link
          href={actionLink}
          className="inline-block bg-blue-100 text-blue-700 px-6 py-2 rounded-lg hover:bg-blue-200 font-medium transition"
        >
          {actionText}
        </Link>
      )}
    </div>
  );
}