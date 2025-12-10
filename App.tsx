import React, { useState } from 'react';
import { Leaf, Activity, ChevronDown, ChevronUp, RefreshCw, BookOpen, Globe, ExternalLink } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import Quiz from './components/Quiz';
import ResultChart from './components/ResultChart';
import { QUESTIONS_DATA, CONSTITUTION_DESCRIPTIONS, CONSTITUTION_NAMES, UI_TEXT, TCM_STANDARD_URL } from './constants';
import { ConstitutionType, ConstitutionResult, AnalysisResult, Language } from './types';
import { generateTCMAdvice } from './services/geminiService';

type ViewState = 'intro' | 'quiz' | 'result';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('intro');
  const [lang, setLang] = useState<Language>('zh'); // Default to Chinese
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [aiAdvice, setAiAdvice] = useState<string>('');
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [expandedType, setExpandedType] = useState<ConstitutionType | null>(null);

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'zh' : 'en');
  };

  const calculateResults = (answers: Record<number, number>) => {
    // 1. Group answers by constitution
    const scoresByTyp: Record<ConstitutionType, { sum: number; count: number }> = {} as any;
    
    // Initialize
    Object.values(ConstitutionType).forEach(t => {
      scoresByTyp[t] = { sum: 0, count: 0 };
    });

    // Sum raw scores
    QUESTIONS_DATA.forEach(q => {
      const score = answers[q.id];
      if (score) {
        scoresByTyp[q.type].sum += score;
        scoresByTyp[q.type].count += 1;
      }
    });

    const results: ConstitutionResult[] = [];

    Object.entries(scoresByTyp).forEach(([typeStr, data]) => {
      const type = typeStr as ConstitutionType;
      // Standard algorithm: [(Raw Score - Question Count) / (Question Count * 4)] * 100
      let standardizedScore = 0;
      if (data.count > 0) {
        standardizedScore = ((data.sum - data.count) / (data.count * 4)) * 100;
      }
      
      results.push({
        type,
        score: standardizedScore,
        rawScore: data.sum,
        questionCount: data.count,
        isMain: false,
        isTendency: false
      });
    });

    // Determine Main types and Tendencies
    const pathologicalResults = results.filter(r => r.type !== ConstitutionType.PingHe);
    const pingHeResult = results.find(r => r.type === ConstitutionType.PingHe);

    const mainTypes: ConstitutionType[] = [];
    const tendencies: ConstitutionType[] = [];

    pathologicalResults.forEach(r => {
      if (r.score >= 40) {
        r.isMain = true;
        mainTypes.push(r.type);
      } else if (r.score >= 30) {
        r.isTendency = true;
        tendencies.push(r.type);
      }
    });

    // Check Balanced Status
    if (pingHeResult) {
      const maxPathologicalScore = Math.max(...pathologicalResults.map(r => r.score));
      if (pingHeResult.score >= 60 && maxPathologicalScore < 30) {
        pingHeResult.isMain = true;
        mainTypes.unshift(ConstitutionType.PingHe);
      }
    }

    // Default fallback
    if (mainTypes.length === 0 && tendencies.length === 0) {
      mainTypes.push(ConstitutionType.PingHe);
    }

    const finalAnalysis: AnalysisResult = {
      mainTypes,
      tendencies,
      results: results.sort((a, b) => b.score - a.score),
    };

    setAnalysis(finalAnalysis);
    setView('result');
    fetchAdvice(finalAnalysis);
  };

  const fetchAdvice = async (data: AnalysisResult) => {
    setLoadingAdvice(true);
    setAiAdvice('');
    // Pass current language to AI service
    const advice = await generateTCMAdvice(data, lang);
    setAiAdvice(advice);
    setLoadingAdvice(false);
  };

  const reset = () => {
    setAnalysis(null);
    setAiAdvice('');
    setView('intro');
  };

  return (
    <div className="flex flex-col min-h-screen bg-tcm-50 font-sans text-tcm-900">
      {/* Header */}
      <header className="bg-white border-b border-tcm-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary-dark">
            <Leaf className="w-6 h-6" />
            <h1 className="text-xl font-serif font-bold tracking-tight">{UI_TEXT.subtitle[lang]}</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-tcm-600 hover:bg-tcm-100 transition-colors"
            >
              <Globe size={16} />
              <span>{lang === 'en' ? 'EN' : '中文'}</span>
            </button>

            {view === 'result' && (
              <button onClick={reset} className="text-sm text-tcm-600 hover:text-primary flex items-center gap-1">
                <RefreshCw size={14} />
                <span className="hidden sm:inline">{UI_TEXT.retakeBtn[lang]}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-6">
        
        {/* VIEW: INTRO */}
        {view === 'intro' && (
          <div className="max-w-lg text-center space-y-8 animate-in fade-in zoom-in duration-500">
            <div className="w-24 h-24 bg-tcm-200 rounded-full mx-auto flex items-center justify-center text-primary-dark mb-4">
              <Activity size={48} />
            </div>
            <h2 className="text-4xl font-serif text-tcm-900">{UI_TEXT.heroTitle[lang]}</h2>
            <p className="text-lg text-tcm-600 leading-relaxed">
              {UI_TEXT.heroDesc[lang]}
            </p>
            
            <div className="flex flex-col gap-3 text-sm text-tcm-500">
              <div className="p-4 bg-white rounded-xl border border-tcm-200 shadow-sm text-left">
                <p className="mb-2"><strong>Tip:</strong> {UI_TEXT.heroTip[lang]}</p>
                <p>⏱️ {UI_TEXT.heroTime[lang]}</p>
              </div>
              
              <a 
                href={TCM_STANDARD_URL} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1 hover:text-primary transition-colors hover:underline"
              >
                <span>{UI_TEXT.sourceRef[lang]}</span>
                <ExternalLink size={12} />
              </a>
            </div>

            <button 
              onClick={() => setView('quiz')}
              className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full text-lg font-medium transition-all shadow-lg hover:shadow-xl w-full sm:w-auto"
            >
              {UI_TEXT.startBtn[lang]}
            </button>
          </div>
        )}

        {/* VIEW: QUIZ */}
        {view === 'quiz' && (
          <Quiz onComplete={calculateResults} lang={lang} />
        )}

        {/* VIEW: RESULT */}
        {view === 'result' && analysis && (
          <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4 duration-700">
            
            {/* Left Column: Summary & Chart */}
            <div className="lg:col-span-1 space-y-6">
              {/* Primary Result Card */}
              <div className="bg-white rounded-2xl p-6 border border-tcm-200 shadow-sm">
                <h3 className="text-sm uppercase tracking-wider text-tcm-500 mb-2 font-bold">{UI_TEXT.primaryType[lang]}</h3>
                <div className="space-y-2">
                  {analysis.mainTypes.map(t => (
                    <span key={t} className="inline-block bg-primary/10 text-primary-dark px-3 py-1 rounded-full text-sm font-bold border border-primary/20 mr-2">
                      {CONSTITUTION_NAMES[t][lang]}
                    </span>
                  ))}
                  {analysis.mainTypes.length === 0 && <span className="text-lg">{UI_TEXT.mixed[lang]}</span>}
                </div>
                {analysis.tendencies.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-tcm-100">
                    <h4 className="text-xs uppercase text-tcm-400 mb-1">{UI_TEXT.tendencies[lang]}</h4>
                    <div className="flex flex-wrap gap-1">
                       {analysis.tendencies.map(t => (
                        <span key={t} className="text-xs bg-tcm-100 text-tcm-600 px-2 py-0.5 rounded-md">
                          {CONSTITUTION_NAMES[t][lang]}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Chart */}
              <ResultChart results={analysis.results} lang={lang} />
              
              {/* Detailed Score Breakdown Accordion */}
              <div className="bg-white rounded-2xl shadow-sm border border-tcm-200 overflow-hidden">
                <div className="p-4 bg-tcm-50 border-b border-tcm-100 font-medium text-tcm-700 flex items-center gap-2">
                  <Activity size={16} /> {UI_TEXT.allScores[lang]}
                </div>
                <div className="divide-y divide-tcm-100 max-h-[300px] overflow-y-auto">
                   {analysis.results.map((r) => (
                     <div key={r.type} className="bg-white">
                        <button 
                          onClick={() => setExpandedType(expandedType === r.type ? null : r.type)}
                          className="w-full flex items-center justify-between p-3 text-sm hover:bg-tcm-50 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-2 h-2 rounded-full" 
                              style={{ backgroundColor: r.score >= 40 ? '#d48c70' : r.score >= 30 ? '#eab308' : '#78866b' }}
                            />
                            <span>{CONSTITUTION_NAMES[r.type][lang]}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-tcm-500">{r.score.toFixed(0)}</span>
                            {expandedType === r.type ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
                          </div>
                        </button>
                        {expandedType === r.type && (
                          <div className="p-3 text-xs text-tcm-600 bg-tcm-50/50 border-t border-tcm-50 leading-relaxed">
                            {CONSTITUTION_DESCRIPTIONS[r.type][lang]}
                          </div>
                        )}
                     </div>
                   ))}
                </div>
              </div>
            </div>

            {/* Right Column: AI Analysis */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-tcm-200 shadow-md min-h-[500px] relative">
                 <div className="flex items-center gap-3 mb-6 border-b border-tcm-100 pb-4">
                    <div className="bg-accent/10 p-2 rounded-lg text-accent">
                       <BookOpen size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-serif font-bold">{UI_TEXT.analysisTitle[lang]}</h2>
                      <p className="text-xs text-tcm-500">{UI_TEXT.poweredBy[lang]}</p>
                    </div>
                 </div>

                 {loadingAdvice ? (
                   <div className="space-y-4 animate-pulse">
                      <div className="h-4 bg-tcm-100 rounded w-3/4"></div>
                      <div className="h-4 bg-tcm-100 rounded w-full"></div>
                      <div className="h-4 bg-tcm-100 rounded w-5/6"></div>
                      <div className="h-32 bg-tcm-50 rounded w-full mt-6"></div>
                      <div className="text-center text-sm text-tcm-400 mt-4">{UI_TEXT.consulting[lang]}</div>
                   </div>
                 ) : (
                   <div className="prose prose-stone prose-headings:font-serif prose-headings:text-primary-dark prose-a:text-accent max-w-none text-sm sm:text-base leading-7">
                     <ReactMarkdown>{aiAdvice}</ReactMarkdown>
                   </div>
                 )}
              </div>

              <div className="p-4 rounded-xl bg-orange-50 border border-orange-100 text-orange-800 text-xs">
                {UI_TEXT.disclaimer[lang]}
              </div>
            </div>

          </div>
        )}
      </main>
    </div>
  );
};

export default App;