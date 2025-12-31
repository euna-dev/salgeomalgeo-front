import { useState } from 'react';
import { Game, SwipeAction } from './types/game';
import { MOCK_GAMES } from './data/games';
import { WelcomeScreen } from './components/WelcomeScreen';
import { GameSwipeScreen } from './components/GameSwipeScreen';
import { GameListScreen } from './components/GameListScreen';
import { GameStatsScreen } from './components/GameStatsScreen';

type Screen = 'welcome' | 'swipe' | 'list' | 'stats';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [nickname, setNickname] = useState('');
  const [swipedGames, setSwipedGames] = useState<Array<{ game: Game; action: SwipeAction }>>([]);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  const handleStart = (userNickname: string) => {
    setNickname(userNickname);
    setCurrentScreen('swipe');
  };

  const handleSwipeComplete = (games: Array<{ game: Game; action: SwipeAction }>) => {
    setSwipedGames(games);
    setCurrentScreen('list');
  };

  const handleGameClick = (game: Game) => {
    setSelectedGame(game);
    setCurrentScreen('stats');
  };

  const handleBackToList = () => {
    setCurrentScreen('list');
    setSelectedGame(null);
  };

  const handleRestart = () => {
    setSwipedGames([]);
    setSelectedGame(null);
    setCurrentScreen('swipe');
  };

  return (
    <div className="min-h-screen">
      {currentScreen === 'welcome' && (
        <WelcomeScreen onStart={handleStart} />
      )}

      {currentScreen === 'swipe' && (
        <GameSwipeScreen
          games={MOCK_GAMES}
          onComplete={handleSwipeComplete}
        />
      )}

      {currentScreen === 'list' && (
        <GameListScreen
          swipedGames={swipedGames}
          onGameClick={handleGameClick}
          onRestart={handleRestart}
          nickname={nickname}
        />
      )}

      {currentScreen === 'stats' && selectedGame && (
        <GameStatsScreen
          game={selectedGame}
          allSwipedGames={swipedGames}
          onBack={handleBackToList}
        />
      )}
    </div>
  );
}