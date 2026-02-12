import React, { useMemo, useRef } from 'react';
import { Screen, UserProfile } from '../App';
import { globalInterestData } from './Explore';
import { ISLAND_CONFIGS } from './Home';
import html2canvas from 'html2canvas';

interface ShareProps {
  navigate: (screen: Screen, params?: any) => void;
  user?: UserProfile;
}

const Share: React.FC<ShareProps> = ({ navigate, user }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const userName = user?.name || 'Alex M.';
  const userAvatar = user?.avatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcvhuorlnazmhfFxRF9bpiOvVw1GoSUDyZLP78KKeE9uvP9_ArhrvGfFYuCVelzbL9TZDmnKzM86EGCfM-PzrEC4ELoizg8wVG0knpCKs_oUyU3-VHuDUHtPQxopyYFv8An4lFk91SFBRhs7UlV2B0juMpX8X6FDlB2gTSigIorNc84fMoKkMLk0bZ6cc6fNlIzM_8bFJf9TUPvqnFKGjOy0FGNUbGQnnf6t42Ghhlc0demn0XOPU1jDV_zYFCPgijz_WDzGZ-2cRJ';

  const totalIslandsExplored = Object.values(globalInterestData).filter(
      (list) => list.some((item) => item.explored)
  ).length;

  const totalInterestsExplored = Object.values(globalInterestData).reduce(
      (sum, list) => sum + list.filter((item) => item.explored).length, 0
  );

  // Calculate User Title based on Highest Level Interest
  const userTitle = useMemo(() => {
      let maxLevel = 0;
      let dominantCategory = 'handicraft';

      Object.entries(globalInterestData).forEach(([category, items]) => {
          items.forEach(item => {
              if (item.explored && item.level) {
                  // Extract number from strings like "Lv.3" or "大师 Lv.8"
                  const levelNum = parseInt(item.level.match(/Lv\.(\d+)/)?.[1] || '0');
                  if (levelNum > maxLevel) {
                      maxLevel = levelNum;
                      dominantCategory = category;
                  }
              }
          });
      });

      const titleMap: Record<string, string> = {
          handicraft: '最强手艺人',
          gaming: '头号玩家',
          sports: '活力运动家',
          toys: '潮玩收藏家',
          photography: '首席摄影师',
          music: '音乐制作人'
      };

      // Default to 初级探索者 if no levels found
      return maxLevel > 0 ? titleMap[dominantCategory] : '初级探索者';
  }, []);

  // Calculate the longest joined interest
  const { maxDays, longestInterestName } = useMemo(() => {
    let max = 0;
    let name = '无';
    
    Object.values(globalInterestData).flat().forEach(item => {
        if (item.explored && item.joinDate) {
            const start = new Date(item.joinDate);
            const today = new Date();
            const diffTime = Math.abs(today.getTime() - start.getTime());
            const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
            
            if (days > max) {
                max = days;
                name = item.name;
            }
        }
    });

    // Fallback if no dates set, or no explored items (e.g. for demo)
    if (max === 0 && totalInterestsExplored > 0) {
        max = 128;
        name = '拼豆';
    }

    return { maxDays: max, longestInterestName: name };
  }, [totalInterestsExplored]);

  // Generate Badges based on achievements
  const achievementBadges = useMemo(() => {
      const badges = [];

      // Badge 1: Intensity / Count
      if (totalInterestsExplored >= 10) {
          badges.push({ name: '博物学家', icon: 'history_edu', bg: 'bg-purple-100', color: 'text-purple-600' });
      } else if (totalInterestsExplored >= 5) {
          badges.push({ name: '多面手', icon: 'category', bg: 'bg-indigo-100', color: 'text-indigo-600' });
      } else {
          badges.push({ name: '新星闪耀', icon: 'shutter_speed', bg: 'bg-blue-100', color: 'text-blue-600' });
      }

      // Badge 2: Consistency / Time
      if (maxDays >= 100) {
          badges.push({ name: '时光行者', icon: 'schedule', bg: 'bg-amber-100', color: 'text-amber-600' });
      } else if (maxDays >= 30) {
          badges.push({ name: '坚持不懈', icon: 'hourglass_top', bg: 'bg-orange-100', color: 'text-orange-600' });
      } else {
          badges.push({ name: '初露锋芒', icon: 'bolt', bg: 'bg-yellow-100', color: 'text-yellow-600' });
      }

      // Badge 3: Variety / Islands
      if (totalIslandsExplored >= 4) {
          badges.push({ name: '环游世界', icon: 'public', bg: 'bg-teal-100', color: 'text-teal-600' });
      } else if (totalIslandsExplored >= 2) {
           badges.push({ name: '列岛探险', icon: 'map', bg: 'bg-emerald-100', color: 'text-emerald-600' });
      }

      return badges.slice(0, 3);
  }, [totalInterestsExplored, maxDays, totalIslandsExplored]);

  // Filter active islands
  const activeIslands = useMemo(() => {
    return ISLAND_CONFIGS.filter(config => 
       globalInterestData[config.id]?.some(item => item.explored)
    );
  }, []);

  // Simplified Scale helper for Share Card
  const getIslandScale = (category: string) => {
      const count = globalInterestData[category]?.filter(i => i.explored).length || 0;
      // Slightly larger scale for better visibility in grid
      const scale = (0.55 + Math.min(count, 8) * 0.05) * 0.8; 
      return scale;
  };

  const renderBubbles = (category: string, textColorClass: string) => {
    const items = globalInterestData[category]?.filter(i => i.explored) || [];
    
    // Bubble positions (Static, no animation classes)
    const positions = [
      { style: { top: '-20px', left: '50px' } },
      { style: { top: '10px', left: '95px' } },
      { style: { top: '10px', left: '5px' } },
      { style: { top: '50px', left: '-15px' } },
      { style: { top: '50px', left: '110px' } },
      { style: { top: '40px', left: '45px' } },
      { style: { top: '80px', left: '-5px' } },
      { style: { top: '80px', left: '100px' } },
      { style: { top: '100px', left: '50px' } },
    ];

    return items.map((item, index) => {
      const pos = positions[index % positions.length];
      return (
         <div 
            key={item.name} 
            style={pos.style}
            className={`absolute px-2.5 py-1 min-w-[3rem] flex items-center justify-center bg-white/95 backdrop-blur-sm rounded-xl shadow-clay-bubble border border-white/80 z-40`}
         >
            <span className={`text-[13px] font-black ${textColorClass} text-center leading-none whitespace-nowrap`}>{item.name}</span>
         </div>
      );
    });
  };

  // Grid Position Logic for compact layout
  const getPositionStyle = (index: number, total: number) => {
      // If single item, center it
      if (total === 1) {
          return { top: '10px', left: '50%', transform: 'translateX(-50%)' };
      }

      const row = Math.floor(index / 2);
      const isLeft = index % 2 === 0;

      // Tightened Vertical spacing
      const topBase = 0; // px
      const rowHeight = 100; // px - reduced from 110
      const top = topBase + (row * rowHeight);

      // Special case: Last item in odd total centered
      if (total % 2 !== 0 && index === total - 1) {
         return {
             top: `${top}px`,
             left: '50%',
             transform: 'translateX(-50%)'
         };
      }

      return {
          top: `${top}px`,
          left: isLeft ? '12%' : 'auto',
          right: !isLeft ? '12%' : 'auto',
      };
  };

  // Calculate container height based on rows - Tighter calculation
  const containerHeight = activeIslands.length > 0 
    ? Math.max(160, Math.ceil(activeIslands.length / 2) * 110 + 20) 
    : 160;

  const handleSaveImage = async () => {
    if (cardRef.current) {
        try {
            const canvas = await html2canvas(cardRef.current, {
                useCORS: true,
                scale: 2, 
                backgroundColor: null,
                logging: false,
            });
            const link = document.createElement('a');
            link.download = `craft-island-share-${Date.now()}.png`;
            link.href = canvas.toDataURL('image/png');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (e) {
            console.error('Save failed', e);
            alert("保存图片失败，请稍后重试");
        }
    }
  };

  return (
    <div className="bg-background-share flex flex-col items-center justify-center p-4 font-sans min-h-screen overflow-x-hidden relative pb-20">
        <div className="absolute top-6 right-6 z-50">
            <button onClick={() => navigate(Screen.HOME)} className="w-10 h-10 rounded-full bg-gray-100/80 backdrop-blur-md flex items-center justify-center text-gray-600 border border-white shadow-sm">
                <span className="material-symbols-outlined">close</span>
            </button>
        </div>

        <div className="flex flex-col items-center gap-6 w-full max-w-md">
            {/* The Share Card */}
            <div ref={cardRef} className="bg-gradient-to-br from-[#e0f7fa] via-[#f0fdfa] to-[#e8f5e9] w-full max-w-[340px] shadow-[0_30px_60px_rgba(0,0,0,0.1)] relative overflow-hidden flex flex-col items-center rounded-[2.5rem] border-[10px] border-white pb-6">
                
                {/* Background Glows */}
                <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                    <div className="absolute -top-20 -left-20 w-80 h-80 bg-teal-100/50 rounded-full blur-[60px]"></div>
                    <div className="absolute bottom-0 -right-20 w-80 h-80 bg-blue-100/40 rounded-full blur-[60px]"></div>
                </div>

                {/* Card Header */}
                <div className="z-30 w-full px-6 pt-8 flex flex-col items-center gap-4">
                    <div className="flex justify-between items-center w-full">
                         <div className="flex items-center gap-2 overflow-hidden mr-1">
                                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-md flex-shrink-0">
                                    <img 
                                        alt="Profile" 
                                        className="w-full h-full object-cover" 
                                        src={userAvatar}
                                    />
                                </div>
                                <div className="flex flex-col min-w-0">
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-sm font-black text-gray-800 whitespace-nowrap truncate max-w-[80px]">{userName}</span>
                                        {/* Artistic User Tag */}
                                        <div className="relative px-3 py-1 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 shadow-[2px_2px_6px_rgba(124,58,237,0.3)] border border-white/40 transform -skew-x-12 ml-1 flex items-center justify-center">
                                            <span className="font-black text-[11px] text-white italic tracking-wider transform skew-x-12 drop-shadow-md whitespace-nowrap">{userTitle}</span>
                                        </div>
                                    </div>
                                    <span className="text-[9px] text-gray-400 font-bold mt-0.5 whitespace-nowrap">我的兴趣群岛</span>
                                </div>
                            </div>
                         
                         {/* Badges - Icons Only */}
                         <div className="flex items-center gap-1.5 flex-shrink-0">
                            {achievementBadges.map((badge, idx) => (
                                <div key={idx} className={`w-8 h-8 rounded-full flex items-center justify-center ${badge.bg} shadow-sm border border-white`}>
                                    <span className={`material-symbols-outlined ${badge.color} text-base`} style={{ fontVariationSettings: "'FILL' 1" }}>{badge.icon}</span>
                                </div>
                            ))}
                         </div>
                    </div>

                    <div className="w-full bg-white/40 backdrop-blur-sm rounded-xl p-3 border border-white/50 shadow-sm flex items-center justify-between">
                         <div className="flex flex-col">
                             <span className="text-[10px] font-bold text-gray-500">已探索岛屿</span>
                             <span className="text-lg font-black text-teal-600 leading-none mt-0.5">{totalIslandsExplored}</span>
                         </div>
                         <div className="w-px h-6 bg-black/5"></div>
                         <div className="flex flex-col">
                             <span className="text-[10px] font-bold text-gray-500">兴趣体验</span>
                             <span className="text-lg font-black text-teal-600 leading-none mt-0.5">{totalInterestsExplored}</span>
                         </div>
                         <div className="w-px h-6 bg-black/5"></div>
                         <div className="flex flex-col items-end min-w-[80px]">
                             <span className="text-[10px] font-bold text-gray-500 flex items-center gap-1 justify-end">
                                 最久入坑
                                 <span className="bg-teal-50 text-teal-700 px-1 py-0.5 rounded border border-teal-100 leading-none text-[9px]">{longestInterestName}</span>
                             </span>
                             <span className="text-lg font-black text-gray-700 leading-none mt-0.5">{maxDays} <span className="text-[10px] font-bold text-gray-400">天</span></span>
                         </div>
                    </div>
                </div>

                {/* Dynamic Islands Visualization - STATIC for Share */}
                <div 
                    className="relative w-full flex-shrink-0 mt-2 overflow-visible"
                    style={{ height: `${containerHeight}px` }}
                >
                    <div className="absolute inset-0 w-full h-full">
                        {activeIslands.length === 0 && (
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center opacity-50">
                                <span className="material-symbols-outlined text-4xl mb-2 text-gray-400">landscape</span>
                                <p className="text-xs font-bold text-gray-400">暂无岛屿</p>
                             </div>
                        )}

                        {activeIslands.map((config, index) => {
                             const posStyle = getPositionStyle(index, activeIslands.length);
                             const scale = getIslandScale(config.id);
                             
                             return (
                                <div 
                                    key={config.id}
                                    className={`absolute w-[140px] h-[140px] flex flex-col items-center z-${30 - index}`} 
                                    style={{ 
                                        ...posStyle, 
                                        transform: posStyle.transform ? `${posStyle.transform} scale(${scale})` : `scale(${scale})`
                                    }}
                                >
                                    
                                    {/* Bubbles */}
                                    {renderBubbles(config.id, config.bubbleColor)}

                                    {/* Island Shape */}
                                    <div className="relative w-full h-full">
                                        <div className={`absolute bottom-5 left-1/2 -translate-x-1/2 rotate-x-[50deg] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] shadow-[inset_8px_8px_15px_rgba(255,255,255,0.5),inset_-4px_-4px_10px_rgba(0,0,0,0.1),0_10px_20px_rgba(0,0,0,0.1)] bg-gradient-to-br ${config.gradient} border-b-4 ${config.borderBase} ${config.baseSize}`}></div>
                                        
                                        {/* Unique Shapes */}
                                        {config.shapes}

                                        {/* Label */}
                                        <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white/95 px-3 py-1 rounded-full shadow-md border border-white/50 z-50 whitespace-nowrap`}>
                                            <span className="text-[13px] font-black text-gray-800 flex items-center gap-1">
                                                {config.isSymbol ? (
                                                    <span className="material-symbols-outlined text-[13px] text-gray-600" style={{ fontVariationSettings: "'FILL' 1" }}>{config.icon}</span>
                                                ) : (
                                                    <span className="material-icons text-[13px] text-gray-600">{config.icon}</span>
                                                )}
                                                {config.label}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                             );
                        })}
                    </div>
                </div>

                {/* Poetic Text */}
                <div className="px-6 py-2 text-center -mt-2 mb-2 relative z-20">
                    <p className="text-[11px] text-gray-400 font-bold leading-relaxed tracking-wide font-sans opacity-80">
                        “好奇心让你路过万物，<br/>而唯有热爱，让你在万物之中种下了森林”
                    </p>
                </div>

                {/* QR Code Footer */}
                <div className="z-30 w-full px-5 pt-0 pb-3 flex items-center gap-3 bg-white/30 backdrop-blur-md mx-6 rounded-2xl border border-white/40 mt-auto">
                     <div className="w-14 h-14 bg-white p-1 rounded-xl shadow-clay-card-sm flex items-center justify-center border border-white/60 shrink-0 transform -translate-y-2">
                          <img 
                            alt="QR Code" 
                            className="w-full h-full object-contain rounded-lg opacity-90 mix-blend-multiply" 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxK1drD9QPX28JpZQBCv1iRY6s40UZl170GMfN_HLM05aVLbXDp9WUGoW0Ro5qcuS90qHLwansyamGsda8c9xb8e2eoW8sZ4pJqZK4riLvJYOU3g9Yrrxg6TrEJBC_w-YFEAO8MRycFw5jEz_evB-xnpvtdIdlfjyrK4YzCgCvT7JASCi64jUkXrnkGVOdXRXqS9jVwGzFRvQHRBbRJK-zS8v05gF3QameBQjUtPyFmYA7hsI1SvZa-9ejeeBM7uRWk8h6z6KNvJcw"
                            crossOrigin="anonymous"
                          />
                     </div>
                     <div className="flex flex-col justify-center -mt-1 flex-1">
                         <span className="text-[12px] font-black text-gray-800 whitespace-nowrap">长按扫码加入</span>
                         <span className="text-[9px] font-bold text-gray-500 mt-0.5 leading-tight whitespace-nowrap">探索属于你的兴趣群岛</span>
                     </div>
                     <div className="ml-auto flex items-center justify-center w-7 h-7 rounded-full bg-white/50 border border-white/60 -mt-1">
                         <span className="material-symbols-outlined text-gray-400 text-base">arrow_forward</span>
                     </div>
                </div>
            </div>

            {/* Sharing Options */}
            <div className="flex items-center justify-between w-full px-6 max-w-[340px]">
                 <div className="flex flex-col items-center gap-2" onClick={handleSaveImage}>
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-clay-icon border border-white text-teal-600 active:scale-90 transition-transform cursor-pointer">
                        <span className="material-symbols-outlined text-2xl">download</span>
                    </div>
                    <span className="text-[10px] text-gray-500 font-bold">保存</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-clay-icon border border-white text-[#07C160] active:scale-90 transition-transform cursor-pointer">
                        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                            <path d="M12.002 2c-5.522 0-10 4.029-10 9s4.478 9 10 9c.59 0 1.163-.046 1.714-.135 1.782 1.252 3.844 1.832 3.844 1.832-.472-1.077-.384-2.155-.384-2.155C19.782 17.848 22.002 15.155 22.002 11c0-4.971-4.478-9-10-9z"></path>
                        </svg>
                    </div>
                    <span className="text-[10px] text-gray-500 font-bold">微信</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-clay-icon border border-white text-[#07C160] active:scale-90 transition-transform cursor-pointer">
                        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                    </div>
                    <span className="text-[10px] text-gray-500 font-bold">朋友圈</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-clay-icon border border-white text-[#FF2442] active:scale-90 transition-transform cursor-pointer">
                        <span className="font-black text-base italic tracking-tighter">RED</span>
                    </div>
                    <span className="text-[10px] text-gray-500 font-bold">小红书</span>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Share;