import React, { useState } from 'react';
import { Screen } from '../App';
import { globalInterestData, InterestItem, globalJournalEntries, JournalEntry } from './Explore';

interface EditorProps {
  navigate: (screen: Screen, params?: any) => void;
  params?: {
      interest?: InterestItem;
      category?: string;
  };
}

const Editor: React.FC<EditorProps> = ({ navigate, params }) => {
  const [duration, setDuration] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  // Logic for selection mode (if navigating from Home)
  const isFromHome = !params?.interest;
  const [selectedCategory, setSelectedCategory] = useState<string>(params?.category || 'handicraft');
  const [selectedInterest, setSelectedInterest] = useState<InterestItem | null>(params?.interest || null);

  const categoryIcons: Record<string, string> = {
    handicraft: 'content_cut',
    gaming: 'sports_esports',
    sports: 'fitness_center',
    toys: 'smart_toy',
    photography: 'photo_camera',
    music: 'music_note',
  };

  const getCategoryName = (id: string) => {
      const map: Record<string, string> = {
          handicraft: '手作',
          gaming: '电竞',
          sports: '运动',
          toys: '潮玩',
          photography: '摄影',
          music: '音乐'
      };
      return map[id] || id;
  };

  const handleToggleImage = () => {
    // Simulate image selection by toggling a placeholder image
    if (selectedImage) {
        setSelectedImage(null);
    } else {
        setSelectedImage('https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop');
    }
  };

  const handlePublish = () => {
    if (selectedInterest && content.trim()) {
        const interestName = selectedInterest.name;
        
        // Initialize array if it doesn't exist
        if (!globalJournalEntries[interestName]) {
            globalJournalEntries[interestName] = [];
        }

        const newEntry: JournalEntry = {
            date: `今日 ${new Date().toLocaleTimeString('zh-CN', { hour12: false, hour: '2-digit', minute: '2-digit' })}`,
            content: content,
            // Randomly select decorative elements
            emoji: ['🌟', '✨', '📝', '💡', '🔥', '🎉'][Math.floor(Math.random() * 6)],
            bgClass: ['bg-note-yellow/90', 'bg-note-pink/90', 'bg-note-green/90', 'bg-island-sky/90'][Math.floor(Math.random() * 4)],
            rotate: Math.random() > 0.5 ? 'rotate-1' : '-rotate-1',
            image: selectedImage || undefined // Pass image if selected
        };

        // Add to the beginning of the list
        globalJournalEntries[interestName].unshift(newEntry);

        navigate(Screen.JOURNAL, { interest: selectedInterest, category: selectedCategory });
    } else if (selectedInterest) {
         // If no content but interest selected, just navigate
         navigate(Screen.JOURNAL, { interest: selectedInterest, category: selectedCategory });
    } else {
        navigate(Screen.HOME);
    }
  };

  // Only show explored interests for selection
  const availableInterests = globalInterestData[selectedCategory]?.filter(i => i.explored) || [];

  return (
    <div className="flex flex-col items-center justify-start min-h-screen p-6 relative bg-gradient-to-b from-island-sky to-island-mint overflow-x-hidden pb-32">
        {/* Navbar */}
        <nav className="fixed top-0 left-0 right-0 p-6 flex justify-between items-center z-50 w-full max-w-[480px] mx-auto bg-gradient-to-b from-island-sky/90 to-transparent backdrop-blur-[2px]">
            <button onClick={() => navigate(Screen.HOME)} className="w-10 h-10 rounded-full bg-white/60 shadow-clay-card flex items-center justify-center text-slate-600 active:scale-90 transition-transform">
                <span className="material-icons-round text-xl">close</span>
            </button>
            <h2 className="text-slate-800 font-black text-base">随手记</h2>
            <div className="w-10"></div>
        </nav>

        <div className="w-full max-w-md mt-20 flex flex-col gap-6 relative z-10">
            
            {/* Interest Selection Section */}
            {isFromHome ? (
                 <div className="flex flex-col gap-3">
                    <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">选择发布位置</h3>
                    
                    {/* Category Selector */}
                    <div className="flex gap-3 overflow-x-auto no-scrollbar py-2 px-1 snap-x">
                        {Object.keys(categoryIcons).map(cat => (
                            <button 
                                key={cat}
                                onClick={() => { setSelectedCategory(cat); setSelectedInterest(null); }}
                                className={`flex-shrink-0 snap-start px-3 py-2 rounded-xl flex items-center gap-2 transition-all border ${selectedCategory === cat ? 'bg-white shadow-clay-card border-white/50 scale-100' : 'bg-white/30 border-transparent opacity-60 hover:opacity-100'}`}
                            >
                                <span className={`material-symbols-outlined text-lg ${selectedCategory === cat ? 'text-primary-green' : 'text-slate-500'}`}>{categoryIcons[cat]}</span>
                                <span className={`text-xs font-bold ${selectedCategory === cat ? 'text-slate-800' : 'text-slate-500'}`}>{getCategoryName(cat)}</span>
                            </button>
                        ))}
                    </div>

                    {/* Interest Selector */}
                    <div className="flex flex-wrap gap-2 px-1">
                        {availableInterests.length > 0 ? (
                            availableInterests.map((item, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedInterest(item)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${selectedInterest?.name === item.name ? 'bg-primary-green text-white border-primary-green shadow-lg shadow-primary-green/30' : 'bg-white/40 text-slate-600 border-white/40 hover:bg-white/60'}`}
                                >
                                    {item.name}
                                </button>
                            ))
                        ) : (
                             <div className="w-full py-4 text-center text-xs text-slate-400 font-bold bg-white/20 rounded-xl border border-dashed border-slate-300/50">
                                 该岛屿暂无已探索的兴趣
                             </div>
                        )}
                    </div>
                 </div>
            ) : (
                /* Static Interest Display if navigating from Journal */
                <div className="flex items-center gap-3 bg-white/40 p-3 rounded-2xl border border-white/40 backdrop-blur-sm">
                     <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-clay-icon text-primary-green">
                         <span className="material-symbols-outlined text-xl">{categoryIcons[selectedCategory]}</span>
                     </div>
                     <div className="flex flex-col">
                         <span className="text-[9px] font-bold text-slate-400">发布到</span>
                         <span className="text-sm font-black text-slate-800">{selectedInterest?.name}</span>
                     </div>
                     <div className="ml-auto px-3 py-1 bg-white/50 rounded-full text-[10px] font-bold text-slate-500 border border-white/50">
                        {getCategoryName(selectedCategory)}
                     </div>
                </div>
            )}

            {/* Time Input Section */}
            <div className="flex flex-col gap-2">
                 <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">投入时长</h3>
                 <div className="flex items-center gap-3 bg-white/60 p-1.5 pr-4 rounded-2xl border border-white/60 shadow-sm backdrop-blur-md">
                     <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-500 flex items-center justify-center shadow-inner">
                         <span className="material-symbols-outlined">schedule</span>
                     </div>
                     <input 
                        type="number" 
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        placeholder="0.0" 
                        className="flex-1 bg-transparent border-none text-xl font-black text-slate-700 placeholder:text-slate-300 focus:ring-0 p-0 text-center"
                     />
                     <span className="text-xs font-bold text-slate-400">小时</span>
                 </div>
            </div>

            {/* Main Note */}
            <div className="w-full sticky-note-main rounded-[2rem] p-6 flex flex-col gap-4 relative rotate-1 z-10 transition-transform hover:rotate-0 duration-300">
                {/* Note Header */}
                <div className="flex justify-between items-center pt-2">
                    <div className="flex items-center gap-2">
                        <button 
                            onClick={handleToggleImage}
                            className={`w-12 h-12 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center active:scale-95 transition-transform overflow-hidden ${selectedImage ? 'border-primary-green bg-primary-green/10 text-primary-green' : 'border-slate-400/30 bg-white/30 hover:bg-white/50 text-slate-400'}`}
                        >
                            {selectedImage ? (
                                <img src={selectedImage} alt="selected" className="w-full h-full object-cover" />
                            ) : (
                                <span className="material-symbols-outlined text-xl">add_a_photo</span>
                            )}
                        </button>
                        <div className="text-[10px] font-bold text-slate-400 leading-tight">
                            {selectedImage ? '点击移除' : '添加照片'}<br/>记录变化
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">DATE</div>
                        <div className="text-sm font-black text-slate-600 italic">2024 . 02 . 24</div>
                    </div>
                </div>
                
                {/* Note Body */}
                <div className="flex-1 min-h-[180px]">
                    <textarea 
                        className="w-full h-full bg-transparent border-none focus:ring-0 p-0 text-slate-700 font-medium leading-relaxed placeholder:text-slate-400/60 resize-none text-base" 
                        placeholder="记录此刻的灵感或进度..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    ></textarea>
                </div>
                
                {/* Tape effect at top */}
                <div className="absolute top-0 left-8 right-8 h-8 bg-white/30 border-x border-white/10 -translate-y-4 rotate-1 backdrop-blur-sm shadow-sm pointer-events-none"></div>
            </div>
            
            <p className="text-[10px] font-bold text-slate-400/50 uppercase tracking-[0.2em] text-center">Focus Mode • Interest Journal</p>
        </div>

        {/* Action Button */}
        <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-island-mint via-island-mint/95 to-transparent z-50 w-full max-w-[480px] mx-auto">
            <button 
                onClick={handlePublish}
                disabled={!selectedInterest}
                className={`w-full h-16 rounded-3xl text-slate-800 font-black text-lg flex items-center justify-center gap-3 transition-all ${selectedInterest ? 'bg-accent shadow-clay-btn-yellow active:translate-y-1 active:shadow-none cursor-pointer' : 'bg-slate-200 text-slate-400 shadow-none cursor-not-allowed'}`}
            >
                <span className="material-symbols-outlined font-black">check_circle</span>
                {isFromHome ? '发布到手帐' : '保存记录'}
            </button>
        </div>
    </div>
  );
};

export default Editor;