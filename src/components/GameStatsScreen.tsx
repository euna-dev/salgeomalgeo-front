import { Game, SwipeAction } from '../types/game';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ImageWithFallback } from './ui/ImageWithFallback';

interface GameStatsScreenProps {
  game: Game;
  allSwipedGames: Array<{ game: Game; action: SwipeAction }>;
  onBack: () => void;
}

export function GameStatsScreen({ game, allSwipedGames, onBack }: GameStatsScreenProps) {
  // Mock statistics data
  const swipeData = [
    { name: '살래', value: 342, color: '#22c55e' },
    { name: '말래', value: 156, color: '#ef4444' },
    { name: '애매하긴 해', value: 89, color: '#eab308' },
  ];

  const communityReviews = [
    { id: 1, username: '게임마스터', profileImage: 'https://i.pravatar.cc/150?img=1', comment: '스토리가 정말 감동적이에요. 강추합니다!' },
    { id: 2, username: '플레이어123', profileImage: 'https://i.pravatar.cc/150?img=2', comment: '그래픽이 최고! 몰입감이 장난 아니네요' },
    { id: 3, username: '게임러버', profileImage: 'https://i.pravatar.cc/150?img=3', comment: '가성비 좋고 재미있어요. 시간 가는 줄 모름' },
    { id: 4, username: 'RPG팬', profileImage: 'https://i.pravatar.cc/150?img=4', comment: '난이도가 적당해서 초보자도 즐길 수 있어요' },
    { id: 5, username: '스팀유저', profileImage: 'https://i.pravatar.cc/150?img=5', comment: '멀티플레이가 정말 재밌습니다 ㅎㅎ' },
    { id: 6, username: '게이머99', profileImage: 'https://i.pravatar.cc/150?img=6', comment: '음악이 너무 좋아요. OST 따로 듣고 있어요' },
  ];

  const currentGameAction = allSwipedGames.find((item) => item.game.id === game.id)?.action;

  const getActionLabel = (action?: SwipeAction) => {
    if (!action) return '미선택';
    switch (action) {
      case 'buy':
        return '살래';
      case 'skip':
        return '말래';
      case 'maybe':
        return '애매하긴 해';
    }
  };

  const getActionColor = (action?: SwipeAction) => {
    if (!action) return 'bg-gray-100 text-gray-700';
    switch (action) {
      case 'buy':
        return 'bg-green-100 text-green-700';
      case 'skip':
        return 'bg-red-100 text-red-700';
      case 'maybe':
        return 'bg-yellow-100 text-yellow-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <Button onClick={onBack} variant="ghost" className="mb-3 sm:mb-4" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            목록으로 돌아가기
          </Button>

          <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg overflow-hidden">
            <div className="grid md:grid-cols-2 gap-4 sm:gap-6 p-4 sm:p-6">
              <div>
                <ImageWithFallback src={game.image} alt={game.title} className="w-full aspect-[4/3] object-cover rounded-lg sm:rounded-xl" />
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 flex-wrap">
                  <Badge variant="outline" className="text-xs sm:text-sm">
                    {game.genre}
                  </Badge>
                  <Badge className={`${getActionColor(currentGameAction)} text-xs sm:text-sm`}>{getActionLabel(currentGameAction)}</Badge>
                </div>
                <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base">{game.description}</p>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <p className="text-xs sm:text-sm text-gray-500">출시년도</p>
                    <p className="text-sm sm:text-base">{game.releaseYear}</p>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-gray-500">평점</p>
                    <div className="flex items-center gap-2">
                      <span className="text-sm sm:text-base">{game.rating}</span>
                      <div className="flex text-yellow-400 text-xs sm:text-sm">{'★'.repeat(Math.round(game.rating))}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          {/* Swipe Results */}
          <Card className="p-4 sm:p-6">
            <h3 className="mb-3 sm:mb-4 text-sm sm:text-base">전체 사용자 스와이프 결과</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={swipeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {swipeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-3 sm:mt-4 text-center text-xs sm:text-sm text-gray-500">
              총 {swipeData.reduce((sum, item) => sum + item.value, 0)}명의 사용자 참여
            </div>
          </Card>

          {/* Community Reviews */}
          <Card className="p-4 sm:p-6">
            <h3 className="mb-3 sm:mb-4 text-sm sm:text-base">커뮤니티 한줄평</h3>
            <div className="space-y-3 max-h-[250px] overflow-y-auto pr-2">
              {communityReviews.map((review) => (
                <div key={review.id} className="flex gap-3 pb-3 border-b border-gray-100 last:border-0">
                  <img src={review.profileImage} alt={review.username} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm sm:text-base text-gray-800 mb-1">{review.username}</p>
                    <p className="text-xs sm:text-sm text-gray-600">{review.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
