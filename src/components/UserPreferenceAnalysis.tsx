import { useMemo } from 'react';
import { Game, SwipeAction } from '../types/game';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { TrendingUp, Target, Clock, Award } from 'lucide-react';

interface UserPreferenceAnalysisProps {
  swipedGames: Array<{ game: Game; action: SwipeAction }>;
  nickname: string;
}

export function UserPreferenceAnalysis({ swipedGames, nickname }: UserPreferenceAnalysisProps) {
  const analysisData = useMemo(() => {
    // Calculate favorite genres
    const genreStats: Record<string, { total: number; buy: number }> = {};
    
    swipedGames.forEach(({ game, action }) => {
      if (!genreStats[game.genre]) {
        genreStats[game.genre] = { total: 0, buy: 0 };
      }
      genreStats[game.genre].total++;
      if (action === 'buy') {
        genreStats[game.genre].buy++;
      }
    });

    const favoriteGenres = Object.entries(genreStats)
      .map(([genre, stats]) => ({
        genre,
        percentage: (stats.total / swipedGames.length) * 100,
        buyRate: stats.total > 0 ? (stats.buy / stats.total) * 100 : 0,
      }))
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 3);

    // Calculate swipe behavior
    const buyCount = swipedGames.filter(item => item.action === 'buy').length;
    const skipCount = swipedGames.filter(item => item.action === 'skip').length;
    const maybeCount = swipedGames.filter(item => item.action === 'maybe').length;
    const total = swipedGames.length;

    const swipeBehavior = {
      totalSwipes: total,
      buyRate: total > 0 ? (buyCount / total) * 100 : 0,
      skipRate: total > 0 ? (skipCount / total) * 100 : 0,
      maybeRate: total > 0 ? (maybeCount / total) * 100 : 0,
      averageDecisionTime: 3.5, // Mock data
    };

    // Recommended games (games with high ratings in favorite genres)
    const topGenre = favoriteGenres[0]?.genre;
    const recommendedGames = swipedGames
      .filter(({ game, action }) => 
        game.genre === topGenre && 
        action !== 'skip' && 
        game.rating >= 4.5
      )
      .sort((a, b) => b.game.rating - a.game.rating)
      .slice(0, 3)
      .map(({ game }) => ({
        ...game,
        matchScore: Math.floor(85 + Math.random() * 15),
        reason: `${topGenre} 장르를 좋아하시고 높은 평점을 선호하십니다`,
      }));

    return {
      favoriteGenres,
      swipeBehavior,
      recommendedGames,
    };
  }, [swipedGames]);

  if (swipedGames.length === 0) return null;

  return (
    <div className="mb-6 sm:mb-8">
      <Card className="bg-gradient-to-br from-purple-600 to-blue-600 text-white p-4 sm:p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div>
            <h3 className="text-sm sm:text-base opacity-90">선호도 분석</h3>
            <p className="text-xs sm:text-sm opacity-75 mt-1">
              {swipedGames.length}개 게임 기반 분석 결과
            </p>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center">
            <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Favorite Genres */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 sm:p-4">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-4 h-4 sm:w-5 sm:h-5" />
              <h4 className="text-xs sm:text-sm">선호 장르</h4>
            </div>
            <div className="space-y-2 sm:space-y-3">
              {analysisData.favoriteGenres.map((genre, index) => (
                <div key={genre.genre} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg sm:text-xl">{['🥇', '🥈', '🥉'][index]}</span>
                      <span className="text-xs sm:text-sm">{genre.genre}</span>
                    </div>
                    <Badge variant="secondary" className="bg-white/20 text-white border-0 text-xs">
                      {genre.percentage.toFixed(1)}%
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] sm:text-xs opacity-75">
                    <span>구매율</span>
                    <div className="flex-1 bg-white/20 rounded-full h-1.5 sm:h-2 overflow-hidden">
                      <div
                        className="bg-green-400 h-full rounded-full transition-all"
                        style={{ width: `${genre.buyRate}%` }}
                      />
                    </div>
                    <span>{genre.buyRate.toFixed(0)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Swipe Behavior */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 sm:p-4">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
              <h4 className="text-xs sm:text-sm">스와이프 패턴</h4>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1 sm:mb-2">
                  <span className="text-[10px] sm:text-xs opacity-75">총 스와이프</span>
                  <span className="text-sm sm:text-base">{analysisData.swipeBehavior.totalSwipes}개</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] sm:text-xs">
                  <span className="opacity-75">살래</span>
                  <span className="text-green-300">{analysisData.swipeBehavior.buyRate.toFixed(1)}%</span>
                </div>
                <div className="flex items-center justify-between text-[10px] sm:text-xs">
                  <span className="opacity-75">애매</span>
                  <span className="text-yellow-300">{analysisData.swipeBehavior.maybeRate.toFixed(1)}%</span>
                </div>
                <div className="flex items-center justify-between text-[10px] sm:text-xs">
                  <span className="opacity-75">말래</span>
                  <span className="text-red-300">{analysisData.swipeBehavior.skipRate.toFixed(1)}%</span>
                </div>
              </div>

              {/* Visual representation */}
              <div className="mt-3 sm:mt-4">
                <div className="h-2 sm:h-3 bg-white/20 rounded-full overflow-hidden flex">
                  <div
                    className="bg-green-400 transition-all"
                    style={{ width: `${analysisData.swipeBehavior.buyRate}%` }}
                  />
                  <div
                    className="bg-yellow-400 transition-all"
                    style={{ width: `${analysisData.swipeBehavior.maybeRate}%` }}
                  />
                  <div
                    className="bg-red-400 transition-all"
                    style={{ width: `${analysisData.swipeBehavior.skipRate}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Games */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 sm:p-4">
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-4 h-4 sm:w-5 sm:h-5" />
              <h4 className="text-xs sm:text-sm">추천 게임</h4>
            </div>
            {analysisData.recommendedGames.length > 0 ? (
              <div className="space-y-2 sm:space-y-3">
                {analysisData.recommendedGames.map((game, index) => (
                  <div key={game.id} className="space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm truncate">{game.title}</p>
                        <p className="text-[10px] sm:text-xs opacity-75 truncate">{game.genre} • ⭐ {game.rating}</p>
                      </div>
                      <Badge variant="secondary" className="bg-green-400/20 text-green-300 border-0 text-[10px] sm:text-xs shrink-0">
                        {game.matchScore}% 매치
                      </Badge>
                    </div>
                    {index < analysisData.recommendedGames.length - 1 && (
                      <div className="border-t border-white/10 pt-2" />
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-4 sm:py-6 opacity-75">
                <p className="text-[10px] sm:text-xs">추천할 게임이 없습니다</p>
                <p className="text-[10px] sm:text-xs mt-1">더 많은 게임을 스와이프해보세요</p>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}