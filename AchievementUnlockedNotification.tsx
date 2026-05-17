import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { ACHIEVEMENTS, RARITY_COLORS, RARITY_BORDER } from '@/lib/achievements';
import type { AchievementId } from '@/lib/achievements';

interface AchievementUnlockedNotificationProps {
  achievementId: AchievementId;
  onDismiss?: () => void;
  autoHideDuration?: number;
}

export default function AchievementUnlockedNotification({
  achievementId,
  onDismiss,
  autoHideDuration = 5000,
}: AchievementUnlockedNotificationProps) {
  const [isVisible, setIsVisible] = useState(true);
  const achievement = ACHIEVEMENTS[achievementId];
  const rarityGradient = RARITY_COLORS[achievement.rarity];
  const rarityBorder = RARITY_BORDER[achievement.rarity];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onDismiss?.();
    }, autoHideDuration);

    return () => clearTimeout(timer);
  }, [autoHideDuration, onDismiss]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-5 duration-300">
      <Card
        className={`relative overflow-hidden border-2 bg-gradient-to-br ${rarityGradient} ${rarityBorder} shadow-2xl max-w-sm`}
      >
        <div className="p-6">
          {/* Confetti effect background */}
          <div className="absolute inset-0 opacity-20">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animation: `float ${2 + Math.random() * 2}s ease-in-out infinite`,
                }}
              >
                ✨
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="relative z-10 text-center">
            <div className="text-6xl mb-3 animate-bounce drop-shadow-lg">
              {achievement.icon}
            </div>

            <h3 className="text-xl font-bold text-white mb-1">
              ¡Logro Desbloqueado!
            </h3>

            <p className="text-lg font-semibold text-white mb-2">
              {achievement.title}
            </p>

            <p className="text-sm text-white/90 mb-3">
              {achievement.description}
            </p>

            <div className="flex items-center justify-center gap-2">
              <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                {achievement.rarity.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Progress bar animation */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
            <div
              className="h-full bg-white/40 animate-shrink"
              style={{
                animation: `shrink ${autoHideDuration}ms linear forwards`,
              }}
            />
          </div>
        </div>
      </Card>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
}
