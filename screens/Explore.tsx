import React, { useState } from 'react';
import { Screen } from '../App';

interface ExploreProps {
  navigate: (screen: Screen, params?: any) => void;
  params?: { tab?: string };
}

// Data Definition
export type InterestItem = {
  name: string;
  level?: string;
  status: string;
  explored: boolean;
  special?: boolean;
  joinDate?: string;
};

export type JournalEntry = {
  date: string;
  content: string;
  emoji: string;
  bgClass: string;
  rotate: string;
  image?: string;
};

// Global state for journal entries
export let globalJournalEntries: Record<string, JournalEntry[]> = {
  '拼豆': [
     { date: '今日 14:20', content: '尝试了新的熨烫技巧，纹理更均匀了。希望下次能挑战更大的作品！✨', emoji: '🌳', bgClass: 'bg-note-green/90', rotate: '-rotate-1', image: 'https://images.unsplash.com/photo-1615457934668-3d5f303f9095?q=80&w=400&auto=format&fit=crop' },
     { date: '24/02/05', content: '耗时 5 小时的巨作完工！💪 虽然腰有点酸，但成就感满满。', emoji: '🌸', bgClass: 'bg-note-pink/90', rotate: '-rotate-2' },
     { date: '24/02/11', content: '看到了一组复古像素画，想做成一个钥匙扣送给妈妈。🌻 还在构思中...', emoji: '⛰️', bgClass: 'bg-note-yellow/90', rotate: 'rotate-2', image: 'https://images.unsplash.com/photo-1632420958189-9a2db12f2c86?q=80&w=400&auto=format&fit=crop' },
     { date: '24/01/28', content: '开始整理豆子色号，买了个24格的收纳盒，强迫症表示极度舒适。🧱 每一格都治愈。', emoji: '🍃', bgClass: 'bg-note-green/90', rotate: 'rotate-1' }
  ],
  '力量训练': [
     { date: '今日 07:00', content: '晨跑5公里，空气真好！感觉今天的配速比平时快了一些。🏃‍♂️', emoji: '☀️', bgClass: 'bg-note-yellow/90', rotate: '-rotate-1', image: 'https://images.unsplash.com/photo-1552674605-4694c0cc70d9?q=80&w=400&auto=format&fit=crop' },
     { date: '24/02/10', content: '健身房练腿日，感觉下楼梯都要扶墙了...但痛并快乐着！🏋️', emoji: '💢', bgClass: 'bg-note-pink/90', rotate: 'rotate-2' },
     { date: '24/02/01', content: '买了一双新的跑鞋，抓地力很棒，期待下次长距离拉练。👟', emoji: '🎁', bgClass: 'bg-note-green/90', rotate: '-rotate-2' },
     { date: '24/01/20', content: '和朋友一起约了羽毛球，双打配合越来越默契了！🏸', emoji: '👯', bgClass: 'bg-note-yellow/90', rotate: 'rotate-1' }
  ],
  '主机游戏': [
     { date: '今日 22:00', content: '终于打过了这个BOSS！卡了整整三天，手都在抖...太激动了！🎮', emoji: '💀', bgClass: 'bg-note-pink/90', rotate: 'rotate-1', image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=400&auto=format&fit=crop' },
     { date: '24/02/15', content: '和基友开黑，虽然输了但笑得肚子疼。这就是游戏的乐趣吧。🤣', emoji: '🎤', bgClass: 'bg-note-yellow/90', rotate: '-rotate-2' },
     { date: '24/02/08', content: '发现了一个隐藏彩蛋，制作组也太用心了吧！截图留念。📸', emoji: '🥚', bgClass: 'bg-note-green/90', rotate: 'rotate-2' },
     { date: '24/01/25', content: '新买的手柄到了，震动反馈很细腻，沉浸感拉满！🕹️', emoji: '📦', bgClass: 'bg-note-yellow/90', rotate: '-rotate-1', image: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?q=80&w=400&auto=format&fit=crop' }
  ],
  '数码单反': [
     { date: '今日 17:30', content: '今天的晚霞太美了，那种渐变的紫粉色简直治愈人心。幸好带了相机！🌇', emoji: '💜', bgClass: 'bg-note-pink/90', rotate: '-rotate-2', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=400&auto=format&fit=crop' },
     { date: '24/02/12', content: '扫街遇到一只不怕人的猫咪，眼神超有戏，拍到了满意的特写。🐱', emoji: '🐈', bgClass: 'bg-note-yellow/90', rotate: 'rotate-1' },
     { date: '24/02/03', content: '尝试了新的Lightroom预设，胶片感很足，喜欢这种颗粒感。🎞️', emoji: '🎨', bgClass: 'bg-note-green/90', rotate: '-rotate-1' },
     { date: '24/01/18', content: '为了拍日出四点起床，冻得发抖，但看到太阳升起的那一刻值了！☀️', emoji: '🥶', bgClass: 'bg-note-blue/90', rotate: 'rotate-2', image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c7dd1?q=80&w=400&auto=format&fit=crop' }
  ],
  '盲盒手办': [
     { date: '今日 12:30', content: '路过盲盒机随手摇了一个，居然是隐藏款！今天的运气也没谁了！🎉', emoji: '🤩', bgClass: 'bg-note-yellow/90', rotate: 'rotate-2' },
     { date: '24/02/18', content: '给我的Molly换了新衣服，摆在展示柜里太可爱了。👗', emoji: '🎀', bgClass: 'bg-note-pink/90', rotate: '-rotate-1', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=400&auto=format&fit=crop' },
     { date: '24/02/05', content: '新入的展柜装好了，终于可以把所有的手办都摆出来了，这就是朕的江山！🏰', emoji: '😎', bgClass: 'bg-note-green/90', rotate: 'rotate-1' },
     { date: '24/01/30', content: '抢到了限定款发售资格，定好闹钟，势在必得！⏰', emoji: '🔥', bgClass: 'bg-note-yellow/90', rotate: '-rotate-2' }
  ],
  '现场乐迷': [
     { date: '今日 20:00', content: '终于把这段复杂的solo练顺了，手指虽然痛但心里很爽！🎸', emoji: '🤘', bgClass: 'bg-note-pink/90', rotate: '-rotate-1' },
     { date: '24/02/14', content: '听了一场很棒的Live，现场氛围太炸了，回来一直在单曲循环。🎧', emoji: '🎆', bgClass: 'bg-note-green/90', rotate: 'rotate-2', image: 'https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=400&auto=format&fit=crop' },
     { date: '24/02/06', content: '写了一段小旋律，感觉还不错，希望能把它发展成一首完整的歌。🎼', emoji: '📝', bgClass: 'bg-note-yellow/90', rotate: '-rotate-2' },
     { date: '24/01/22', content: '换了一套新琴弦，音色明亮了很多，练琴动力+100！🎻', emoji: '✨', bgClass: 'bg-note-purple/90', rotate: 'rotate-1' }
  ]
};

// Global state to persist data across navigation during the session
export let globalInterestData: Record<string, InterestItem[]> = {
  handicraft: [
    { name: '钩织', level: 'Lv.3', status: '已探索', explored: true, joinDate: '2023-11-20' },
    { name: '拼豆', level: 'Lv.8', status: '已探索', explored: true, special: true, joinDate: '2023-05-15' },
    { name: '陶艺', level: 'Lv.1', status: '已探索', explored: true, joinDate: '2024-01-10' },
    { name: '模型拼装', status: '待探索', explored: false },
    { name: '布艺', status: '待探索', explored: false },
    { name: '纸艺', level: 'Lv.2', status: '已探索', explored: true, joinDate: '2023-12-05' },
    { name: '木工', status: '待探索', explored: false },
    { name: '珠宝首饰', status: '待探索', explored: false },
    { name: '手帐', status: '待探索', explored: false },
  ],
  sports: [
    { name: '冲浪', status: '待探索', explored: false },
    { name: '力量训练', status: '待探索', explored: false },
    { name: '普拉提', status: '待探索', explored: false },
    { name: '羽毛球', status: '待探索', explored: false },
    { name: '骑行', status: '待探索', explored: false },
    { name: '户外徒步', status: '待探索', explored: false },
    { name: '橄榄球', status: '待探索', explored: false },
    { name: '滑雪', status: '待探索', explored: false },
    { name: '游泳', status: '待探索', explored: false },
  ],
  photography: [
    { name: '数码单反', level: 'Lv.6', status: '已探索', explored: true, joinDate: '2023-03-12' },
    { name: '胶片摄影', status: '待探索', explored: false },
    { name: '手机摄影', level: 'Lv.9', status: '已探索', explored: true, special: true, joinDate: '2022-11-05' },
    { name: '拍立得', status: '待探索', explored: false },
    { name: '无人机航拍', status: '待探索', explored: false },
    { name: '人像写真', status: '待探索', explored: false },
    { name: '街头人文', level: 'Lv.2', status: '已探索', explored: true, joinDate: '2024-02-01' },
    { name: '风光摄影', status: '待探索', explored: false },
    { name: '视频Vlog', status: '待探索', explored: false },
  ],
  gaming: [
    { name: '主机游戏', level: 'Lv.7', status: '已探索', explored: true, joinDate: '2023-02-15' },
    { name: 'PC/Steam', level: 'Lv.12', status: '已探索', explored: true, special: true, joinDate: '2022-08-20' },
    { name: '手机游戏', status: '待探索', explored: false },
    { name: '复古怀旧', status: '待探索', explored: false },
    { name: '桌游跑团', status: '待探索', explored: false },
    { name: '电竞竞技', level: 'Lv.4', status: '已探索', explored: true, joinDate: '2023-09-30' },
    { name: '开放世界', status: '待探索', explored: false },
    { name: '沉浸模拟', status: '待探索', explored: false },
    { name: 'VR游戏', status: '待探索', explored: false },
  ],
  toys: [
    { name: '盲盒手办', status: '待探索', explored: false },
    { name: '乐高积木', status: '待探索', explored: false },
    { name: 'BJD棉花娃', status: '待探索', explored: false },
    { name: '艺术玩具', status: '待探索', explored: false },
    { name: 'GK雕像', status: '待探索', explored: false },
    { name: '软胶怪兽', status: '待探索', explored: false },
    { name: '周边收藏', status: '待探索', explored: false },
    { name: '潮流运动鞋', status: '待探索', explored: false },
    { name: '潮流版画', status: '待探索', explored: false },
  ],
  music: [
    { name: '黑胶CD', status: '待探索', explored: false },
    { name: '现场乐迷', status: '待探索', explored: false },
    { name: '器乐练习', status: '待探索', explored: false },
    { name: '电子音乐', status: '待探索', explored: false },
    { name: '古典音乐', status: '待探索', explored: false },
    { name: '民谣摇滚', status: '待探索', explored: false },
    { name: 'K-Pop', status: '待探索', explored: false },
    { name: '说唱嘻哈', status: '待探索', explored: false },
    { name: '词曲创作', status: '待探索', explored: false },
  ]
};

const Explore: React.FC<ExploreProps> = ({ navigate, params }) => {
  const [activeTab, setActiveTab] = useState(params?.tab || 'handicraft');
  const [showModal, setShowModal] = useState(false);
  const [interests, setInterests] = useState<Record<string, InterestItem[]>>(globalInterestData);
  const [targetItem, setTargetItem] = useState<{category: string, index: number} | null>(null);

  const handleToggleImage = (e: React.MouseEvent, category: string, index: number) => {
    // ...
  };

  const handleToggle = (e: React.MouseEvent, category: string, index: number) => {
    e.stopPropagation();
    const item = interests[category][index];

    if (item.explored) {
        // If already explored, show confirmation to un-explore
        setTargetItem({ category, index });
        setShowModal(true);
    } else {
        // If unexplored, mark as explored immediately
        // Set default join date to today for new explorations
        const todayStr = new Date().toISOString().split('T')[0];
        
        const newInterests = { ...interests };
        newInterests[category] = [...newInterests[category]];
        newInterests[category][index] = {
            ...item,
            explored: true,
            status: '已探索',
            level: 'Lv.1', // Default starting level
            joinDate: todayStr
        };
        globalInterestData = newInterests; // Sync global
        setInterests(newInterests);
    }
  };

  const confirmUnexplore = () => {
    if (targetItem) {
        const { category, index } = targetItem;
        const newInterests = { ...interests };
        newInterests[category] = [...newInterests[category]];
        newInterests[category][index] = {
            ...newInterests[category][index],
            explored: false,
            status: '待探索',
            level: undefined,
            special: false, // Reset special status if it was special
            joinDate: undefined
        };
        globalInterestData = newInterests; // Sync global
        setInterests(newInterests);
        setShowModal(false);
        setTargetItem(null);
    }
  };

  const getIslandLevel = (count: number) => {
    if (count === 0) return '寂静';
    if (count <= 2) return '生机';
    if (count <= 4) return '丰饶';
    return '万物';
  };

  // Theme configuration for each island type
  const themeConfig: Record<string, {
    islandGradient: string;
    mainShapeColor: string;
    secondaryShapeColor: string;
    levelColor: string;
    levelBg: string; 
    levelShadow: string;
    textShadow: string;
    // Card Styles
    cardExploredBg: string;
    cardExploredText: string;
    cardExploredBorder: string;
    cardExploredShadow: string;
    checkIconColor: string;
  }> = {
    handicraft: {
      islandGradient: "from-[#cffbf3] to-[#86e2d1]",
      mainShapeColor: "bg-[#2ecc71]",
      secondaryShapeColor: "bg-teal-tree",
      levelColor: "text-primary-green",
      levelBg: "bg-primary-green",
      levelShadow: "shadow-[0_0_8px_rgba(43,238,108,0.8)]",
      textShadow: "text-shadow-[0_0_10px_rgba(43,238,108,0.8)]",
      cardExploredBg: "bg-primary-green/90",
      cardExploredText: "text-[#102216]",
      cardExploredBorder: "border-white/40",
      cardExploredShadow: "!shadow-[10px_10px_20px_rgba(43,238,108,0.2)]",
      checkIconColor: "text-primary-green-dark",
    },
    gaming: {
      islandGradient: "from-pink-100 to-pink-300",
      mainShapeColor: "bg-pink-500",
      secondaryShapeColor: "bg-pink-400",
      levelColor: "text-pink-500",
      levelBg: "bg-pink-500",
      levelShadow: "shadow-[0_0_8px_rgba(236,72,153,0.8)]",
      textShadow: "text-shadow-[0_0_10px_rgba(236,72,153,0.8)]",
      cardExploredBg: "bg-pink-400/90",
      cardExploredText: "text-white",
      cardExploredBorder: "border-pink-200/40",
      cardExploredShadow: "!shadow-[10px_10px_20px_rgba(236,72,153,0.25)]",
      checkIconColor: "text-pink-600",
    },
    sports: {
      islandGradient: "from-orange-100 to-orange-300",
      mainShapeColor: "bg-orange-500",
      secondaryShapeColor: "bg-orange-400",
      levelColor: "text-orange-500",
      levelBg: "bg-orange-500",
      levelShadow: "shadow-[0_0_8px_rgba(249,115,22,0.8)]",
      textShadow: "text-shadow-[0_0_10px_rgba(249,115,22,0.8)]",
      cardExploredBg: "bg-orange-400/90",
      cardExploredText: "text-white",
      cardExploredBorder: "border-orange-200/40",
      cardExploredShadow: "!shadow-[10px_10px_20px_rgba(249,115,22,0.25)]",
      checkIconColor: "text-orange-600",
    },
    toys: {
      islandGradient: "from-yellow-100 to-yellow-300",
      mainShapeColor: "bg-yellow-500",
      secondaryShapeColor: "bg-yellow-400",
      levelColor: "text-yellow-600",
      levelBg: "bg-yellow-500",
      levelShadow: "shadow-[0_0_8px_rgba(234,179,8,0.8)]",
      textShadow: "text-shadow-[0_0_10px_rgba(234,179,8,0.8)]",
      cardExploredBg: "bg-yellow-400/90",
      cardExploredText: "text-yellow-900",
      cardExploredBorder: "border-yellow-200/40",
      cardExploredShadow: "!shadow-[10px_10px_20px_rgba(234,179,8,0.25)]",
      checkIconColor: "text-yellow-700",
    },
    photography: {
      islandGradient: "from-blue-100 to-blue-300",
      mainShapeColor: "bg-blue-500",
      secondaryShapeColor: "bg-blue-400",
      levelColor: "text-blue-500",
      levelBg: "bg-blue-500",
      levelShadow: "shadow-[0_0_8px_rgba(59,130,246,0.8)]",
      textShadow: "text-shadow-[0_0_10px_rgba(59,130,246,0.8)]",
      cardExploredBg: "bg-blue-400/90",
      cardExploredText: "text-white",
      cardExploredBorder: "border-blue-200/40",
      cardExploredShadow: "!shadow-[10px_10px_20px_rgba(59,130,246,0.25)]",
      checkIconColor: "text-blue-700",
    },
    music: {
      islandGradient: "from-purple-100 to-purple-300",
      mainShapeColor: "bg-purple-500",
      secondaryShapeColor: "bg-purple-400",
      levelColor: "text-purple-500",
      levelBg: "bg-purple-500",
      levelShadow: "shadow-[0_0_8px_rgba(168,85,247,0.8)]",
      textShadow: "text-shadow-[0_0_10px_rgba(168,85,247,0.8)]",
      cardExploredBg: "bg-purple-400/90",
      cardExploredText: "text-white",
      cardExploredBorder: "border-purple-200/40",
      cardExploredShadow: "!shadow-[10px_10px_20px_rgba(168,85,247,0.25)]",
      checkIconColor: "text-purple-700",
    }
  };

  const currentTheme = themeConfig[activeTab] || themeConfig.handicraft;
  const currentItems = interests[activeTab] || [];
  const exploredCount = currentItems.filter(i => i.explored).length;

  // Configuration for tree positions
  const treeConfig = [
    { w: 'w-14', h: 'h-24', bottom: 'bottom-8', left: 'left-[45%]', z: 'z-20', type: 'main' },
    { w: 'w-10', h: 'h-16', bottom: 'bottom-6', left: 'left-[25%]', z: 'z-30', type: 'sec' },
    { w: 'w-9', h: 'h-14', bottom: 'bottom-7', left: 'left-[65%]', z: 'z-10', type: 'sec' },
    { w: 'w-11', h: 'h-18', bottom: 'bottom-10', left: 'left-[35%]', z: 'z-10', type: 'sec' },
    { w: 'w-8', h: 'h-12', bottom: 'bottom-5', left: 'left-[75%]', z: 'z-30', type: 'main' },
    { w: 'w-12', h: 'h-20', bottom: 'bottom-9', left: 'left-[55%]', z: 'z-15', type: 'sec' },
    { w: 'w-7', h: 'h-10', bottom: 'bottom-4', left: 'left-[15%]', z: 'z-40', type: 'sec' },
    { w: 'w-9', h: 'h-15', bottom: 'bottom-12', left: 'left-[40%]', z: 'z-0', type: 'main' },
    { w: 'w-6', h: 'h-9', bottom: 'bottom-6', left: 'left-[80%]', z: 'z-40', type: 'sec' },
  ];

  return (
    <div className="bg-background-light font-display flex flex-col relative h-screen overflow-hidden text-slate-800">
      
      {/* Styles for dynamic tree animation */}
      <style>{`
        @keyframes pop-up {
          0% { transform: scale(0) translateY(20px); opacity: 0; }
          60% { transform: scale(1.1) translateY(-5px); opacity: 1; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
      `}</style>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-8">
            <div className="clay-modal w-full max-w-xs rounded-[2.5rem] p-8 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-clay-inner">
                    <span className="material-icons-round text-3xl text-slate-400">help_outline</span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">确定要取消探索吗？</h3>
                <p className="text-xs text-slate-400 mb-8 font-medium">取消后，该兴趣的等级和状态将重置为初始状态。</p>
                <div className="flex w-full gap-4">
                    <button onClick={confirmUnexplore} className="flex-1 py-4 bg-white text-slate-500 rounded-2xl font-bold cursor-pointer active:scale-95 transition-transform text-center shadow-clay-card border border-white/60">确认取消</button>
                    <button onClick={() => setShowModal(false)} className="flex-1 py-4 bg-primary-green text-slate-900 rounded-2xl font-bold shadow-lg shadow-primary-green/30 cursor-pointer active:scale-95 transition-transform text-center">再想想</button>
                </div>
            </div>
        </div>
      )}

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-green/10 via-background-light to-blue-100/40 z-0 pointer-events-none"></div>

      {/* Header */}
      <header className="relative z-20 px-6 pt-10 pb-4 flex justify-between items-center">
        <button onClick={() => navigate(Screen.HOME)} className="w-10 h-10 rounded-full bg-white shadow-clay flex items-center justify-center text-slate-600 active:scale-90 transition-transform">
          <span className="material-icons-round text-xl">arrow_back</span>
        </button>
        <div className="text-center">
            <h1 className="text-xl text-slate-900 font-black">
                {activeTab === 'handicraft' && '手作岛'}
                {activeTab === 'gaming' && '电竞岛'}
                {activeTab === 'sports' && '运动岛'}
                {activeTab === 'toys' && '潮玩岛'}
                {activeTab === 'photography' && '摄影岛'}
                {activeTab === 'music' && '音乐岛'}
            </h1>
        </div>
        {/* Placeholder for layout balance, removing settings button as requested */}
        <div className="w-10 h-10"></div>
      </header>

      {/* Main Layout */}
      <main className="flex-1 flex relative z-10 overflow-hidden">
        {/* Sidebar */}
        <nav className="w-20 flex flex-col items-center gap-6 py-6 px-1 overflow-y-auto no-scrollbar">
           {[
               { id: 'handicraft', icon: 'content_cut', colorClass: 'bg-nav-handicraft' },
               { id: 'gaming', icon: 'sports_esports', colorClass: 'bg-nav-gaming' },
               { id: 'sports', icon: 'fitness_center', colorClass: 'bg-nav-sports' },
               { id: 'toys', icon: 'smart_toy', colorClass: 'bg-nav-toys' },
               { id: 'photography', icon: 'photo_camera', colorClass: 'bg-nav-photography' },
               { id: 'music', icon: 'music_note', colorClass: 'bg-nav-music' },
           ].map(tab => (
               <div key={tab.id} onClick={() => setActiveTab(tab.id)} className="relative w-12 h-12 flex items-center justify-center cursor-pointer sidebar-item">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${activeTab === tab.id ? `${tab.colorClass} text-white shadow-clay-active-nav scale-90` : 'bg-white shadow-clay text-slate-400'}`}>
                        <span className="material-symbols-outlined text-2xl">{tab.icon}</span>
                    </div>
               </div>
           ))}
        </nav>

        {/* Content Area */}
        <div className="flex-1 flex flex-col bg-white/40 backdrop-blur-xl rounded-tl-[3.5rem] border-t border-l border-white/60 overflow-hidden shadow-[inset_10px_10px_20px_rgba(255,255,255,0.5)]">
            <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar pb-10">
                {/* Stats / Illustration Header */}
                <div className="w-full flex flex-col pt-8 relative min-h-[220px]">
                    {/* Level Indicator - Left Aligned */}
                    <div className="px-6 w-full z-30 mb-4">
                        <div className="inline-flex px-6 py-2.5 rounded-full items-center gap-4 divide-x divide-slate-200 bg-white/90 shadow-clay backdrop-blur-md">
                            <div className="flex items-center gap-2 pr-1">
                                <div className={`w-2.5 h-2.5 rounded-full ${currentTheme.levelBg} ${currentTheme.levelShadow}`}></div>
                                <span className="text-sm font-black tracking-wider text-slate-700">等级：{getIslandLevel(exploredCount)}</span>
                            </div>
                            <div className="pl-4">
                                <span className="text-[12px] font-bold text-slate-500 inline-block transform -translate-y-[2px]">
                                    已探索 <span className={`${currentTheme.levelColor} ${currentTheme.textShadow} text-base mx-0.5 font-black`}>{exploredCount}</span> 个兴趣
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="w-full flex justify-center z-10">
                        <div className="w-56 h-44 relative flex items-center justify-center transition-all duration-500">
                            <div className={`absolute inset-0 bg-gradient-to-br ${currentTheme.islandGradient} island-shape transform rotate-[6deg] transition-all duration-500`}></div>
                            
                            {/* Dynamic Trees Layer */}
                            <div className="absolute inset-0 z-10 pointer-events-none">
                                {treeConfig.slice(0, exploredCount).map((tree, i) => (
                                    <div 
                                        key={i} 
                                        className={`absolute ${tree.bottom} ${tree.left} ${tree.w} ${tree.h} ${tree.z} transition-all duration-500 origin-bottom`}
                                        style={{ animation: 'pop-up 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards' }}
                                    >
                                        <div className={`absolute bottom-0 w-full h-full ${tree.type === 'main' ? currentTheme.mainShapeColor : currentTheme.secondaryShapeColor} tree-cone transition-colors duration-500 shadow-sm`}>
                                            <div className="absolute left-0 top-0 w-1/2 h-full bg-black/10"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Empty State Text */}
                            {exploredCount === 0 && (
                                <div className="absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                                    <span className="text-[10px] font-bold text-slate-400/50 block mb-1">荒芜岛屿</span>
                                    <span className="text-[9px] text-slate-400/40">点击下方兴趣种植</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="w-full text-center px-8 pt-4 pb-6">
                    <p className="text-slate-400 font-bold text-xs leading-relaxed tracking-wide">
                        兴趣越多 / 兴趣等级越高，岛屿越生机勃勃
                    </p>
                </div>

                {/* Grid */}
                <div className="px-6">
                    <div className="grid grid-cols-2 gap-4">
                        {currentItems.map((item, index) => (
                            <div 
                                key={index} 
                                className="relative"
                                onClick={() => item.explored && navigate(Screen.JOURNAL, { interest: item, category: activeTab })}
                            >
                                {item.special && item.explored ? (
                                    /* Special Golden/Highlighted Style */
                                    <div className="clay-tile golden-selected h-24 rounded-3xl p-4 flex flex-col justify-between cursor-pointer transform transition hover:scale-[1.02]">
                                        <span className="font-black text-lg">{item.name}</span>
                                        <div className="flex items-center">
                                            <span className="text-[10px] font-black opacity-80">{item.level} {item.status}</span>
                                        </div>
                                        <div 
                                            onClick={(e) => handleToggle(e, activeTab, index)}
                                            className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-xl cursor-pointer z-30 transition-transform active:scale-90"
                                        >
                                            <span className="material-icons-round text-xl text-[#5c4002]">check_circle</span>
                                        </div>
                                    </div>
                                ) : item.explored ? (
                                    /* Explored / Active Style */
                                    <div className={`clay-tile h-24 rounded-3xl p-4 flex flex-col justify-between cursor-pointer ${currentTheme.cardExploredBg} ${currentTheme.cardExploredText} ${currentTheme.cardExploredBorder} ${currentTheme.cardExploredShadow}`}>
                                        <span className="font-black text-lg">{item.name}</span>
                                        <div className="flex items-center">
                                            <span className="text-[10px] font-bold opacity-70">{item.level} {item.status}</span>
                                        </div>
                                        <div 
                                            onClick={(e) => handleToggle(e, activeTab, index)}
                                            className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-xl cursor-pointer z-30 transition-transform active:scale-90"
                                        >
                                            <span className={`material-icons-round text-xl ${currentTheme.checkIconColor}`}>check_circle</span>
                                        </div>
                                    </div>
                                ) : (
                                    /* Unexplored / Locked Style */
                                    <div className="clay-tile h-24 rounded-3xl p-4 flex flex-col justify-between cursor-pointer group">
                                        <span className="font-black text-lg text-slate-500">{item.name}</span>
                                        <div className="flex items-center text-slate-400">
                                            <span className="text-[10px] font-bold">{item.status}</span>
                                        </div>
                                        <div 
                                            onClick={(e) => handleToggle(e, activeTab, index)}
                                            className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-xl cursor-pointer z-30 transition-transform active:scale-90 group-hover:scale-110"
                                        >
                                            <span className="material-icons-round text-xl text-slate-400 opacity-30 hover:opacity-80 transition-opacity">add_circle_outline</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </main>

      {/* Decorative Orbs */}
      <div className="fixed top-32 -left-12 w-28 h-28 bg-blue-300/20 blur-3xl rounded-full pointer-events-none"></div>
      <div className="fixed bottom-40 -right-12 w-36 h-36 bg-primary-green/20 blur-3xl rounded-full pointer-events-none"></div>
    </div>
  );
};

export default Explore;