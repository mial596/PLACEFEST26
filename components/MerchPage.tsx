// components/MerchPage.tsx

import React from 'react';
import { MerchItem } from '../types';

interface MerchPageProps {
  merchItems: MerchItem[];
}

const MerchCard: React.FC<{ item: MerchItem, index: number }> = ({ item, index }) => {
  return (
    <div 
      className="bg-galaxea rounded-lg shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl group fade-in-up"
      style={{ animationDelay: `${index * 70}ms`, opacity: 0 }}
    >
      <div className="overflow-hidden aspect-square">
        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="p-6">
        <h3 className="font-bold text-lg text-white mb-2 truncate" title={item.name}>{item.name}</h3>
        <div className="flex justify-between items-center">
          <p className="text-xl font-bold text-thalassophile">${item.price.toFixed(2)}</p>
          <a 
            href={item.linkUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-red-radish text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition-all transform hover:scale-105 text-sm"
          >
            Comprar
          </a>
        </div>
      </div>
    </div>
  )
}

export const MerchPage: React.FC<MerchPageProps> = ({ merchItems }) => {
  return (
    <div className="fade-in">
      <h2 className="text-5xl font-display text-center mb-12 text-white tracking-wider">
        Merch <span className="text-red-radish">Oficial</span>
      </h2>
      {merchItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {merchItems.map((item, index) => (
            <MerchCard key={item.id} item={item} index={index} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-galaxea rounded-lg">
          <p className="text-xl text-gray-400">No hay merchandising disponible en este momento.</p>
        </div>
      )}
    </div>
  );
};
