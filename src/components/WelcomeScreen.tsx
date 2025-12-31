import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Gamepad2 } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: (nickname: string) => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [nickname, setNickname] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nickname.trim()) {
      onStart(nickname.trim());
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-gradient-to-br from-purple-500 to-blue-500 p-4 rounded-2xl">
              <Gamepad2 className="w-12 h-12 text-white" />
            </div>
          </div>

          <h1 className="text-gray-900">살겨말겨</h1>

          <div>
            <p className="text-gray-600">카드를 스와이프하며 당신의 취향에 맞는 게임을 찾아보세요.</p>
            <p className="text-gray-600">왼쪽으로 스와이프하면 말래!, 오른쪽은 살래!, 위쪽은 고민중!</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="nickname" className="text-gray-700 block">
              닉네임
            </label>
            <Input
              id="nickname"
              type="text"
              placeholder="닉네임을 입력하세요"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              maxLength={20}
              className="w-full"
              autoFocus
            />
          </div>

          <Button
            type="submit"
            disabled={!nickname.trim()}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
            size="lg"
          >
            시작하기
          </Button>
        </form>

        <div className="pt-6 border-t border-gray-200">
          <div className="space-y-2 text-center">
            <p className="text-gray-500 text-sm">💡 PC에서는 키보드 단축키를 사용할 수 있어요</p>
            <div className="flex justify-center gap-4 text-xs text-gray-400">
              <span>← 말래!</span>
              <span>→ 패스</span>
              <span>↑ 고민</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
