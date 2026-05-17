import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Lock } from 'lucide-react';
import { ACHIEVEMENTS, RARITY_COLORS, RARITY_BORDER } from '@/lib/achievements';
import type { AchievementId } from '@/lib/achievements';

interface AchievementBadgeProps {
  id: AchievementId;
  unlocked: boolean;
  progress?: { current: number; target: number; percentage: number };
  showAnimation?: boolean;
}

export default function AchievementBadge({
  id,
  unlocked,
  progress,
  showAnimation,
}: AchievementBadgeProps) {
  const achievement = ACHIEVEMENTS[id];
  const rarityGradient = RARITY_COLORS[achievement.rarity];
  const rarityBorder = RARITY_BORDER[achievement.rarity];

  return (
    <div className="relative">
      <Card
        className={`relative overflow-hidden border-2 transition-all duration-300 ${
          unlocked
            ? `bg-gradient-to-br ${rarityGradient} ${rarityBorder} shadow-lg ${
                showAnimation ? 'animate-pulse' : ''
              }`
            : 'bg-gray-900/50 border-gray-700 opacity-50'
        }`}
      >
        <div className="p-4 flex flex-col items-center justify-center h-full">
          {/* Icon */}
          <div className={`text-4xl mb-2 ${unlocked ? 'drop-shadow-lg' : 'grayscale'}`}>
            {achievement.icon}
          </div>

          {/* Lock Icon for Locked Achievements */}
          {!unlocked && (
            <div className="absolute top-1 right-1 bg-gray-800 rounded-full p-1">
              <Lock className="w-3 h-3 text-gray-400" />
            </div>
          )}

          {/* Title */}
          <h3
            className={`text-xs font-bold text-center mb-1 ${
              unlocked ? 'text-white' : 'text-gray-400'
            }`}
          >
            {achievement.title}
          </h3>

          {/* Rarity Badge */}
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
              unlocked
                ? 'bg-white/20 text-white'
                : 'bg-gray-800 text-gray-500'
            }`}
          >
            {achievement.rarity.charAt(0).toUpperCase() + achievement.rarity.slice(1)}
          </span>

          {/* Progress Bar */}
          {!unlocked && progress && progress.target > 1 && (
            <div className="w-full mt-3 space-y-1">
              <div className="flex justify-between text-xs text-gray-300">
                <span>Progreso</span>
                <span>
                  {progress.current}/{progress.target}
                </span>
              </div>
              <Progress
                value={Math.min(progress.percentage, 100)}
                className="h-1.5"
              />
            </div>
          )}

          {/* Unlocked Badge */}
          {unlocked && (
            <div className="absolute top-1 right-1 bg-white/20 rounded-full p-1">
              <span className="text-lg">✓</span>
            </div>
          )}
        </div>
      </Card>

      {/* Tooltip */}
      <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity z-50 pointer-events-none">
        {achievement.description}
      </div>
    </div>
  );
}
