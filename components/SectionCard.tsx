import React from 'react';
import ReactMarkdown from 'react-markdown';
import { SectionData } from '../types';
import { Icon } from './Icon';

interface SectionCardProps {
  section: SectionData;
  onGenerate: (id: SectionData['id']) => void;
  isActive: boolean;
  onClick: () => void;
}

export const SectionCard: React.FC<SectionCardProps> = ({ section, onGenerate, isActive, onClick }) => {
  return (
    <div 
      className={`border rounded-xl overflow-hidden transition-all duration-300 ${
        isActive 
          ? 'border-cyber-500 bg-cyber-800/50 shadow-lg shadow-cyber-500/10' 
          : 'border-cyber-700 bg-cyber-900/50 hover:border-cyber-400/50'
      }`}
    >
      <div 
        className="p-4 flex items-center justify-between cursor-pointer select-none bg-cyber-800/30"
        onClick={onClick}
      >
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${section.isComplete ? 'text-green-400 bg-green-400/10' : 'text-cyber-400 bg-cyber-400/10'}`}>
             <Icon name={section.isComplete ? 'CheckCircle2' : 'FileText'} size={20} />
          </div>
          <h3 className={`font-semibold ${isActive ? 'text-white' : 'text-gray-400'}`}>
            {section.title}
          </h3>
        </div>
        
        <div className="flex items-center gap-2">
          {section.isGenerating ? (
            <div className="flex items-center gap-2 text-cyber-400 text-sm animate-pulse">
              <Icon name="Loader2" className="animate-spin" size={16} />
              <span>Reasoning...</span>
            </div>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onGenerate(section.id);
              }}
              className={`p-2 rounded-md transition-colors ${
                section.isComplete 
                  ? 'text-gray-400 hover:text-white hover:bg-cyber-700' 
                  : 'text-cyber-400 hover:bg-cyber-500/20'
              }`}
              title={section.isComplete ? "Regenerate" : "Generate Section"}
            >
              <Icon name={section.isComplete ? "RotateCcw" : "Sparkles"} size={18} />
            </button>
          )}
          <Icon 
            name="ChevronDown" 
            className={`transition-transform duration-300 text-gray-500 ${isActive ? 'rotate-180' : ''}`} 
            size={20} 
          />
        </div>
      </div>

      {isActive && (
        <div className="p-6 border-t border-cyber-700/50 bg-cyber-900/30 animate-in fade-in slide-in-from-top-2 duration-200">
          {section.content ? (
            <div className="markdown-body">
              <ReactMarkdown>{section.content}</ReactMarkdown>
            </div>
          ) : (
            <div className="py-8 text-center text-gray-500 flex flex-col items-center gap-3">
              <Icon name="Bot" size={48} className="opacity-20" />
              <p className="text-sm max-w-md mx-auto">
                {section.isGenerating 
                  ? "The AI Architect is analyzing technical feasibility and drafting this section..." 
                  : "Ready to draft. Click the sparkle icon to generate this section based on your project context."}
              </p>
              {!section.isGenerating && (
                 <button
                 onClick={() => onGenerate(section.id)}
                 className="mt-2 px-4 py-2 bg-cyber-500 hover:bg-cyber-400 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
               >
                 <Icon name="Sparkles" size={16} />
                 Generate Content
               </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};