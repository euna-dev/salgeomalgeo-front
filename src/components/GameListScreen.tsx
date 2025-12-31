import { useMemo } from 'react';
import { Game, SwipeAction, SwipedGame } from '../types/game';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Heart, X, HelpCircle } from 'lucide-react';
import { ImageWithFallback } from './ui/ImageWithFallback';
import { UserPreferenceAnalysis } from './UserPreferenceAnalysis';

interface GameListScreenProps {
  swipedGames: Array<{ game: Game; action: SwipeAction }>;
  onGameClick: (game: Game) => void;
  onRestart: () => void;
  nickname: string;
}

export function GameListScreen({ swipedGames, onGameClick, onRestart, nickname }: GameListScreenProps) {
  const stats = useMemo(() => {
    const buy = swipedGames.filter((item) => item.action === 'buy').length;
    const skip = swipedGames.filter((item) => item.action === 'skip').length;
    const maybe = swipedGames.filter((item) => item.action === 'maybe').length;
    return { buy, skip, maybe };
  }, [swipedGames]);

  const getActionIcon = (action: SwipeAction) => {
    switch (action) {
      case 'buy':
        return <Heart className="w-4 h-4" />;
      case 'skip':
        return <X className="w-4 h-4" />;
      case 'maybe':
        return <HelpCircle className="w-4 h-4" />;
    }
  };

  const getActionColor = (action: SwipeAction) => {
    switch (action) {
      case 'buy':
        return 'bg-green-100 text-green-700';
      case 'skip':
        return 'bg-red-100 text-red-700';
      case 'maybe':
        return 'bg-yellow-100 text-yellow-700';
    }
  };

  const getActionLabel = (action: SwipeAction) => {
    switch (action) {
      case 'buy':
        return '살래';
      case 'skip':
        return '말래';
      case 'maybe':
        return '애매하긴 해';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4 sm:mb-6">
            <div>
              <h2 className="text-gray-600 text-sm sm:text-base">총 {swipedGames.length}개의 게임을 확인했습니다</h2>
            </div>
            <Button onClick={onRestart} variant="outline" size="sm" className="w-full sm:w-auto">
              다시 시작하기
            </Button>
          </div>

          {/* User Preference Analysis */}
          <UserPreferenceAnalysis swipedGames={swipedGames} nickname={nickname} />

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
            <Card className="p-2 sm:p-4 bg-green-50 border-green-200">
              <div className="flex flex-col sm:flex-row items-center sm:gap-3 gap-1">
                <div className="w-8 h-8 sm:w-12 sm:h-12 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                  <Heart className="w-4 h-4 sm:w-6 sm:h-6" />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-xs sm:text-sm text-green-700">살래</p>
                  <p className="text-green-900 text-sm sm:text-base">{stats.buy}개</p>
                </div>
              </div>
            </Card>
            <Card className="p-2 sm:p-4 bg-yellow-50 border-yellow-200">
              <div className="flex flex-col sm:flex-row items-center sm:gap-3 gap-1">
                <div className="w-8 h-8 sm:w-12 sm:h-12 bg-yellow-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                  <HelpCircle className="w-4 h-4 sm:w-6 sm:h-6" />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-xs sm:text-sm text-yellow-700">애매</p>
                  <p className="text-yellow-900 text-sm sm:text-base">{stats.maybe}개</p>
                </div>
              </div>
            </Card>
            <Card className="p-2 sm:p-4 bg-red-50 border-red-200">
              <div className="flex flex-col sm:flex-row items-center sm:gap-3 gap-1">
                <div className="w-8 h-8 sm:w-12 sm:h-12 bg-red-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                  <X className="w-4 h-4 sm:w-6 sm:h-6" />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-xs sm:text-sm text-red-700">말래</p>
                  <p className="text-red-900 text-sm sm:text-base">{stats.skip}개</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Game Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {swipedGames.map(({ game, action }) => (
            <Card key={game.id} className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow" onClick={() => onGameClick(game)}>
              <div className="relative">
                <ImageWithFallback src={game.image} alt={game.title} className="w-full h-40 sm:h-48 object-cover" />
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                  <Badge className={`${getActionColor(action)} flex items-center gap-1 text-xs sm:text-sm`}>
                    <span className="hidden sm:inline">{getActionIcon(action)}</span>
                    {getActionLabel(action)}
                  </Badge>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-xs sm:text-sm">
                    {game.genre}
                  </Badge>
                  <span className="text-xs sm:text-sm text-gray-500">{game.releaseYear}</span>
                </div>
                <p className="text-gray-600 text-xs sm:text-sm mt-2 line-clamp-2">{game.description}</p>
                <div className="flex items-center mt-2 sm:mt-3">
                  <div className="flex text-yellow-400 text-sm">{'★'.repeat(Math.round(game.rating))}</div>
                  <span className="ml-2 text-xs sm:text-sm text-gray-600">{game.rating}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {swipedGames.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500">검색 결과가 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
}
