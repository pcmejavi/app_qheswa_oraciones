import type { ScoreMetrics, ExerciseStats } from './types';
import type { AchievementId, UnlockedAchievement } from './achievements';

export interface AchievementContext {
  levelId: number;
  metrics: ScoreMetrics;
  exerciseStats: ExerciseStats[];
  completedLevels: number[];
  allLevelScores: Record<number, number>; // levelId -> score
  totalCorrectExercises: number;
  levelsWithoutErrors: number[];
}

export function detectNewAchievements(
  context: AchievementContext,
  previousAchievements: UnlockedAchievement[]
): AchievementId[] {
  const newAchievements: AchievementId[] = [];
  const achievementIds = new Set(previousAchievements.map(a => a.id));

  // Perfect Score: 100 puntos en un nivel
  if (context.metrics.score === 100 && !achievementIds.has('perfect_score')) {
    newAchievements.push('perfect_score');
  }

  // Speed Demon: tiempo promedio < 3 segundos
  if (context.metrics.averageResponseTime < 3 && !achievementIds.has('speed_demon')) {
    newAchievements.push('speed_demon');
  }

  // Accuracy Master: 0% de errores
  if (context.metrics.errorPercentage === 0 && !achievementIds.has('accuracy_master')) {
    newAchievements.push('accuracy_master');
  }

  // First Level: completar el primer nivel
  if (context.levelId === 1 && !achievementIds.has('first_level')) {
    newAchievements.push('first_level');
  }

  // All Levels: completar todos los 5 niveles
  if (
    context.completedLevels.length === 5 &&
    !achievementIds.has('all_levels')
  ) {
    newAchievements.push('all_levels');
  }

  // Consistent Learner: 3 niveles con puntuación > 80
  if (!achievementIds.has('consistent_learner')) {
    const levelsAbove80 = Object.values(context.allLevelScores).filter(
      score => score > 80
    ).length;
    if (levelsAbove80 >= 3) {
      newAchievements.push('consistent_learner');
    }
  }

  // Lightning Fast: ejercicio completado en < 2 segundos
  if (!achievementIds.has('lightning_fast')) {
    const hasQuickExercise = context.exerciseStats.some(
      stat => stat.timeSpent < 2000
    );
    if (hasQuickExercise) {
      newAchievements.push('lightning_fast');
    }
  }

  // Zero Errors: 2 niveles sin errores
  if (!achievementIds.has('zero_errors')) {
    if (context.levelsWithoutErrors.length >= 2) {
      newAchievements.push('zero_errors');
    }
  }

  // Level Champion: todos los niveles > 90
  if (!achievementIds.has('level_champion')) {
    const allAbove90 = context.completedLevels.length === 5 &&
      Object.values(context.allLevelScores).every(score => score > 90);
    if (allAbove90) {
      newAchievements.push('level_champion');
    }
  }

  // Polyglot: 50 ejercicios correctos
  if (context.totalCorrectExercises >= 50 && !achievementIds.has('polyglot')) {
    newAchievements.push('polyglot');
  }

  return newAchievements;
}

export function getAchievementProgress(
  context: AchievementContext,
  achievementId: string
): { current: number; target: number; percentage: number } {
  switch (achievementId) {
    case 'consistent_learner': {
      const levelsAbove80 = Object.values(context.allLevelScores).filter(
        score => score > 80
      ).length;
      return { current: levelsAbove80, target: 3, percentage: (levelsAbove80 / 3) * 100 };
    }
    case 'zero_errors': {
      const count = context.levelsWithoutErrors.length;
      return { current: count, target: 2, percentage: (count / 2) * 100 };
    }
    case 'level_champion': {
      const count = Object.values(context.allLevelScores).filter(
        score => score > 90
      ).length;
      return { current: count, target: 5, percentage: (count / 5) * 100 };
    }
    case 'polyglot': {
      return {
        current: context.totalCorrectExercises,
        target: 50,
        percentage: (context.totalCorrectExercises / 50) * 100,
      };
    }
    case 'all_levels': {
      return {
        current: context.completedLevels.length,
        target: 5,
        percentage: (context.completedLevels.length / 5) * 100,
      };
    }
    default:
      return { current: 0, target: 1, percentage: 0 };
  }
}
