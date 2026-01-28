import React from 'react';
import { Topic } from '../types';
import { Calculator, Shapes, CheckCircle2 } from 'lucide-react';

interface TopicSelectorProps {
  topics: Topic[];
  selectedTopic: Topic | null;
  onSelect: (topic: Topic) => void;
}

const TopicSelector: React.FC<TopicSelectorProps> = ({ topics, selectedTopic, onSelect }) => {
  const arithmeticTopics = topics.filter(t => t.group === 'arithmetic');
  const geometryTopics = topics.filter(t => t.group === 'geometry');

  const renderGroup = (groupTopics: Topic[], title: string, icon: React.ReactNode, colorClass: string) => (
    <div className="mb-6">
      <h3 className={`flex items-center text-lg font-bold mb-3 ${colorClass}`}>
        {icon}
        <span className="ml-2">{title}</span>
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {groupTopics.map((topic) => {
          const isSelected = selectedTopic?.id === topic.id;
          return (
            <button
              key={topic.id}
              onClick={() => onSelect(topic)}
              className={`
                relative p-4 rounded-xl border-2 text-left transition-all duration-200
                ${isSelected 
                  ? 'border-indigo-500 bg-indigo-50 shadow-md transform scale-[1.02]' 
                  : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50'
                }
              `}
            >
              <div className="pr-6 text-slate-700 font-medium text-sm md:text-base">
                {topic.name}
              </div>
              {isSelected && (
                <div className="absolute top-1/2 right-3 -translate-y-1/2 text-indigo-600">
                  <CheckCircle2 size={20} />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-4xl mx-auto p-2">
      {renderGroup(arithmeticTopics, 'Số Học', <Calculator size={24} />, 'text-blue-600')}
      {renderGroup(geometryTopics, 'Hình Học', <Shapes size={24} />, 'text-emerald-600')}
    </div>
  );
};

export default TopicSelector;