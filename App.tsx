import React, { useState } from 'react';
import Home from './screens/Home';
import Explore from './screens/Explore';
import Journal from './screens/Journal';
import Editor from './screens/Editor';
import Share from './screens/Share';
import Profile from './screens/Profile';

export enum Screen {
  HOME = 'HOME',
  EXPLORE = 'EXPLORE',
  JOURNAL = 'JOURNAL',
  EDITOR = 'EDITOR',
  SHARE = 'SHARE',
  PROFILE = 'PROFILE'
}

export interface UserProfile {
  name: string;
  avatar: string;
  title: string;
}

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.HOME);
  const [screenParams, setScreenParams] = useState<any>(null);

  // Global User State
  const [user, setUser] = useState<UserProfile>({
    name: 'Alex M.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcvhuorlnazmhfFxRF9bpiOvVw1GoSUDyZLP78KKeE9uvP9_ArhrvGfFYuCVelzbL9TZDmnKzM86EGCfM-PzrEC4ELoizg8wVG0knpCKs_oUyU3-VHuDUHtPQxopyYFv8An4lFk91SFBRhs7UlV2B0juMpX8X6FDlB2gTSigIorNc84fMoKkMLk0bZ6cc6fNlIzM_8bFJf9TUPvqnFKGjOy0FGNUbGQnnf6t42Ghhlc0demn0XOPU1jDV_zYFCPgijz_WDzGZ-2cRJ',
    title: '探险家'
  });

  const navigate = (screen: Screen, params?: any) => {
    setCurrentScreen(screen);
    if (params) {
        setScreenParams(params);
    } else {
        setScreenParams(null);
    }
    window.scrollTo(0, 0);
  };

  const updateUser = (newUser: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...newUser }));
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.HOME:
        return <Home navigate={navigate} user={user} />;
      case Screen.EXPLORE:
        return <Explore navigate={navigate} params={screenParams} />;
      case Screen.JOURNAL:
        return <Journal navigate={navigate} params={screenParams} />;
      case Screen.EDITOR:
        return <Editor navigate={navigate} params={screenParams} />;
      case Screen.SHARE:
        return <Share navigate={navigate} user={user} />;
      case Screen.PROFILE:
        return <Profile navigate={navigate} user={user} updateUser={updateUser} />;
      default:
        return <Home navigate={navigate} user={user} />;
    }
  };

  return (
    <div className="min-h-screen w-full mx-auto max-w-[480px] bg-background-light shadow-2xl relative overflow-hidden">
      {renderScreen()}
    </div>
  );
};

export default App;