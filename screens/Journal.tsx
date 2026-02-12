import React, { useState, useMemo } from 'react';
import { Screen } from '../App';
import { globalJournalEntries, JournalEntry } from './Explore';

interface JournalProps {
  navigate: (screen: Screen, params?: any) => void;
  params?: {
      interest?: {
          name: string;
          level?: string;
          status?: string;
          explored?: boolean;
          special?: boolean;
          joinDate?: string;
      };
      category?: string;
  };
}

const Journal: React.FC<JournalProps> = ({ navigate, params }) => {
  const interestName = params?.interest?.name || '拼豆';
  const category = params?.category || 'handicraft';
  
  // State for "Date Joined" (入坑日期)
  // Prefer date from params (global data), fallback to default
  const [joinDate, setJoinDate] = useState(params?.interest?.joinDate || '2023-10-15');

  // Dynamically calculate days since join date
  const daysJoined = useMemo(() => {
      const start = new Date(joinDate);
      const today = new Date();
      // Calculate difference in time
      const diffTime = Math.abs(today.getTime() - start.getTime());
      // Calculate difference in days (round down)
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
  }, [joinDate]);
  
  // Parse level string (e.g. "Lv.3" or "大师 Lv.8") to just get the number if possible
  const levelStr = params?.interest?.level || 'Lv.1';
  const levelNum = parseInt(levelStr.match(/Lv\.(\d+)/)?.[1] || '1');
  const levelTitle = levelStr.includes('大师') ? '大师' : '';

  // Get dynamic entries for this interest
  const entries = globalJournalEntries[interestName] || [];

  // Data Configuration for different categories (Static Metadata)
  const categoryConfig: Record<string, {
    icon: string;
    unit: string; // for stats
    statLabel: string; // for stats
    milestones: { title: string; desc: string; icon: string; bgClass?: string; progressClass?: string }[];
  }> = {
    handicraft: {
        icon: 'insights',
        unit: '小时',
        statLabel: '总投入',
        milestones: [
            { title: '入坑首作', desc: '记录量 > 1', icon: '🌱', bgClass: 'bg-gradient-to-br from-white to-green-50' },
            { title: '专业之魂', desc: '入坑 > 100天', icon: '👑', bgClass: 'bg-gradient-to-br from-white to-green-50' },
            { title: '巨作挑战', desc: '进度 60%', icon: '🐉', progressClass: 'bg-accent' },
            { title: '高产达人', desc: '进度 12/20', icon: '🔥', progressClass: 'bg-primary-pink' },
        ],
    },
    sports: {
        icon: 'fitness_center',
        unit: '千卡',
        statLabel: '总消耗',
        milestones: [
            { title: '热身起跑', desc: '首次打卡', icon: '👟', bgClass: 'bg-gradient-to-br from-white to-orange-50' },
            { title: '坚持不懈', desc: '连续 30 天', icon: '🔥', bgClass: 'bg-gradient-to-br from-white to-orange-50' },
            { title: '突破极限', desc: 'PB 更新', icon: '⚡', progressClass: 'bg-orange-400' },
            { title: '运动领袖', desc: '勋章 5/10', icon: '🏆', progressClass: 'bg-red-400' },
        ],
    },
    gaming: {
        icon: 'sports_esports',
        unit: '小时',
        statLabel: '游戏时长',
        milestones: [
            { title: '新手上路', desc: '首次通关', icon: '🎮', bgClass: 'bg-gradient-to-br from-white to-pink-50' },
            { title: '白金奖杯', desc: '成就 100%', icon: '💎', bgClass: 'bg-gradient-to-br from-white to-pink-50' },
            { title: '传说段位', desc: '排位前 10%', icon: '⚔️', progressClass: 'bg-purple-400' },
            { title: '全收集', desc: '图鉴 85%', icon: '📦', progressClass: 'bg-pink-400' },
        ],
    },
    photography: {
        icon: 'photo_camera',
        unit: '张',
        statLabel: '快门数',
        milestones: [
            { title: '第一张', desc: '记录开始', icon: '📸', bgClass: 'bg-gradient-to-br from-white to-blue-50' },
            { title: '黄金时刻', desc: '日出日落 x10', icon: '🌅', bgClass: 'bg-gradient-to-br from-white to-blue-50' },
            { title: '光影捕手', desc: '佳作 20+', icon: '✨', progressClass: 'bg-blue-400' },
            { title: '参展获奖', desc: '入选 1/5', icon: '🏅', progressClass: 'bg-indigo-400' },
        ],
    },
    toys: {
        icon: 'smart_toy',
        unit: '个',
        statLabel: '收藏量',
        milestones: [
            { title: '入坑指南', desc: '首个盲盒', icon: '🎁', bgClass: 'bg-gradient-to-br from-white to-yellow-50' },
            { title: '欧皇附体', desc: '抽中隐藏', icon: '✨', bgClass: 'bg-gradient-to-br from-white to-yellow-50' },
            { title: '端盒端箱', desc: '整套 3/10', icon: '📦', progressClass: 'bg-yellow-400' },
            { title: '绝版收藏', desc: '稀有度 S', icon: '💎', progressClass: 'bg-amber-500' },
        ],
    },
    music: {
        icon: 'music_note',
        unit: '首',
        statLabel: '练习曲目',
        milestones: [
            { title: '音符初识', desc: '完整一曲', icon: '🎵', bgClass: 'bg-gradient-to-br from-white to-purple-50' },
            { title: '指尖起舞', desc: '熟练度 100', icon: '🎹', bgClass: 'bg-gradient-to-br from-white to-purple-50' },
            { title: '绝对音感', desc: '听音 8/10', icon: '👂', progressClass: 'bg-purple-400' },
            { title: '舞台之星', desc: '演出 1/3', icon: '🌟', progressClass: 'bg-fuchsia-400' },
        ],
    }
  };

  const currentConfig = categoryConfig[category] || categoryConfig.handicraft;
  const milestones = currentConfig.milestones;

  return (
    <div className="bg-gradient-to-b from-island-sky via-island-mint to-island-mint min-h-screen text-slate-700 font-display relative overflow-x-hidden pb-40">
        <style>{`
             body::before {
                content: "";
                position: fixed;
                inset: 0;
                background-image: radial-gradient(rgba(255, 255, 255, 0.6) 1.5px, transparent 1.5px);
                background-size: 24px 24px;
                pointer-events: none;
                z-index: 0;
            }
        `}</style>
        
        {/* Nav */}
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex items-center bg-transparent pointer-events-none w-full max-w-[480px] mx-auto">
            <button onClick={() => navigate(Screen.EXPLORE, { tab: category })} className="pointer-events-auto w-11 h-11 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 shadow-[inset_-2px_-2px_5px_rgba(0,0,0,0.05),inset_2px_2px_5px_rgba(255,255,255,0.8),4px_4px_8px_rgba(163,177,198,0.3)] flex items-center justify-center text-slate-500 active:scale-90 transition-transform border border-white/60">
                <span className="material-symbols-outlined text-2xl font-black">arrow_back_ios_new</span>
            </button>
            <div className="pointer-events-auto flex-1 flex items-center justify-center">
                <h2 className="text-slate-800 font-black text-lg drop-shadow-sm tracking-wide">手作岛</h2>
            </div>
            <div className="w-11"></div> 
        </nav>

        <main className="relative z-10 pt-24">
            {/* Header Section */}
            <section className="px-6 mb-6">
                <div className="flex gap-4 items-center mb-4">
                    <div className="relative w-20 h-20 shrink-0">
                        <div className="absolute inset-0 bg-gradient-to-tr from-green-300 via-emerald-100 to-sky-200 rounded-full blur-xl opacity-60"></div>
                        <div className="relative w-full h-full bg-white shadow-[12px_12px_24px_rgba(163,177,198,0.3),-12px_-12px_24px_#ffffff,inset_2px_2px_5px_rgba(255,255,255,0.5)] border-[6px] border-white rounded-[1.2rem] flex items-center justify-center overflow-hidden">
                            <div className="w-10 h-10 radar-chart-icon shadow-lg flex items-center justify-center relative">
                                <div className="absolute inset-1 border border-white/30 rounded-full"></div>
                                <span className="material-symbols-outlined text-white text-base">{currentConfig.icon}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-3">
                             <h1 className="text-2xl font-black text-slate-800 tracking-tight leading-none">{interestName}</h1>
                             
                             {/* Date Joined Picker */}
                             <div className="relative group">
                                <div className="flex items-center gap-1.5 bg-white/60 px-2.5 py-1 rounded-full border border-white/60 shadow-sm backdrop-blur-sm cursor-pointer hover:bg-white/80 transition-colors">
                                    <span className="material-symbols-outlined text-[10px] text-slate-400">calendar_month</span>
                                    <span className="text-[10px] font-black text-slate-500 tracking-tight font-sans">
                                        入坑: {joinDate.replace(/-/g, '/')}
                                    </span>
                                </div>
                                <input
                                    type="date"
                                    value={joinDate}
                                    onChange={(e) => setJoinDate(e.target.value)}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                />
                             </div>
                        </div>

                        <div className="flex items-center gap-5">
                            <div>
                                <div className="text-[10px] text-slate-500 font-bold mb-0.5">入坑天数</div>
                                <div className="text-base font-black text-slate-800 italic leading-none">{daysJoined} <span className="text-[10px] font-bold text-slate-500 not-italic">天</span></div>
                            </div>
                            <div className="w-px h-6 bg-slate-300/50"></div>
                            <div>
                                <div className="text-[10px] text-slate-500 font-bold mb-0.5">{currentConfig.statLabel}</div>
                                <div className="text-base font-black text-slate-800 italic leading-none">{50 + Math.floor(Math.random() * 100)} <span className="text-[10px] font-bold text-slate-500 not-italic">{currentConfig.unit}</span></div>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Progress Card */}
                <div className="clay-card rounded-xl px-4 py-2 border-white/40 relative overflow-hidden bg-white/70 backdrop-blur-md border border-white/60">
                    <div className="flex justify-between items-center mb-1.5">
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black text-slate-500">进阶进度</span>
                            <span className="text-xs font-black text-slate-800 italic">{levelTitle} Lv. {levelNum}</span>
                        </div>
                        <span className="text-[10px] font-black text-slate-800">450 / 1000</span>
                    </div>
                    <div className="relative w-full h-1.5 bg-slate-200/50 rounded-full shadow-clay-inset flex items-center">
                        <div className="h-full rounded-full bg-accent relative overflow-hidden" style={{ width: '45%' }}>
                            <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Milestones */}
            <section className="mb-10 overflow-hidden">
                <div className="flex items-center justify-between mb-5 px-6">
                    <div className="flex items-center gap-3">
                        <h2 className="text-lg font-black text-slate-800">里程碑</h2>
                        <span className="text-[10px] font-black text-primary-pink bg-white/60 backdrop-blur-sm shadow-clay-card-sm px-2.5 py-1 rounded-full border border-white/50">已解锁 {milestones.filter(m => m.bgClass).length}/{milestones.length}</span>
                    </div>
                </div>
                <div className="flex overflow-x-auto gap-6 px-6 pb-4 no-scrollbar snap-x">
                    {milestones.map((milestone, idx) => (
                         <div key={idx} className="flex flex-col items-center shrink-0 snap-start w-20">
                            {milestone.bgClass ? (
                                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 ${milestone.bgClass} shadow-[10px_10px_20px_rgba(163,177,198,0.3),-10px_-10px_20px_#ffffff,0_0_15px_rgba(255,207,92,0.3)] border-2 border-white relative`}>
                                    <span className="text-2xl drop-shadow-sm filter drop-shadow-[4px_4px_6px_rgba(0,0,0,0.15)]">{milestone.icon}</span>
                                    <div className="absolute -bottom-1 -right-1 bg-teal-400 text-white rounded-full p-0.5 border border-white">
                                        <span className="material-icons-round text-[10px]">check</span>
                                    </div>
                                </div>
                            ) : (
                                <div className="w-16 h-16 rounded-full flex flex-col items-center justify-center mb-2 overflow-hidden relative bg-white/30 backdrop-blur-sm shadow-[4px_4px_8px_rgba(163,177,198,0.2),inset_2px_2px_4px_rgba(255,255,255,0.5)] border border-white/40 opacity-80">
                                    <span className="text-2xl grayscale opacity-50 filter drop-shadow-[4px_4px_6px_rgba(0,0,0,0.15)]">{milestone.icon}</span>
                                    <div className="absolute bottom-2 left-3 right-3 h-1 bg-black/10 rounded-full overflow-hidden">
                                        <div className="h-full bg-slate-200" style={{ width: '0%' }}></div>
                                    </div>
                                </div>
                            )}
                            <span className={`text-[11px] font-black text-center leading-tight ${milestone.bgClass ? 'text-slate-700' : 'text-slate-500'}`}>{milestone.title}</span>
                            <span className={`text-[8px] font-bold mt-0.5 ${milestone.bgClass ? 'text-slate-500' : 'text-slate-400'}`}>{milestone.desc}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Waterfall Journal */}
            <section className="px-4 pb-20">
                <div className="flex items-center gap-2 mb-6 px-2">
                    <h2 className="text-lg font-black text-slate-800">成长手帐</h2>
                    <span className="text-xs font-bold text-slate-500">随手记一条，等级进度+100</span>
                </div>
                
                {entries.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4 items-start">
                        {/* Column 1 */}
                        <div className="flex flex-col gap-5">
                            {entries.filter((_, i) => i % 2 === 0).map((entry, idx) => (
                                <div key={idx} className="w-full">
                                    <div className="text-[9px] font-bold text-slate-500 mb-1 pl-1">{entry.date}</div>
                                    <div className={`${entry.bgClass} p-3 rounded-sm shadow-sticky-note ${entry.rotate} relative backdrop-blur-sm transition-transform`}>
                                        <div className="absolute -top-3 -right-2 filter drop-shadow-[4px_4px_6px_rgba(0,0,0,0.15)] text-2xl z-20">{entry.emoji}</div>
                                        {entry.image && (
                                            <div className="relative mb-3">
                                                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3 bg-blue-200/50 rotate-2 backdrop-blur-[2px] border border-dashed border-black/10 z-10"></div>
                                                <div className="bg-white p-[4px_4px_16px_4px] shadow-[0_4px_10px_rgba(0,0,0,0.05)] w-full relative">
                                                    <div className="aspect-square bg-slate-50 rounded-sm overflow-hidden">
                                                        <img src={entry.image} alt="journal" className="w-full h-full object-cover" />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                        <p className="text-[11px] font-medium text-slate-700 leading-snug">{entry.content}</p>
                                        <div className="flex justify-end mt-2 opacity-30">
                                            <span className="material-symbols-outlined text-[10px]">auto_awesome</span>
                                        </div>
                                        {/* Sticky corner */}
                                        <div className="absolute bottom-0 right-0 w-[30px] h-[30px] bg-gradient-to-br from-transparent via-[rgba(0,0,0,0.02)] to-[rgba(0,0,0,0.05)] rounded-br-[4px]"></div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Column 2 */}
                        <div className="flex flex-col gap-5 mt-6">
                            {entries.filter((_, i) => i % 2 !== 0).map((entry, idx) => (
                                <div key={idx} className="w-full">
                                    <div className="text-[9px] font-bold text-slate-500 mb-1 pl-1">{entry.date}</div>
                                    <div className={`${entry.bgClass} p-3 rounded-sm shadow-sticky-note ${entry.rotate} relative backdrop-blur-sm transition-transform`}>
                                        <div className="absolute -top-4 -left-1 filter drop-shadow-[4px_4px_6px_rgba(0,0,0,0.15)] text-2xl z-20">{entry.emoji}</div>
                                        {entry.image && (
                                            <div className="relative mb-3">
                                                <div className="absolute -top-1 right-4 w-6 h-2 bg-blue-300/30 rotate-6 backdrop-blur-[2px] border border-dashed border-black/10 z-10"></div>
                                                <div className="bg-white p-[4px_4px_16px_4px] shadow-[0_4px_10px_rgba(0,0,0,0.05)] w-full relative -rotate-1">
                                                    <div className="aspect-[3/2] bg-slate-50 rounded-sm overflow-hidden flex items-center justify-center bg-slate-100">
                                                        <img src={entry.image} alt="journal" className="w-full h-full object-cover" />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                        <p className="text-[11px] font-medium text-slate-700 leading-snug">{entry.content}</p>
                                        <div className="absolute bottom-0 right-0 w-[30px] h-[30px] bg-gradient-to-br from-transparent via-[rgba(0,0,0,0.02)] to-[rgba(0,0,0,0.05)] rounded-br-[4px]"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 opacity-50">
                        <span className="material-symbols-outlined text-6xl text-slate-300 mb-2">menu_book</span>
                        <p className="text-sm font-bold text-slate-400">暂无手帐记录</p>
                        <p className="text-xs text-slate-300">点击下方按钮开始记录吧</p>
                    </div>
                )}
            </section>
        </main>

        <div className="fixed bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-island-sky via-island-sky/95 to-transparent z-50 pb-12 w-full max-w-[480px] mx-auto pointer-events-none">
            <div className="w-full max-w-lg mx-auto pointer-events-auto">
                <button 
                    onClick={() => navigate(Screen.EDITOR, { interest: params?.interest, category: params?.category })} 
                    className="w-full h-14 bg-accent rounded-2xl shadow-clay-btn-yellow text-slate-800 font-black text-lg flex items-center justify-center border-2 border-white/50 active:scale-95 transition-transform"
                >
                    <span className="material-symbols-outlined mr-2 text-2xl">edit_note</span>
                    随手记
                </button>
            </div>
        </div>
    </div>
  );
};

export default Journal;