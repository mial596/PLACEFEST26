import React from 'react';
import { NewsArticle } from '../types';
import { NewsArticleCard } from './NewsArticleCard';

interface NewsFeedProps {
  articles: NewsArticle[];
  onSelectArticle: (id: number) => void;
}

export const NewsFeed: React.FC<NewsFeedProps> = ({ articles, onSelectArticle }) => {
  return (
    <div className="fade-in">
      <h2 className="text-5xl font-display text-center mb-12 text-white tracking-wider">
        Últimas <span className="text-ginger-beer">Noticias</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article, index) => (
          <NewsArticleCard 
            key={article.id} 
            article={article} 
            onSelect={() => onSelectArticle(article.id)}
            style={{ animationDelay: `${index * 100}ms`, opacity: 0 }}
            className="fade-in-up"
          />
        ))}
      </div>
    </div>
  );
};