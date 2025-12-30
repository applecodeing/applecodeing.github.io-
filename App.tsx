
import React, { useState, useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CHAPTERS, CHARACTERS, NOVEL_TITLE } from './constants';
import { analyzePsychology } from './services/geminiService';

// Home Component
const Home: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="space-y-12">
      <section className="text-center py-16 space-y-6">
        <h2 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter mono">
          {NOVEL_TITLE}
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          마지막 지하철, 폐쇄된 열차 칸. 16명의 승객과 잔혹한 생존 실험.
          당신은 인간성을 지키며 살아남을 수 있겠는가?
        </p>
        <button 
          onClick={() => navigate(`/read/${CHAPTERS[0].id}`)}
          className="bg-red-700 hover:bg-red-600 text-white px-8 py-3 rounded-none font-bold transition-all uppercase mono tracking-widest"
        >
          실험 시작
        </button>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CHAPTERS.map((ch) => (
          <div 
            key={ch.id}
            onClick={() => navigate(`/read/${ch.id}`)}
            className="group relative border border-white/10 p-6 cursor-pointer hover:border-red-600 transition-all bg-zinc-900/50"
          >
            <div className="absolute top-0 right-0 p-2 text-[10px] mono text-gray-600 group-hover:text-red-500">
              {ch.id.toUpperCase()}
            </div>
            <span className="text-red-500 text-sm mono mb-2 block">{ch.title}</span>
            <h3 className="text-xl font-bold group-hover:text-white transition-colors">{ch.subtitle}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

// Reader Component with Auto-Scroll functionality
const Reader: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const chapter = CHAPTERS.find(c => c.id === id);
  const [scrollSpeed, setScrollSpeed] = useState(0); // 0 = stopped, 1-10 speed levels
  const scrollRef = useRef<number | null>(null);

  // 스크롤 최상단 이동 및 속도 초기화 (챕터 변경 시)
  useEffect(() => {
    window.scrollTo(0, 0);
    setScrollSpeed(0);
  }, [id]);

  useEffect(() => {
    if (scrollSpeed > 0) {
      const scroll = () => {
        window.scrollBy({ top: scrollSpeed / 2, left: 0, behavior: 'auto' });
        scrollRef.current = requestAnimationFrame(scroll);
      };
      scrollRef.current = requestAnimationFrame(scroll);
    } else {
      if (scrollRef.current) cancelAnimationFrame(scrollRef.current);
    }
    return () => {
      if (scrollRef.current) cancelAnimationFrame(scrollRef.current);
    };
  }, [scrollSpeed]);

  if (!chapter) return <div>Chapter not found.</div>;

  const nextChapter = CHAPTERS[CHAPTERS.indexOf(chapter) + 1];

  return (
    <div className="space-y-16 pb-32 relative">
      {/* Auto-scroll Controller */}
      <div className="fixed bottom-10 right-10 z-50 flex flex-col items-center gap-2 bg-zinc-900/90 border border-white/10 p-4 backdrop-blur-md rounded-lg shadow-2xl">
        <span className="text-[10px] mono text-gray-400 uppercase font-bold">자동 스크롤 속도</span>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setScrollSpeed(s => Math.max(0, s - 1))}
            className="text-white hover:text-red-500 text-xl font-bold mono w-8 h-8 flex items-center justify-center border border-white/5 bg-white/5"
          >
            -
          </button>
          <span className="text-red-600 font-bold mono w-6 text-center text-lg">{scrollSpeed}</span>
          <button 
            onClick={() => setScrollSpeed(s => Math.min(10, s + 1))}
            className="text-white hover:text-red-500 text-xl font-bold mono w-8 h-8 flex items-center justify-center border border-white/5 bg-white/5"
          >
            +
          </button>
        </div>
        {scrollSpeed > 0 && (
          <button 
            onClick={() => setScrollSpeed(0)} 
            className="text-[10px] text-gray-400 font-bold hover:text-red-500 transition-colors tracking-widest mt-1"
          >
            정지
          </button>
        )}
      </div>

      <div className="text-center space-y-2">
        <span className="text-red-600 mono font-bold uppercase tracking-widest">{chapter.title}</span>
        <h2 className="text-4xl font-bold text-white tracking-tight">{chapter.subtitle}</h2>
      </div>

      <div className="space-y-12 max-w-2xl mx-auto leading-relaxed text-lg font-light text-gray-300">
        {chapter.content.map((p, idx) => (
          <p key={idx} className="hover:text-white transition-colors">
            {p}
          </p>
        ))}
      </div>

      {chapter.missions && chapter.missions.map(mission => (
        <div key={mission.id} className="bg-red-950/20 border-l-4 border-red-600 p-8 space-y-4 mono shadow-lg">
          <h4 className="text-red-500 font-bold text-xl uppercase tracking-tighter">{mission.name}</h4>
          <p className="text-sm italic text-gray-400">{mission.description}</p>
          <div className="space-y-2">
            <p className="text-[10px] uppercase text-red-800 font-black tracking-widest">[RULES]</p>
            <ul className="list-disc list-inside text-sm space-y-1 text-gray-400">
              {mission.rules.map((rule, idx) => <li key={idx}>{rule}</li>)}
            </ul>
          </div>
          {mission.outcome && (
            <div className="mt-4 pt-4 border-t border-red-900/50">
              <p className="text-[10px] uppercase text-red-800 font-black tracking-widest">[OUTCOME]</p>
              <p className="text-sm font-bold text-gray-200 mt-1">{mission.outcome}</p>
            </div>
          )}
        </div>
      ))}

      <div className="flex justify-between items-center pt-16 border-t border-white/5">
        <button 
          onClick={() => navigate('/')}
          className="text-gray-500 hover:text-red-500 transition-colors flex items-center gap-2 font-bold text-sm uppercase tracking-widest mono"
        >
          ← 목록으로
        </button>
        {nextChapter && (
          <button 
            onClick={() => navigate(`/read/${nextChapter.id}`)}
            className="bg-red-700 hover:bg-red-600 text-white px-6 py-2 mono transition-all font-bold text-sm tracking-widest uppercase"
          >
            다음 장으로 →
          </button>
        )}
      </div>
    </div>
  );
};

