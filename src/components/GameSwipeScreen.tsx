import { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { Game, SwipeAction } from '../types/game';
import { Heart, X, HelpCircle, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './ui/ImageWithFallback';

interface GameSwipeScreenProps {
  games: Game[];
  onComplete: (swipedGames: Array<{ game: Game; action: SwipeAction }>) => void;
}

export function GameSwipeScreen({ games, onComplete }: GameSwipeScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swipedGames, setSwipedGames] = useState<Array<{ game: Game; action: SwipeAction }>>([]);
  const [exitDirection, setExitDirection] = useState<'left' | 'right' | 'up' | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useTransform(x, [-300, 300], [-30, 30]);
  const opacity = useTransform(x, [-300, -150, 0, 150, 300], [0, 1, 1, 1, 0]);

  const currentGame = games[currentIndex];

  const handleSwipe = (action: SwipeAction) => {
    if (!currentGame) return;

    setSwipedGames([...swipedGames, { game: currentGame, action }]);

    if (action === 'buy') {
      setExitDirection('right');
    } else if (action === 'skip') {
      setExitDirection('left');
    } else {
      setExitDirection('up');
    }

    setTimeout(() => {
      if (currentIndex < games.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setExitDirection(null);
        x.set(0);
        y.set(0);
      } else {
        onComplete([...swipedGames, { game: currentGame, action }]);
      }
    }, 300);
  };

  const handleUndo = () => {
    if (swipedGames.length > 0) {
      const newSwipedGames = [...swipedGames];
      newSwipedGames.pop();
      setSwipedGames(newSwipedGames);
      setCurrentIndex(Math.max(0, currentIndex - 1));
      setExitDirection(null);
      x.set(0);
      y.set(0);
    }
  };

  const handleDragEnd = (event: any, info: any) => {
    const swipeThreshold = 100;
    const upThreshold = 100;

    // 우선순위: 위로 스와이프가 가장 명확한 경우 먼저 처리
    if (info.offset.y < -upThreshold && Math.abs(info.offset.y) > Math.abs(info.offset.x)) {
      handleSwipe('maybe');
    } else if (Math.abs(info.offset.x) > swipeThreshold) {
      if (info.offset.x > 0) {
        handleSwipe('buy');
      } else {
        handleSwipe('skip');
      }
    } else {
      x.set(0);
      y.set(0);
    }
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!currentGame) return;

      if (e.key === 'ArrowRight') {
        handleSwipe('buy');
      } else if (e.key === 'ArrowLeft') {
        handleSwipe('skip');
      } else if (e.key === 'ArrowUp') {
        handleSwipe('maybe');
      } else if (e.key === 'z' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        handleUndo();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentIndex, currentGame]);

  if (!currentGame) {
    return null;
  }

  const progress = ((currentIndex + 1) / games.length) * 100;

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-4 sm:p-8">
      <div className="w-full max-w-2xl mx-auto flex flex-col">
        {/* Progress Bar */}
        <div className="mb-8 sm:mb-10 flex-shrink-0">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600 text-sm sm:text-base">
              {currentIndex + 1} / {games.length}
            </span>
            <Button variant="ghost" size="sm" onClick={handleUndo} disabled={swipedGames.length === 0} className="gap-2">
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">되돌리기</span>
            </Button>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Card Stack */}
        <div className="relative h-[500px] sm:h-[600px] mb-6 sm:mb-8 flex-shrink-0">
          {/* Next Card Preview */}
          {currentIndex < games.length - 1 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[90%] sm:w-full max-w-md bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 sm:p-6 transform scale-95 opacity-50">
                <div className="aspect-[4/3] bg-gray-200 rounded-xl sm:rounded-2xl" />
              </div>
            </div>
          )}

          {/* Current Card */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center touch-none"
            style={{
              x: exitDirection === 'left' ? -400 : exitDirection === 'right' ? 400 : x,
              y: exitDirection === 'up' ? -400 : y,
              rotate,
              opacity: exitDirection ? 0 : opacity,
            }}
            drag
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            dragElastic={0.1}
            onDragEnd={handleDragEnd}
            animate={exitDirection ? { opacity: 0 } : {}}
            transition={{ duration: 0.3 }}
          >
            <div className="w-[90%] sm:w-full max-w-md bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">
              <div className="relative">
                <ImageWithFallback src={currentGame.image} alt={currentGame.title} className="w-full aspect-[4/3] object-cover" />

                {/* Swipe Indicators */}
                <motion.div
                  className="absolute top-4 sm:top-8 left-4 sm:left-8 bg-red-500 text-white px-3 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl rotate-[-20deg] border-2 sm:border-4 border-white text-sm sm:text-base pointer-events-none"
                  style={{ opacity: useTransform(x, [-150, 0], [1, 0]) }}
                >
                  말래
                </motion.div>
                <motion.div
                  className="absolute top-4 sm:top-8 right-4 sm:right-8 bg-green-500 text-white px-3 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl rotate-[20deg] border-2 sm:border-4 border-white text-sm sm:text-base pointer-events-none"
                  style={{ opacity: useTransform(x, [0, 150], [0, 1]) }}
                >
                  살래
                </motion.div>
                <motion.div
                  className="absolute top-4 sm:top-8 left-1/2 -translate-x-1/2 bg-yellow-500 text-white px-3 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl border-2 sm:border-4 border-white text-sm sm:text-base pointer-events-none"
                  style={{ opacity: useTransform(y, [-150, 0], [1, 0]) }}
                >
                  애매하긴 해
                </motion.div>
              </div>

              <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 sm:px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs sm:text-sm">{currentGame.genre}</span>
                  <span className="text-gray-500 text-xs sm:text-sm">{currentGame.releaseYear}</span>
                </div>
                <p className="text-gray-700 mt-2 sm:mt-3 text-sm sm:text-base">{currentGame.description}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 sm:gap-6 flex-shrink-0">
          <Button
            size="lg"
            variant="outline"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-red-500 text-red-500 hover:bg-red-50 hover:text-red-600"
            onClick={() => handleSwipe('skip')}
          >
            <X className="w-6 h-6 sm:w-8 sm:h-8" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-50 hover:text-yellow-600"
            onClick={() => handleSwipe('maybe')}
          >
            <HelpCircle className="w-6 h-6 sm:w-8 sm:h-8" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-green-500 text-green-500 hover:bg-green-50 hover:text-green-600"
            onClick={() => handleSwipe('buy')}
          >
            <Heart className="w-6 h-6 sm:w-8 sm:h-8" />
          </Button>
        </div>

        <div className="text-center mt-4 sm:mt-6 text-xs sm:text-sm text-gray-500 hidden sm:block flex-shrink-0">
          키보드: ← 말래 / ↑ 애매하긴 해 / → 살래 | Ctrl+Z 되돌리기
        </div>
        <div className="text-center mt-4 text-xs text-gray-500 sm:hidden flex-shrink-0">카드를 드래그하여 선택하세요</div>
      </div>
    </div>
  );
}
