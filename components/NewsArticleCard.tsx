import React from 'react';
import { NewsArticle } from '../types';

interface NewsArticleCardProps {
  article: NewsArticle;
  onSelect: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export const NewsArticleCard: React.FC<NewsArticleCardProps> = ({ article, onSelect, className, style }) => {
  return (
    <div 
        className={`bg-galaxea rounded-lg shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer group ${className || ''}`} 
        onClick={onSelect}
        style={style}
    >
      <div className="overflow-hidden aspect-video">
        <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="p-6">
        <p className="text-gray-400 text-sm mb-2">{new Date(article.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
        <h3 className="font-bold text-xl text-white mb-3 group-hover:text-thalassophile transition-colors">{article.title}</h3>
        <p className="text-gray-300 line-clamp-3 text-sm">{article.summary}</p>
      </div>
       <div className="p-6 pt-0">
         <span className="text-blue-bobbin font-bold inline-block">Leer más...</span>
      </div>
    </div>
  );
};