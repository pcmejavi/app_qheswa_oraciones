import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trophy, Zap, Target } from 'lucide-react';
import AchievementBadge from './AchievementBadge';
import { ACHIEVEMENTS } from '@/lib/achievements';
import { getAchievementProgress } from '@/lib/achievementDetector';
import type { UnlockedAchievement, AchievementId } from '@/lib/achievements';
import type { AchievementContext } from '@/lib/achievementDetector';

interface AchievementsPanelProps {
  unlockedAchievements: UnlockedAchievement[];
  context: AchievementContext;
  newAchievements?: AchievementId[];
}

export default function AchievementsPanel({
  unlockedAchievements,
  context,
  newAchievements = [],
}: AchievementsPanelProps) {
  const unlockedIds = new Set(unlockedAchievements.map(a => a.id));
  const allAchievementIds = Object.keys(ACHIEVEMENTS) as AchievementId[];

  const unlockedCount = unlockedAchievements.length;
  const totalCount = allAchievementIds.length;
  const completionPercentage = (unlockedCount / totalCount) * 100;

  // Categorize achievements
  const epicAndLegendary = allAchievementIds.filter(
    id => ACHIEVEMENTS[id].rarity === 'epic' || ACHIEVEMENTS[id].rarity === 'legendary'
  );
  const rareAndUncommon = allAchievementIds.filter(
    id => ACHIEVEMENTS[id].rarity === 'rare' || ACHIEVEMENTS[id].rarity === 'uncommon'
  );
  const common = allAchievementIds.filter(
    id => ACHIEVEMENTS[id].rarity === 'common'
  );

  const renderAchievementGrid = (ids: AchievementId[]) => (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {ids.map(id => {
        const unlocked = unlockedIds.has(id);
        const isNew = newAchievements.includes(id);
        const progress = !unlocked ? getAchievementProgress(context, id) : undefined;

        return (
          <div key={id} className={isNew ? 'animate-bounce' : ''}>
            <AchievementBadge
              id={id}
              unlocked={unlocked}
              progress={progress}
              showAnimation={isNew}
            />
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Trophy className="w-8 h-8 text-primary" />
              <div>
                <CardTitle className="text-2xl">Tus Logros</CardTitle>
                <CardDescription>
                  {unlockedCount} de {totalCount} logros desbloqueados
                </CardDescription>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-primary">
                {Math.round(completionPercentage)}%
              </p>
              <p className="text-xs text-muted-foreground">Completado</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="w-full bg-border rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-primary to-accent h-full transition-all duration-500"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* New Achievements Notification */}
      {newAchievements.length > 0 && (
        <Card className="border-accent/50 bg-accent/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-accent">
              <Zap className="w-5 h-5" />
              ¡Nuevos Logros Desbloqueados!
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {newAchievements.map(id => (
                <div key={id} className="animate-bounce">
                  <AchievementBadge id={id} unlocked={true} showAnimation={true} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Achievements by Rarity */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">Todos ({totalCount})</TabsTrigger>
          <TabsTrigger value="legendary" className="text-yellow-600">
            Legendarios ({epicAndLegendary.length})
          </TabsTrigger>
          <TabsTrigger value="rare" className="text-blue-600">
            Raros ({rareAndUncommon.length})
          </TabsTrigger>
          <TabsTrigger value="common" className="text-gray-600">
            Comunes ({common.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          {renderAchievementGrid(allAchievementIds)}
        </TabsContent>

        <TabsContent value="legendary" className="mt-6">
          {renderAchievementGrid(epicAndLegendary)}
        </TabsContent>

        <TabsContent value="rare" className="mt-6">
          {renderAchievementGrid(rareAndUncommon)}
        </TabsContent>

        <TabsContent value="common" className="mt-6">
          {renderAchievementGrid(common)}
        </TabsContent>
      </Tabs>

      {/* Achievement Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Próximos Logros
          </CardTitle>
          <CardDescription>
            Objetivos para desbloquear tus próximas medallas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {allAchievementIds
              .filter(id => !unlockedIds.has(id))
              .slice(0, 3)
              .map(id => {
                const achievement = ACHIEVEMENTS[id];
                const progress = getAchievementProgress(context, id);

                return (
                  <div key={id} className="border border-border rounded-lg p-3">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold">{achievement.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {achievement.description}
                        </p>
                      </div>
                      <span className="text-2xl">{achievement.icon}</span>
                    </div>
                    {progress.target > 1 && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Progreso</span>
                          <span>
                            {progress.current}/{progress.target}
                          </span>
                        </div>
                        <div className="w-full bg-border rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-primary h-full transition-all duration-300"
                            style={{ width: `${Math.min(progress.percentage, 100)}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
