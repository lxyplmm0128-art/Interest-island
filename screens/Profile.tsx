import React, { useState } from 'react';
import { Screen, UserProfile } from '../App';

interface ProfileProps {
  navigate: (screen: Screen, params?: any) => void;
  user: UserProfile;
  updateUser: (user: Partial<UserProfile>) => void;
}

const AVATAR_OPTIONS = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBcvhuorlnazmhfFxRF9bpiOvVw1GoSUDyZLP78KKeE9uvP9_ArhrvGfFYuCVelzbL9TZDmnKzM86EGCfM-PzrEC4ELoizg8wVG0knpCKs_oUyU3-VHuDUHtPQxopyYFv8An4lFk91SFBRhs7UlV2B0juMpX8X6FDlB2gTSigIorNc84fMoKkMLk0bZ6cc6fNlIzM_8bFJf9TUPvqnFKGjOy0FGNUbGQnnf6t42Ghhlc0demn0XOPU1jDV_zYFCPgijz_WDzGZ-2cRJ',
    'https://cdn.jsdelivr.net/gh/alohe/avatars/png/memo_25.png',
    'https://cdn.jsdelivr.net/gh/alohe/avatars/png/memo_32.png',
    'https://cdn.jsdelivr.net/gh/alohe/avatars/png/memo_3.png',
    'https://cdn.jsdelivr.net/gh/alohe/avatars/png/memo_15.png',
    'https://cdn.jsdelivr.net/gh/alohe/avatars/png/memo_21.png',
    'https://cdn.jsdelivr.net/gh/alohe/avatars/png/memo_10.png',
    'https://cdn.jsdelivr.net/gh/alohe/avatars/png/memo_17.png',
];

const Profile: React.FC<ProfileProps> = ({ navigate, user, updateUser }) => {
  const [name, setName] = useState(user.name);
  const [selectedAvatar, setSelectedAvatar] = useState(user.avatar);

  const handleSave = () => {
    updateUser({
        name,
        avatar: selectedAvatar
    });
    navigate(Screen.HOME);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 min-h-screen text-slate-700 font-display relative overflow-x-hidden flex flex-col items-center">
        
        {/* Nav */}
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex items-center w-full max-w-[480px] mx-auto bg-gradient-to-b from-indigo-50/90 to-transparent backdrop-blur-sm">
            <button onClick={() => navigate(Screen.HOME)} className="w-11 h-11 rounded-2xl bg-white shadow-clay-card flex items-center justify-center text-slate-500 active:scale-90 transition-transform border border-white/60">
                <span className="material-symbols-outlined text-2xl font-black">arrow_back_ios_new</span>
            </button>
            <div className="flex-1 flex items-center justify-center">
                <h2 className="text-slate-800 font-black text-lg drop-shadow-sm tracking-wide">个人信息</h2>
            </div>
            <div className="w-11"></div> 
        </nav>

        <main className="w-full max-w-md pt-28 px-6 pb-32 flex flex-col items-center gap-8">
            
            {/* Avatar Section */}
            <div className="flex flex-col items-center gap-6 w-full">
                <div className="relative group">
                    <div className="w-32 h-32 rounded-full p-1.5 bg-white shadow-clay-card border-4 border-white overflow-hidden relative">
                         <img src={selectedAvatar} alt="Current Avatar" className="w-full h-full object-cover rounded-full" />
                    </div>
                    <div className="absolute bottom-0 right-0 w-10 h-10 bg-primary-green rounded-full flex items-center justify-center text-white shadow-lg border-2 border-white">
                        <span className="material-icons text-xl">edit</span>
                    </div>
                </div>

                <div className="w-full bg-white/60 backdrop-blur-md rounded-3xl p-6 shadow-clay border border-white/50">
                    <h3 className="text-sm font-bold text-slate-400 mb-4 uppercase tracking-wider text-center">选择头像</h3>
                    <div className="grid grid-cols-4 gap-4">
                        {AVATAR_OPTIONS.map((avatar, idx) => (
                            <div 
                                key={idx} 
                                onClick={() => setSelectedAvatar(avatar)}
                                className={`aspect-square rounded-full p-1 cursor-pointer transition-all active:scale-95 border-2 ${selectedAvatar === avatar ? 'border-primary-green bg-primary-green/10 ring-2 ring-primary-green/30' : 'border-transparent hover:bg-white'}`}
                            >
                                <img src={avatar} className="w-full h-full object-cover rounded-full" alt={`Avatar ${idx}`} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Form Section */}
            <div className="w-full flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2">昵称</label>
                    <div className="bg-white p-1 rounded-2xl shadow-clay-inset border border-white/50 flex items-center">
                        <div className="w-12 h-12 flex items-center justify-center text-slate-400">
                            <span className="material-icons">person</span>
                        </div>
                        <input 
                            type="text" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="flex-1 bg-transparent border-none text-lg font-bold text-slate-700 focus:ring-0 placeholder:text-slate-300"
                            placeholder="输入你的昵称"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-2 opacity-60 pointer-events-none">
                     <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2">称号 (等级解锁)</label>
                     <div className="bg-slate-100 p-4 rounded-2xl border border-white/50 flex items-center justify-between">
                         <span className="font-bold text-slate-500">{user.title}</span>
                         <span className="material-icons text-slate-400">lock</span>
                     </div>
                </div>
            </div>

        </main>

        <div className="fixed bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-blue-50 via-blue-50/95 to-transparent z-50 w-full max-w-[480px] mx-auto">
            <button 
                onClick={handleSave}
                className="w-full h-14 bg-primary-green rounded-2xl shadow-lg shadow-primary-green/30 text-white font-black text-lg flex items-center justify-center active:scale-95 transition-transform"
            >
                保存修改
            </button>
        </div>
    </div>
  );
};

export default Profile;