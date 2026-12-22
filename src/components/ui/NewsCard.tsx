import type { NewsArticle } from '../../data/news';
import { Calendar } from 'lucide-react';

interface NewsCardProps {
  article: NewsArticle;
}

export function NewsCard({ article }: NewsCardProps) {
  const date = new Date(article.date).toLocaleDateString();

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={article.image} 
          alt={article.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          {article.tags.map((tag, i) => (
            <span key={i} className="px-3 py-1 bg-white/90 backdrop-blur-sm text-morocco-red text-xs font-bold rounded-full shadow-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
          <Calendar className="w-4 h-4" />
          <span>{date}</span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-3 leading-snug group-hover:text-morocco-red transition-colors">
          {article.title}
        </h3>

        <p className="text-gray-600 text-sm mb-6 flex-grow line-clamp-3 leading-relaxed">
          {article.summary}
        </p>

        <button className="text-left font-bold text-morocco-red hover:text-red-800 transition-colors mt-auto inline-flex items-center gap-2">
          Read full article <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}

function ArrowRight(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
