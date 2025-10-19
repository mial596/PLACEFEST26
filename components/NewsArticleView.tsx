import React from 'react';
import { NewsArticle } from '../types';

interface NewsArticleViewProps {
  article: NewsArticle;
  onBack: () => void;
}

export const NewsArticleView: React.FC<NewsArticleViewProps> = ({ article, onBack }) => {
  return (
    <div className="fade-in">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-8 text-blue-bobbin hover:text-thalassophile font-bold flex items-center gap-2 transition-colors duration-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Volver a Noticias
        </button>
        <div className="bg-galaxea rounded-xl shadow-2xl border border-genie overflow-hidden">
            <div className="aspect-video">
                <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-8 md:p-12">
                <p className="text-gray-400 text-sm mb-2">{new Date(article.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <h1 className="text-4xl font-display text-white mb-6 tracking-wider">{article.title}</h1>
                <div className="prose prose-invert prose-lg text-gray-300 max-w-none" dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br />') }} />
            </div>
        </div>
      </div>
    </div>
  );
};