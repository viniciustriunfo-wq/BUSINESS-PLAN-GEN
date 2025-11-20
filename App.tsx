import React, { useState, useEffect } from 'react';
import { PlanSection, SectionData, ProjectContext, DEFAULT_CONTEXT } from './types';
import { generateSectionContent } from './services/geminiService';
import { SectionCard } from './components/SectionCard';
import { Icon } from './components/Icon';

const App: React.FC = () => {
  const [context, setContext] = useState<ProjectContext>(DEFAULT_CONTEXT);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState<PlanSection | null>(PlanSection.EXECUTIVE_SUMMARY);
  
  // Initialize sections
  const [sections, setSections] = useState<SectionData[]>(
    Object.values(PlanSection).map((sectionId) => ({
      id: sectionId,
      title: sectionId,
      content: "",
      isGenerating: false,
      isComplete: false,
      promptDescription: ""
    }))
  );

  const handleContextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setContext(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerateSection = async (sectionId: PlanSection) => {
    setSections(prev => prev.map(s => s.id === sectionId ? { ...s, isGenerating: true } : s));
    
    // Get previously generated content to provide context continuity
    const generatedSoFar = sections
      .filter(s => s.isComplete)
      .map(s => s.content)
      .join("\n\n");

    try {
      const content = await generateSectionContent(sectionId, context, generatedSoFar);
      
      setSections(prev => prev.map(s => 
        s.id === sectionId 
          ? { ...s, content, isGenerating: false, isComplete: true } 
          : s
      ));
    } catch (error) {
      console.error("Error generating section:", error);
      setSections(prev => prev.map(s => s.id === sectionId ? { ...s, isGenerating: false } : s));
    }
  };

  const handleGenerateAll = async () => {
    // Sequential generation to maintain context
    for (const section of sections) {
      if (!section.isComplete) {
        setActiveSection(section.id);
        await handleGenerateSection(section.id);
      }
    }
  };

  const calculateProgress = () => {
    const completed = sections.filter(s => s.isComplete).length;
    return Math.round((completed / sections.length) * 100);
  };

  return (
    <div className="min-h-screen bg-cyber-900 flex text-slate-200 font-sans selection:bg-cyber-500/30">
      
      {/* Sidebar Configuration */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-80 bg-cyber-800 border-r border-cyber-700 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:relative lg:translate-x-0`}
      >
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-cyber-500 rounded-lg shadow-lg shadow-cyber-500/20">
              <Icon name="Hexagon" className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white leading-tight">Digital Canvas</h1>
              <span className="text-xs text-cyber-400 uppercase tracking-wider">Architect AI</span>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Project Name</label>
              <input 
                type="text" 
                name="projectName"
                value={context.projectName}
                onChange={handleContextChange}
                className="w-full bg-cyber-900 border border-cyber-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-cyber-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Core Concept</label>
              <textarea 
                name="coreConcept"
                rows={4}
                value={context.coreConcept}
                onChange={handleContextChange}
                className="w-full bg-cyber-900 border border-cyber-700 rounded-lg px-3 py-2 text-sm text-gray-300 focus:ring-2 focus:ring-cyber-500 focus:border-transparent outline-none transition-all resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Target Audience</label>
              <textarea 
                name="targetAudience"
                rows={2}
                value={context.targetAudience}
                onChange={handleContextChange}
                className="w-full bg-cyber-900 border border-cyber-700 rounded-lg px-3 py-2 text-sm text-gray-300 focus:ring-2 focus:ring-cyber-500 focus:border-transparent outline-none transition-all resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Tech Stack Details</label>
              <textarea 
                name="techStackDetails"
                rows={3}
                value={context.techStackDetails}
                onChange={handleContextChange}
                className="w-full bg-cyber-900 border border-cyber-700 rounded-lg px-3 py-2 text-sm text-gray-300 focus:ring-2 focus:ring-cyber-500 focus:border-transparent outline-none transition-all resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Business Goals</label>
              <textarea 
                name="businessGoals"
                rows={3}
                value={context.businessGoals}
                onChange={handleContextChange}
                className="w-full bg-cyber-900 border border-cyber-700 rounded-lg px-3 py-2 text-sm text-gray-300 focus:ring-2 focus:ring-cyber-500 focus:border-transparent outline-none transition-all resize-none"
              />
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-cyber-700">
            <p className="text-xs text-gray-500 leading-relaxed">
              Powered by <span className="text-cyber-400">Gemini 2.5 Flash</span> with Reasoning. Modify context to refine generation results.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Header */}
        <header className="h-16 bg-cyber-900/80 backdrop-blur-md border-b border-cyber-700 flex items-center justify-between px-6 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 text-gray-400 hover:text-white"
            >
              <Icon name="Menu" size={20} />
            </button>
            <h2 className="text-xl font-semibold text-white hidden sm:block">Business Plan Generation</h2>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-1">
                <span>COMPLETION</span>
                <span className="text-cyber-400">{calculateProgress()}%</span>
              </div>
              <div className="w-32 h-1.5 bg-cyber-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyber-500 to-cyber-accent transition-all duration-500 ease-out"
                  style={{ width: `${calculateProgress()}%` }}
                />
              </div>
            </div>
            
            <button 
              onClick={handleGenerateAll}
              className="bg-white text-cyber-900 hover:bg-gray-100 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all shadow-lg shadow-white/10"
            >
              <Icon name="Zap" size={16} className="fill-cyber-900" />
              <span>Auto-Generate Plan</span>
            </button>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10 scroll-smooth">
          <div className="max-w-4xl mx-auto space-y-6 pb-20">
            <div className="mb-8">
               <h1 className="text-3xl font-bold text-white mb-2">{context.projectName}</h1>
               <p className="text-gray-400">Strategic Roadmap & Execution Plan</p>
            </div>

            {sections.map((section) => (
              <SectionCard 
                key={section.id}
                section={section}
                isActive={activeSection === section.id}
                onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
                onGenerate={handleGenerateSection}
              />
            ))}

            {/* Export/Print Footer */}
            <div className="mt-12 pt-8 border-t border-cyber-700 flex justify-between items-center">
              <p className="text-sm text-gray-500">
                Generated content is for strategic planning purposes. Review with legal/financial advisors.
              </p>
              <button 
                onClick={() => window.print()}
                className="flex items-center gap-2 text-cyber-400 hover:text-white transition-colors text-sm font-medium px-4 py-2 rounded-lg hover:bg-cyber-800"
              >
                <Icon name="Printer" size={16} />
                Print / Save as PDF
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;