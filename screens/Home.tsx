import React, { useMemo, useState, useEffect } from 'react';
import { Screen, UserProfile } from '../App';
import { globalInterestData } from './Explore';

interface HomeProps {
  navigate: (screen: Screen, params?: any) => void;
  user: UserProfile;
}

// Configuration for each island's visual appearance
export const ISLAND_CONFIGS = [
  {
    id: 'handicraft',
    floatAnim: 'animate-float-3',
    bubbleColor: 'text-teal-600',
    baseSize: 'w-[130px] h-[130px]',
    gradient: 'from-teal-100 to-teal-200',
    borderBase: 'border-teal-300/40',
    bgBlur: 'bg-teal-400',
    fireflies: true,
    shapes: (
        <>
            <div className="absolute w-0 h-0 border-l-[18px] border-r-[18px] border-l-transparent border-r-transparent left-[30%] bottom-[45px] border-b-[65px] border-b-teal-500 z-20 drop-shadow-md"></div>
            <div className="absolute w-0 h-0 border-l-[18px] border-r-[18px] border-l-transparent border-r-transparent left-[55%] bottom-[52px] border-b-[45px] border-b-teal-400 z-10 drop-shadow-md"></div>
            <div className="absolute w-0 h-0 border-l-[6px] border-r-[6px] border-l-transparent border-r-transparent border-b-[14px] border-b-green-400 z-20 left-[15%] bottom-[45px] after:absolute after:content-[''] after:w-0 after:h-0 after:border-l-[8px] after:border-r-[8px] after:border-l-transparent after:border-r-transparent after:border-b-[18px] after:border-b-green-500 after:-z-10 after:-left-[8px] after:top-[6px]"></div>
        </>
    ),
    label: '手作',
    icon: 'brush',
    labelGradient: 'from-teal-500 to-teal-600',
    isSymbol: false
  },
  {
    id: 'gaming',
    floatAnim: 'animate-float-1',
    bubbleColor: 'text-pink-500',
    baseSize: 'w-[110px] h-[110px]',
    gradient: 'from-pink-100 to-pink-200',
    borderBase: 'border-pink-300/40',
    bgBlur: 'bg-pink-400', // Placeholder for consistency, usually custom cloud
    cloud: true,
    shapes: (
        <>
            <div className="absolute w-0 h-0 border-l-[18px] border-r-[18px] border-l-transparent border-r-transparent left-[25%] bottom-[42px] border-b-[55px] border-b-pink-400 drop-shadow-md"></div>
            <div className="absolute w-0 h-0 border-l-[18px] border-r-[18px] border-l-transparent border-r-transparent left-[55%] bottom-[48px] border-b-[35px] border-b-pink-300 scale-90 drop-shadow-md"></div>
            <div className="absolute bg-gradient-to-b from-blue-200/90 to-white/40 z-10 rounded-md shadow-[0_0_10px_rgba(139,233,253,0.6)] left-[50%] bottom-[15px] h-[30px] w-[6px] rotate-12"></div>
        </>
    ),
    label: '游戏',
    icon: 'sports_esports',
    labelGradient: 'from-pink-500 to-pink-600',
    isSymbol: false
  },
  {
    id: 'sports',
    floatAnim: 'animate-float-2',
    bubbleColor: 'text-orange-500',
    baseSize: 'w-[100px] h-[100px]',
    gradient: 'from-orange-100 to-orange-200',
    borderBase: 'border-orange-300/40',
    bgBlur: 'bg-orange-400',
    shapes: (
        <>
            <div className="absolute w-0 h-0 border-l-[18px] border-r-[18px] border-l-transparent border-r-transparent left-[35%] bottom-[40px] border-b-[60px] border-b-orange-400 drop-shadow-md"></div>
            <div className="absolute w-0 h-0 border-l-[18px] border-r-[18px] border-l-transparent border-r-transparent left-[15%] bottom-[32px] border-b-[35px] border-b-orange-300 drop-shadow-md"></div>
        </>
    ),
    label: '运动',
    icon: 'hiking',
    labelGradient: 'from-orange-500 to-orange-600',
    isSymbol: false
  },
  {
    id: 'photography',
    floatAnim: 'animate-float-6',
    bubbleColor: 'text-blue-500',
    baseSize: 'w-[120px] h-[120px]',
    gradient: 'from-blue-100 to-blue-200',
    borderBase: 'border-blue-300/40',
    bgBlur: 'bg-blue-400',
    shapes: (
        <>
            <div className="absolute w-0 h-0 border-l-[18px] border-r-[18px] border-l-transparent border-r-transparent left-[30%] bottom-[48px] border-b-[65px] border-b-blue-400 drop-shadow-md"></div>
            <div className="absolute w-0 h-0 border-l-[18px] border-r-[18px] border-l-transparent border-r-transparent left-[60%] bottom-[38px] border-b-[45px] border-b-blue-300 drop-shadow-md"></div>
        </>
    ),
    label: '摄影',
    icon: 'photo_camera',
    labelGradient: 'from-blue-500 to-blue-600',
    isSymbol: false
  },
  {
    id: 'toys',
    floatAnim: 'animate-float-4',
    bubbleColor: 'text-yellow-600',
    baseSize: 'w-[110px] h-[110px]',
    gradient: 'from-yellow-100 to-yellow-200',
    borderBase: 'border-yellow-300/40',
    bgBlur: 'bg-yellow-400',
    shapes: (
        <>
            <div className="absolute w-0 h-0 border-l-[18px] border-r-[18px] border-l-transparent border-r-transparent left-[50%] bottom-[44px] border-b-[55px] border-b-yellow-400 drop-shadow-md"></div>
            <div className="absolute w-0 h-0 border-l-[18px] border-r-[18px] border-l-transparent border-r-transparent left-[20%] bottom-[32px] border-b-[38px] border-b-yellow-500/70 drop-shadow-md"></div>
        </>
    ),
    label: '潮玩',
    icon: 'smart_toy',
    labelGradient: 'from-yellow-400 to-yellow-500',
    isSymbol: true
  },
  {
    id: 'music',
    floatAnim: 'animate-float-5',
    bubbleColor: 'text-purple-500',
    baseSize: 'w-[125px] h-[125px]',
    gradient: 'from-purple-100 to-purple-200',
    borderBase: 'border-purple-300/40',
    bgBlur: 'bg-purple-400',
    shapes: (
        <>
            <div className="absolute w-0 h-0 border-l-[18px] border-r-[18px] border-l-transparent border-r-transparent left-[45%] bottom-[48px] border-b-[70px] border-b-purple-400 z-20 drop-shadow-md"></div>
            <div className="absolute w-0 h-0 border-l-[18px] border-r-[18px] border-l-transparent border-r-transparent left-[22%] bottom-[38px] border-b-[50px] border-b-purple-300/80 drop-shadow-md"></div>
        </>
    ),
    label: '音乐',
    icon: 'music_note',
    labelGradient: 'from-purple-500 to-purple-600',
    isSymbol: false
  }
];

