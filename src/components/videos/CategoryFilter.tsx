import React from 'react';

interface CategoryFilterProps {
  currentCategory: string;
  onSelect: (category: string) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ currentCategory, onSelect }) => {
  const categories = [
    { id: 'all', label: '全部' },
    { id: 'music', label: '翻唱/原创' },
    { id: 'game', label: '游戏实况' },
    { id: 'chat', label: '杂谈' },
    { id: 'other', label: '其他' },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-8">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            currentCategory === cat.id
              ? 'bg-gradient-to-r from-primary-red to-primary-blue text-white shadow-md transform scale-105'
              : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
};