export type AchievementId = 
  | 'perfect_score'
  | 'speed_demon'
  | 'accuracy_master'
  | 'first_level'
  | 'all_levels'
  | 'consistent_learner'
  | 'lightning_fast'
  | 'zero_errors'
  | 'level_champion'
  | 'polyglot';

export interface Achievement {
  id: AchievementId;
  title: string;
  description: string;
  icon: string; // emoji o nombre de icono
  color: string; // clase de color Tailwind
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  condition: string; // descripción de cómo obtenerlo
}

export interface UnlockedAchievement {
  id: AchievementId;
  unlockedAt: number; // timestamp
  levelId?: number;
}

export const ACHIEVEMENTS: Record<AchievementId, Achievement> = {
  perfect_score: {
    id: 'perfect_score',
    title: 'Perfección Andina',
    description: 'Obtén 100 puntos en un nivel',
    icon: '⭐',
    color: 'text-yellow-500',
    rarity: 'epic',
    condition: 'Puntuación = 100',
  },
  speed_demon: {
    id: 'speed_demon',
    title: 'Rayo Quechua',
    description: 'Completa un nivel con tiempo promedio menor a 3 segundos',
    icon: '⚡',
    color: 'text-blue-500',
    rarity: 'rare',
    condition: 'Tiempo promedio < 3s',
  },
  accuracy_master: {
    id: 'accuracy_master',
    title: 'Maestro de Precisión',
    description: 'Completa un nivel sin errores',
    icon: '🎯',
    color: 'text-green-500',
    rarity: 'rare',
    condition: '0% de errores',
  },
  first_level: {
    id: 'first_level',
    title: 'Primer Paso',
    description: 'Completa el primer nivel',
    icon: '👣',
    color: 'text-amber-600',
    rarity: 'common',
    condition: 'Completar Nivel 1',
  },
  all_levels: {
    id: 'all_levels',
    title: 'Maestro Quechua',
    description: 'Completa todos los 5 niveles',
    icon: '👑',
    color: 'text-purple-500',
    rarity: 'legendary',
    condition: 'Completar todos los niveles',
  },
  consistent_learner: {
    id: 'consistent_learner',
    title: 'Aprendiz Constante',
    description: 'Completa 3 niveles con puntuación mayor a 80',
    icon: '📚',
    color: 'text-indigo-500',
    rarity: 'uncommon',
    condition: '3 niveles con score > 80',
  },
  lightning_fast: {
    id: 'lightning_fast',
    title: 'Velocidad del Rayo',
    description: 'Completa un ejercicio en menos de 2 segundos',
    icon: '🔥',
    color: 'text-red-500',
    rarity: 'rare',
    condition: 'Ejercicio < 2s',
  },
  zero_errors: {
    id: 'zero_errors',
    title: 'Impecable',
    description: 'Completa 2 niveles sin cometer errores',
    icon: '✨',
    color: 'text-cyan-400',
    rarity: 'epic',
    condition: '2 niveles sin errores',
  },
  level_champion: {
    id: 'level_champion',
    title: 'Campeón de Nivel',
    description: 'Obtén 90+ puntos en todos los niveles',
    icon: '🏆',
    color: 'text-orange-500',
    rarity: 'legendary',
    condition: 'Todos los niveles > 90',
  },
  polyglot: {
    id: 'polyglot',
    title: 'Poliglota Andino',
    description: 'Completa 50 ejercicios correctamente',
    icon: '🌍',
    color: 'text-teal-500',
    rarity: 'epic',
    condition: '50 ejercicios correctos',
  },
};

export const RARITY_COLORS: Record<string, string> = {
  common: 'from-gray-400 to-gray-600',
  uncommon: 'from-green-400 to-green-600',
  rare: 'from-blue-400 to-blue-600',
  epic: 'from-purple-400 to-purple-600',
  legendary: 'from-yellow-400 to-yellow-600',
};

export const RARITY_BORDER: Record<string, string> = {
  common: 'border-gray-500',
  uncommon: 'border-green-500',
  rare: 'border-blue-500',
  epic: 'border-purple-500',
  legendary: 'border-yellow-500',
};