const TUTORIAL_STEPS = [
    {
        title: "欢迎来到兴趣岛！",
        desc: "这里是你整理兴趣、记录热爱的地方。",
        target: "center",
        highlightStyle: { top: '50%', left: '50%', width: '0px', height: '0px' }, // Hidden
        boxStyle: { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }
    },
    {
        title: "个人中心",
        desc: "点击这里查看你的成就勋章，或者修改你的昵称和头像。展示你独特的个性！",
        target: "profile",
        highlightStyle: { top: '40px', left: '24px', width: '220px', height: '60px', borderRadius: '40px' },
        boxStyle: { top: '110px', left: '24px' }
    },
    {
        title: "分享名片",
        desc: "生成一张精美的兴趣名片，向朋友们展示你的岛屿建设成果！",
        target: "share",
        highlightStyle: { top: '40px', right: '24px', width: '40px', height: '40px', borderRadius: '50%' },
        boxStyle: { top: '110px', right: '24px' }
    },
    {
        title: "兴趣群岛",
        desc: "这些浮空岛代表你的兴趣领域。随着你的探索和记录，岛屿会升级，长出更多植物！",
        target: "islands",
        highlightStyle: { top: '50%', left: '50%', width: '300px', height: '400px', transform: 'translate(-50%, -50%)', borderRadius: '50%' },
        boxStyle: { bottom: '150px', left: '50%', transform: 'translateX(-50%)' }
    },
    {
        title: "整理兴趣",
        desc: "点击这里点亮你拥有的兴趣，构建你的专属岛屿版图。",
        target: "explore",
        highlightStyle: { bottom: '30px', left: '24px', width: 'calc(100% - 120px)', height: '70px', borderRadius: '20px' },
        boxStyle: { bottom: '120px', left: '24px' }
    },
    {
        title: "随手记",
        desc: "随时随地记录你的灵感、进度或成果。每一次记录都是岛屿成长的养分！",
        target: "editor",
        highlightStyle: { bottom: '30px', right: '24px', width: '80px', height: '80px', borderRadius: '50%' },
        boxStyle: { bottom: '120px', right: '24px' }
    }
];

