
import React, { useState, useEffect } from 'react';
import { UserProfile, JobInfo, JobAnalysisResult } from './types';
import { analyzeJob } from './services/geminiService';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>({
    major: '',
    experience: '',
    hardSkills: '',
    coreNeeds: '',
  });
  const [job, setJob] = useState<JobInfo>({
    companyName: '',
    jdText: '',
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<JobAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (result) {
      document.body.style.backgroundColor = '#E5E4E2';
      document.body.style.color = '#4A4A4A';
    } else {
      document.body.style.backgroundColor = '#E5E4E2';
      document.body.style.color = '#4A4A4A';
    }
  }, [result]);

  const handleAnalyze = async () => {
    if (!profile.major || !job.jdText) {
      setError('请填写个人画像与JD文本。');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await analyzeJob(profile, job);
      setResult(data);
    } catch (err: any) {
      setError('审计失败: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-24 fade-in">
      <header className="mb-24 text-center">
        <div className="inline-block px-6 py-2 border border-slate-400/20 text-xs font-bold uppercase tracking-[0.4em] text-slate-500 mb-8">
          Career Audit Division // Intel 04
        </div>
        <h1 className="text-6xl md:text-8xl font-semibold tracking-[0.2em] text-[#555555] mb-8">
          JOB LENS
        </h1>
        <p className="text-slate-500 max-w-3xl mx-auto text-xl md:text-2xl font-light leading-relaxed">
          识破职场画饼，锁定长线价值。基于 AI 的上帝视角岗位审计。
        </p>
      </header>

      {!result ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <section className="space-y-10 morandi-card p-12 rounded-xl">
            <h2 className="text-base font-bold uppercase tracking-widest text-slate-400 flex items-center gap-5">
              <span className="w-10 h-10 rounded-full debossed-badge text-sm">01</span>
              Candidate Profile
            </h2>
            <div className="space-y-8">
              <div>
                <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-widest">专业与核心语种</label>
                <input 
                  className="w-full bg-[#F5F5F5] border border-[#C0C0C0] rounded-md px-5 py-4 focus:border-slate-800 outline-none transition text-lg placeholder-serif"
                  placeholder="如：西语硕士 / 重点外语院校"
                  value={profile.major}
                  onChange={e => setProfile({...profile, major: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-widest">核心经历矩阵</label>
                <textarea 
                  className="w-full bg-[#F5F5F5] border border-[#C0C0C0] rounded-md p-5 h-40 focus:border-slate-800 outline-none transition text-lg leading-relaxed placeholder-serif"
                  placeholder="关键里程碑、核心业务逻辑、海外实战经验..."
                  value={profile.experience}
                  onChange={e => setProfile({...profile, experience: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-widest">核心技能</label>
                  <input 
                    className="w-full bg-[#F5F5F5] border border-[#C0C0C0] rounded-md px-5 py-4 focus:border-slate-800 outline-none transition text-lg placeholder-serif"
                    placeholder="Python, SEO, 拉美物流"
                    value={profile.hardSkills}
                    onChange={e => setProfile({...profile, hardSkills: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-widest">职业诉求</label>
                  <input 
                    className="w-full bg-[#F5F5F5] border border-[#C0C0C0] rounded-md px-5 py-4 focus:border-slate-800 outline-none transition text-lg placeholder-serif"
                    placeholder="高溢价 / 长期主义 / WLB"
                    value={profile.coreNeeds}
                    onChange={e => setProfile({...profile, coreNeeds: e.target.value})}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-10 morandi-card p-12 rounded-xl">
            <h2 className="text-base font-bold uppercase tracking-widest text-slate-400 flex items-center gap-5">
              <span className="w-10 h-10 rounded-full debossed-badge text-sm">02</span>
              Audit Target
            </h2>
            <div className="space-y-8">
              <div>
                <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-widest">目标组织</label>
                <input 
                  className="w-full bg-[#F5F5F5] border border-[#C0C0C0] rounded-md px-5 py-4 focus:border-slate-800 outline-none transition text-lg placeholder-serif"
                  placeholder="公司名称或所属行业..."
                  value={job.companyName}
                  onChange={e => setJob({...job, companyName: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-widest">JD 文本快照</label>
                <textarea 
                  className="w-full bg-[#F5F5F5] border border-[#C0C0C0] rounded-md p-5 h-64 focus:border-slate-800 outline-none transition text-lg leading-relaxed placeholder-serif"
                  placeholder="粘贴完整的岗位职责描述..."
                  value={job.jdText}
                  onChange={e => setJob({...job, jdText: e.target.value})}
                />
              </div>
              <button 
                onClick={handleAnalyze}
                disabled={loading}
                className="w-full py-5 bg-slate-800 text-white text-sm font-bold uppercase tracking-[0.4em] hover:bg-slate-700 transition active:scale-[0.99] disabled:opacity-50"
              >
                {loading ? 'Performing Audit...' : 'Execute Full Audit'}
              </button>
              {error && <p className="text-red-500 text-sm font-bold text-center uppercase tracking-widest">{error}</p>}
            </div>
          </section>
        </div>
      ) : (
        <AnalysisDashboard result={result} onReset={reset} />
      )}

      {loading && (
        <div className="fixed inset-0 bg-[#E5E4E2]/80 backdrop-blur-md z-50 flex flex-col items-center justify-center p-8">
           <div className="w-16 h-16 border-4 border-slate-300 border-t-slate-800 rounded-full animate-spin mb-8"></div>
           <p className="text-lg font-bold uppercase tracking-[0.5em] text-slate-500 animate-pulse">
             System Auditing in Progress
           </p>
        </div>
      )}
    </div>
  );
};

const AnalysisDashboard: React.FC<{ result: JobAnalysisResult, onReset: () => void }> = ({ result, onReset }) => {
  const report = result.job_audit_report;
  const score = report.score_card;

  return (
    <div className="fade-in space-y-16">
      {/* Score Card Section */}
      <div 
        className="rounded-3xl p-12 md:p-16 text-white shadow-2xl relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${score.ui_config.bg_gradient.join(', ')})` }}
      >
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="text-center md:text-left flex-1">
             <div className="text-xs font-black uppercase tracking-[0.4em] mb-4 opacity-70">JobLens Match Score</div>
             <div className="text-9xl font-black tracking-tighter mb-4">{score.match_score}</div>
             <div className="inline-block px-4 py-1.5 bg-white/20 rounded-full text-sm font-bold uppercase tracking-widest backdrop-blur-md">
                {score.score_vibe}
             </div>
          </div>
          <div 
            className="flex-1 p-8 rounded-2xl backdrop-blur-xl border border-white/20"
            style={{ backgroundColor: score.ui_config.roast_bubble_color }}
          >
            <p className="text-2xl md:text-3xl font-medium leading-relaxed italic">
              "{score.one_sentence_roast}"
            </p>
          </div>
        </div>
        {/* Subtle decorative grid overlay for the score card */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Behavioral Decoder */}
        <div className="morandi-card p-12 rounded-xl">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-10 border-l-4 border-slate-300 pl-5">
            03 Behavioral Decoder
          </h3>
          <div className="space-y-8">
            {report.behavioral_decoder.map((item, idx) => (
              <div 
                key={idx} 
                className="p-8 rounded-xl border-l-4 transition-all hover:scale-[1.01]"
                style={{ backgroundColor: item.ui_box.bg_color, borderLeftColor: item.ui_box.accent_line }}
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-bold text-slate-400 italic">Source: "{item.source}"</span>
                  <span className="text-[10px] font-black uppercase px-3 py-1 rounded border border-black/5 bg-black/5 text-slate-500">
                    {item.ui_box.tag_label}
                  </span>
                </div>
                <p className="text-lg font-bold text-slate-800 leading-relaxed">
                  {item.truth}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Salary and Health Section */}
        <div className="space-y-12">
          {/* Salary Strategy Box */}
          <div 
            className="p-10 rounded-xl border-l-4"
            style={{ backgroundColor: report.salary_strategy_box.ui_box.bg_color, borderLeftColor: report.salary_strategy_box.ui_box.accent_line }}
          >
            <div className="flex items-center gap-4 mb-6">
               <span className="text-3xl">{report.salary_strategy_box.ui_box.icon}</span>
               <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Salary Strategy</h3>
            </div>
            <div className="space-y-6">
               <div>
                  <div className="text-[11px] font-black text-slate-400 uppercase mb-2">Market Average</div>
                  <div className="text-2xl font-bold text-slate-800">{report.salary_strategy_box.current_market_avg}</div>
               </div>
               <div>
                  <div className="text-[11px] font-black text-slate-400 uppercase mb-2">Your Leverage</div>
                  <p className="text-lg text-slate-700 leading-relaxed">{report.salary_strategy_box.your_leverage}</p>
               </div>
            </div>
          </div>

          {/* Career Health Check */}
          <div 
            className="p-10 rounded-xl border-l-4"
            style={{ backgroundColor: report.career_health_check.ui_box.bg_color, borderLeftColor: report.career_health_check.ui_box.accent_line }}
          >
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Career Health Check</h3>
            <div className="flex items-center gap-3 mb-4">
               <span className="text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 bg-black/5 rounded">
                 Status: {report.career_health_check.status}
               </span>
            </div>
            <p className="text-lg font-medium text-slate-700 italic leading-relaxed">
              {report.career_health_check.warning}
            </p>
          </div>
        </div>
      </div>

      {/* Optimization Toolbox */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="morandi-card p-12 rounded-xl">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-10 border-l-4 border-slate-300 pl-5">
            04 Tactical Resume Pivots
          </h3>
          <ul className="space-y-6">
            {report.job_optimization.resume_pivots.map((pivot, idx) => (
              <li key={idx} className="flex gap-6 text-base font-medium text-slate-700 leading-relaxed">
                <span className="text-slate-300 font-bold tabular-nums text-2xl">{idx + 1}.</span>
                {pivot}
              </li>
            ))}
          </ul>
        </div>

        <div className="morandi-card p-12 rounded-xl">
           <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-10 border-l-4 border-slate-300 pl-5">
             05 Lethal Counter Questions
           </h3>
           <div className="space-y-6">
             {report.job_optimization.lethal_questions.map((q, i) => (
               <div key={i} className="p-6 bg-white rounded-lg border border-slate-200 text-lg font-bold text-slate-700 shadow-sm transition hover:border-slate-400">
                  <span className="text-slate-300 mr-4">Q{i+1}.</span>
                  {q}
               </div>
             ))}
           </div>
        </div>
      </div>

      {/* Interview Defense */}
      <div className="morandi-card p-12 rounded-xl">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-10 border-l-4 border-slate-300 pl-5">
          06 Strategic Defense (Interview)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-6">
             <div className="text-xs font-black uppercase tracking-widest text-slate-400">Potential Challenge</div>
             <p className="text-xl font-bold text-slate-800 leading-relaxed italic border-l-4 border-red-200 pl-6">
               {report.job_optimization.interview_tactics.be_challenged_on}
             </p>
          </div>
          <div className="space-y-6">
             <div className="text-xs font-black uppercase tracking-widest text-slate-400 text-slate-500">Defense Response</div>
             <p className="text-lg font-medium text-slate-700 bg-white p-8 border border-slate-200 rounded-md leading-relaxed shadow-sm">
               {report.job_optimization.interview_tactics.counter_response}
             </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-24">
        <button 
          onClick={onReset} 
          className="px-16 py-5 border-2 border-slate-300 text-sm font-bold uppercase tracking-[0.5em] text-slate-400 hover:text-slate-800 hover:border-slate-800 transition rounded-full"
        >
          Initiate New Audit Cycle
        </button>
      </div>
    </div>
  );
};

export default App;