// Characters Component
const Characters: React.FC = () => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedChar, setSelectedChar] = useState<string | null>(null);

  const handleAnalyze = async (charName: string) => {
    setLoading(true);
    setSelectedChar(charName);
    const result = await analyzePsychology(charName, "이 인물의 가장 깊은 공포와 실험 속에서의 심리 변화를 분석해줘.");
    setAnalysis(result || "분석 불가");
    setLoading(false);
  };

  return (
    <div className="space-y-12">
      <h2 className="text-3xl font-bold text-white mono uppercase tracking-widest">인물 프로필</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CHARACTERS.map((char) => (
          <div key={char.name} className="bg-zinc-900/80 border border-white/5 p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold text-white">{char.name}</h3>
              <span className={`px-2 py-0.5 text-[10px] mono font-bold uppercase ${
                char.status === 'Alive' ? 'bg-green-900 text-green-300' : 
                char.status === 'Removed' ? 'bg-red-900 text-red-300' : 'bg-zinc-800 text-zinc-400'
              }`}>
                {char.status}
              </span>
            </div>
            <p className="text-red-500 text-xs mono uppercase font-bold tracking-widest">{char.role}</p>
            <p className="text-sm text-gray-400 leading-snug">{char.description}</p>
            <button 
              onClick={() => handleAnalyze(char.name)}
              className="w-full py-2 bg-white/5 hover:bg-red-900/20 text-xs mono border border-white/10 hover:border-red-600 transition-all uppercase tracking-widest"
            >
              심리 분석 요청
            </button>
          </div>
        ))}
      </div>

      {selectedChar && (
        <div className="bg-zinc-950 border border-red-900/30 p-8 space-y-4 shadow-2xl">
          <h4 className="text-red-600 font-bold mono uppercase tracking-widest text-xs">SYSTEM ANALYSIS: {selectedChar}</h4>
          {loading ? (
            <div className="animate-pulse text-gray-600 mono italic text-sm tracking-widest">데이터 분석 중...</div>
          ) : (
            <div className="text-gray-300 leading-relaxed whitespace-pre-wrap text-sm">
              {analysis}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Archive Component
const Archive: React.FC = () => {
  return (
    <div className="space-y-12">
      <h2 className="text-3xl font-bold text-white mono tracking-tighter uppercase tracking-widest">실험 아카이브</h2>
      <div className="space-y-8">
        <div className="bg-zinc-900/50 p-6 border border-white/5 space-y-4 shadow-xl">
          <h3 className="text-lg font-bold text-red-500 mono tracking-widest uppercase">[설계자 보고서 - 비밀문서]</h3>
          <p className="text-sm text-gray-400">
            실험 목적: 극한 상황에서의 집단 폭력성 정당화 및 개인의 생존 본능 데이터 수집.
          </p>
          <div className="grid grid-cols-2 gap-4 text-xs mono">
            <div className="p-3 bg-black/40 border border-white/5">
              <span className="block text-gray-600 uppercase mb-1">성공률</span>
              <span className="text-red-500 font-bold">6.25% (1/16)</span>
            </div>
            <div className="p-3 bg-black/40 border border-white/5">
              <span className="block text-gray-600 uppercase mb-1">7차 실험 결과</span>
              <span className="text-white font-bold">변칙 생존 (6명)</span>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900/50 p-6 border border-white/5 space-y-4 shadow-xl">
          <h3 className="text-lg font-bold text-zinc-400 mono tracking-widest uppercase">[미발견된 편지]</h3>
          <p className="text-sm text-gray-400 italic leading-relaxed">
            "부디 고민하세요. 저항하세요. 그리고 포기하지 마세요. 인간성을." - 한지우
          </p>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/read/:id" element={<Reader />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/archive" element={<Archive />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