const Home: React.FC<HomeProps> = ({ navigate, user }) => {
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0);

  // Check if tutorial has been seen
  useEffect(() => {
    const hasSeen = localStorage.getItem('craft_island_tutorial_completed_v1');
    if (!hasSeen) {
        // Small delay to let animations start first
        setTimeout(() => setShowTutorial(true), 800);
    }
  }, []);

  const handleNextStep = () => {
    if (tutorialStep < TUTORIAL_STEPS.length - 1) {
        setTutorialStep(prev => prev + 1);
    } else {
        handleFinishTutorial();
    }
  };

  const handleFinishTutorial = () => {
    localStorage.setItem('craft_island_tutorial_completed_v1', 'true');
    setShowTutorial(false);
  };
  
  // Calculate stats dynamically
  const totalIslandsExplored = Object.values(globalInterestData).filter(
      (list) => list.some((item) => item.explored)
  ).length;

  const totalInterestsExplored = Object.values(globalInterestData).reduce(
      (sum, list) => sum + list.filter((item) => item.explored).length, 0
  );

  // Helper to determine island scale based on explored count
  const getIslandScale = (category: string) => {
      const count = globalInterestData[category]?.filter(i => i.explored).length || 0;
      // Reduced base scale and growth factor to make islands smaller
      const scale = 0.4 + Math.min(count, 8) * 0.035;
      return scale;
  };

  // Helper to render interest bubbles for a given category
  const renderBubbles = (category: string, textColorClass: string) => {
    const items = globalInterestData[category]?.filter(i => i.explored) || [];
    
    // Defined positions to avoid overlap between bubbles
    const positions = [
      { style: { top: '-20px', left: '50px' }, anim: 'animate-bob-1' },   // Top Center
      { style: { top: '10px', left: '95px' }, anim: 'animate-bob-2' },    // Top Right
      { style: { top: '10px', left: '5px' }, anim: 'animate-bob-3' },     // Top Left
      { style: { top: '50px', left: '-15px' }, anim: 'animate-bob-4' },   // Mid Left (Outside)
      { style: { top: '50px', left: '110px' }, anim: 'animate-bob-2' },   // Mid Right (Outside)
      { style: { top: '40px', left: '45px' }, anim: 'animate-bob-1' },    // Center (Overlapping Island)
      { style: { top: '80px', left: '-5px' }, anim: 'animate-bob-3' },    // Low Left
      { style: { top: '80px', left: '100px' }, anim: 'animate-bob-4' },   // Low Right
      { style: { top: '100px', left: '50px' }, anim: 'animate-bob-2' },   // Bottom Center (Overlapping Island)
    ];

    return items.map((item, index) => {
      const pos = positions[index % positions.length];
      return (
         <div 
            key={item.name} 
            style={pos.style}
            onClick={(e) => {
              e.stopPropagation();
              navigate(Screen.JOURNAL, { interest: item, category });
            }}
            className={`absolute px-2.5 py-1 min-w-[2.8rem] flex items-center justify-center bg-white/95 backdrop-blur-sm rounded-xl shadow-clay-bubble border border-white/80 z-40 ${pos.anim} animate-pulse-glow transition-all hover:scale-110 hover:z-[60] cursor-pointer`}
         >
            <span className={`text-[11px] font-black ${textColorClass} text-center leading-none whitespace-nowrap`}>{item.name}</span>
         </div>
      );
    });
  };

  // Filter active islands based on whether they have explored items
  const activeIslands = useMemo(() => {
    return ISLAND_CONFIGS.filter(config => 
       globalInterestData[config.id]?.some(item => item.explored)
    );
  }, []);

  // Calculate positions dynamically based on active count
  const getPositionStyle = (index: number, total: number) => {
      if (total === 1) {
          return { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };
      }

      // Special layout for exactly 3 items (Triangle formation)
      // "手作岛 (Index 0)：定位在 top: 10%, left: 10%"
      // "游戏岛 (Index 1)：定位在 top: 15%, right: 10%"
      // "摄影岛 (Index 2)：定位在 top: 45%, left: 30%" (Maintained)
      if (total === 3) {
           if (index === 0) { // Handicraft
               return { top: '10%', left: '10%', transform: 'translate(-50%, -50%)' };
           }
           if (index === 1) { // Gaming
               return { top: '15%', right: '10%', transform: 'translate(50%, -50%)' };
           }
           if (index === 2) { // Photography
               return { top: '45%', left: '30%', transform: 'translate(-50%, -50%)' };
           }
      }

      // Vertical range calculation to center items for other counts
      let startY = 15;
      let endY = 85;

      if (total === 2) {
          startY = 30;
          endY = 70;
      } else if (total <= 4) {
          startY = 15;
          endY = 85;
      }

      const range = endY - startY;
      const step = range / (total - 1);
      const top = startY + (step * index);
      
      const isLeft = index % 2 === 0;
      // Use slightly larger offset for zig-zag feel
      const sideOffset = '18%';

      return {
          top: `${top}%`,
          [isLeft ? 'left' : 'right']: sideOffset,
          transform: 'translateY(-50%)'
      };
  };

  const currentStepData = TUTORIAL_STEPS[tutorialStep];

  return (
    <div className="bg-background-light font-sans text-slate-800 h-screen relative overflow-hidden flex flex-col items-center justify-start transition-colors duration-300">
      
      {/* Tutorial Overlay */}
      {showTutorial && (
        <div className="fixed inset-0 z-[100] bg-slate-900/70 backdrop-blur-[2px] transition-all duration-500">
             {/* Highlight Area (Spotlight) */}
             {currentStepData.target !== 'center' && (
                 <div 
                    className="absolute bg-transparent shadow-[0_0_0_9999px_rgba(15,23,42,0.7)] transition-all duration-500 ease-in-out border-2 border-white/30"
                    style={{ 
                        ...currentStepData.highlightStyle,
                        boxShadow: '0 0 0 9999px rgba(15,23,42,0.6), inset 0 0 20px rgba(255,255,255,0.2)'
                    }}
                 >
                     <div className="absolute inset-0 animate-pulse-glow rounded-[inherit] opacity-50"></div>
                 </div>
             )}

             {/* Info Box */}
             <div 
                className="absolute w-72 bg-white/95 backdrop-blur-xl p-6 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.3),inset_2px_2px_4px_rgba(255,255,255,0.8)] border border-white transition-all duration-500"
                style={currentStepData.boxStyle}
             >
                 {/* Mascot Avatar for Guide */}
                 <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-white rounded-full p-1 shadow-clay-card border-2 border-white">
                      <img 
                        src="https://cdn.jsdelivr.net/gh/alohe/avatars/png/memo_25.png" 
                        alt="Guide" 
                        className="w-full h-full rounded-full object-cover bg-primary-green/20"
                      />
                 </div>

                 <div className="mt-8 text-center">
                     <h3 className="text-lg font-black text-slate-800 mb-2">{currentStepData.title}</h3>
                     <p className="text-sm font-medium text-slate-500 leading-relaxed mb-6">
                         {currentStepData.desc}
                     </p>
                     
                     <div className="flex gap-3">
                         <button 
                            onClick={handleFinishTutorial}
                            className="flex-1 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-100 transition-colors"
                         >
                             跳过
                         </button>
                         <button 
                            onClick={handleNextStep}
                            className="flex-[2] py-2.5 rounded-xl bg-primary-green text-white font-black shadow-lg shadow-primary-green/30 active:scale-95 transition-transform"
                         >
                             {tutorialStep === TUTORIAL_STEPS.length - 1 ? '开始旅程' : '下一步'}
                         </button>
                     </div>
                 </div>
                 
                 {/* Step Indicator */}
                 <div className="flex justify-center gap-1.5 mt-4">
                     {TUTORIAL_STEPS.map((_, idx) => (
                         <div 
                            key={idx} 
                            className={`h-1.5 rounded-full transition-all duration-300 ${idx === tutorialStep ? 'w-6 bg-primary-green' : 'w-1.5 bg-slate-200'}`}
                         ></div>
                     ))}
                 </div>
             </div>
        </div>
      )}

      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-primary-green/20 rounded-full blur-[100px] mix-blend-multiply opacity-70"></div>
        <div className="absolute top-1/3 -right-20 w-80 h-80 bg-blue-300/20 rounded-full blur-[80px] mix-blend-multiply opacity-60"></div>
        <div className="absolute bottom-0 left-1/4 w-full h-96 bg-primary-green/10 rounded-full blur-[120px] opacity-50"></div>
      </div>

      {/* Header */}
      <header className="relative z-30 w-full px-6 pt-10 flex flex-col items-center gap-4 flex-shrink-0">
        <div className="flex justify-between items-center w-full">
          <div 
            onClick={() => navigate(Screen.PROFILE)}
            className="bg-white/70 backdrop-blur-md rounded-full p-1.5 pr-5 flex items-center gap-3 shadow-clay-card border border-white/60 cursor-pointer active:scale-95 transition-transform"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-primary-green shadow-inner">
              <img 
                alt="Profile" 
                className="w-full h-full object-cover" 
                src={user.avatar}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{user.title}</span>
              <span className="text-xs font-extrabold leading-none">{user.name}</span>
            </div>
          </div>
          <button 
            onClick={() => navigate(Screen.SHARE)}
            className="bg-white/70 backdrop-blur-md rounded-full w-10 h-10 flex items-center justify-center shadow-clay-card border border-white/60 active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-primary-green text-xl" style={{ fontVariationSettings: "'FILL' 1, 'wght' 700" }}>send</span>
          </button>
        </div>
        <div className="bg-white/70 backdrop-blur-md py-2 px-5 rounded-full shadow-clay border border-white/60 flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-primary-green text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>explore</span>
          <span className="text-[11px] font-bold text-gray-600">
             已探索 <span className="text-primary-green">{totalIslandsExplored}</span> 个兴趣岛屿，体验 <span className="text-primary-green">{totalInterestsExplored}</span> 个兴趣
          </span>
        </div>
      </header>

      {/* Main Content: Floating Islands */}
      <main className="relative z-10 w-full flex-1 flex flex-col items-center overflow-y-auto no-scrollbar pb-32">
        <div className="text-center w-full z-20 pointer-events-none mt-4">
          <div className="animate-breathe-text inline-block">
            <p className="text-[10px] font-medium text-gray-400 uppercase tracking-[0.3em]">点击岛屿开始探索</p>
          </div>
        </div>
        
        {/* Dynamic Container Height: Fit screen if few items, scrollable if many */}
        <div className={`relative w-full flex items-center justify-center perspective-[1200px] transform-gpu transition-all duration-500 ${activeIslands.length <= 4 ? 'h-full min-h-[500px]' : 'h-[1500px] py-10'}`}>
          
          {activeIslands.length === 0 && (
             <div className="absolute top-20 text-center opacity-50">
                <span className="material-symbols-outlined text-4xl mb-2">landscape</span>
                <p className="text-xs font-bold">暂无探索的岛屿</p>
             </div>
          )}

          {activeIslands.map((config, index) => {
              const posStyle = getPositionStyle(index, activeIslands.length);
              const transformStyle = posStyle.transform 
                  ? `${posStyle.transform} scale(${getIslandScale(config.id)})` 
                  : `scale(${getIslandScale(config.id)})`;
              
              return (
                <div 
                    key={config.id}
                    onClick={() => navigate(Screen.EXPLORE, { tab: config.id })} 
                    className={`absolute w-[140px] h-[140px] ${config.floatAnim} flex flex-col items-center cursor-pointer transition-transform duration-500 ease-out hover:z-50 z-${30 - index}`} 
                    style={{ ...posStyle, transform: transformStyle }}
                >
                    {/* Background Blur Glow */}
                    <div className={`absolute inset-[-20%] rounded-full blur-[30px] opacity-40 pointer-events-none -z-10 ${config.bgBlur}`}></div>
                    
                    {/* Bubbles */}
                    {renderBubbles(config.id, config.bubbleColor)}

                    {/* Decorations */}
                    {config.fireflies && (
                        <div className="absolute w-full h-full pointer-events-none z-30">
                            <div className="absolute top-1/4 left-1/4 w-1.5 h-1.5 bg-teal-300 rounded-full animate-firefly-1 shadow-[0_0_8px_teal]"></div>
                            <div className="absolute bottom-1/2 right-1/4 w-1 h-1 bg-teal-200 rounded-full animate-firefly-2 shadow-[0_0_5px_teal]"></div>
                        </div>
                    )}
                    {config.cloud && (
                        <div className="absolute top-0 right-0 animate-cloud pointer-events-none z-30">
                            <div className="bg-white/80 backdrop-blur-sm rounded-full shadow-sm w-12 h-5 top-0 left-0 absolute"></div>
                        </div>
                    )}

                    {/* Main Island Shape */}
                    <div className="relative w-full h-full group hover:scale-[1.02] transition-transform">
                        <div className={`absolute bottom-5 left-1/2 -translate-x-1/2 rotate-x-[50deg] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] shadow-[inset_10px_10px_20px_rgba(255,255,255,0.4),inset_-5px_-5px_15px_rgba(0,0,0,0.1),0_15px_25px_rgba(0,0,0,0.15)] bg-gradient-to-br ${config.gradient} border-b-4 ${config.borderBase} ${config.baseSize}`}></div>
                        
                        {/* Unique Shapes (Mountains/Buildings) */}
                        {config.shapes}

                        {/* Category Label */}
                        <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 bg-gradient-to-r ${config.labelGradient} text-white px-3 py-1 rounded-full shadow-clay-btn border-2 border-white z-50 whitespace-nowrap transition-transform group-hover:scale-110`}>
                            <span className="text-sm font-black tracking-wide flex items-center gap-1 drop-shadow-sm">
                                {config.isSymbol ? (
                                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>{config.icon}</span>
                                ) : (
                                    <span className="material-icons text-sm">{config.icon}</span>
                                )}
                                {config.label}
                            </span>
                        </div>
                    </div>
                </div>
              );
          })}
        </div>
      </main>

      {/* Footer Nav */}
      <footer className="absolute bottom-0 z-50 w-full px-6 pb-8 pt-12 flex gap-4 pointer-events-none bg-gradient-to-t from-background-light via-background-light/90 to-transparent">
        <button 
            onClick={() => navigate(Screen.EXPLORE)}
            className="pointer-events-auto flex-1 bg-primary-green/10 backdrop-blur-md border border-primary-green/20 rounded-xl p-4 shadow-clay-card transition-all hover:scale-[1.02] flex items-center justify-center gap-3 group active:scale-[0.98]"
        >
          <div className="w-9 h-9 rounded-full bg-primary-green/20 flex items-center justify-center text-primary-green group-hover:bg-primary-green group-hover:text-white transition-colors">
            <span className="material-icons font-bold text-lg">add</span>
          </div>
          <span className="text-base font-bold text-gray-700">探索兴趣岛屿</span>
        </button>
        <button 
            onClick={() => navigate(Screen.EDITOR)}
            className="pointer-events-auto relative w-[76px] h-[76px] flex-shrink-0 flex flex-col items-center justify-center gap-1 rounded-full shadow-clay-card transition-all hover:scale-[1.05] active:scale-[0.95] bg-white group overflow-hidden"
        >
          <div className="relative z-10 flex flex-col items-center">
            <span className="material-icons text-2xl text-primary-green drop-shadow-sm font-bold">add</span>
            <span className="text-[9px] font-bold text-gray-500 mt-[-2px]">随手记</span>
          </div>
        </button>
      </footer>
    </div>
  );
};

export default Home;