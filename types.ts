export interface ExerciseStats {
  exerciseId: string;
  attempts: number;
  correctAttempt: number;
  timeSpent: number; // en milisegundos
  errors: number;
}

export interface LevelStats {
  levelId: number;
  totalExercises: number;
  completedExercises: number;
  totalErrors: number;
  totalTime: number; // en milisegundos
  exerciseStats: ExerciseStats[];
}

export interface ScoreMetrics {
  totalAttempts: number;
  totalErrors: number;
  errorPercentage: number;
  averageResponseTime: number; // en segundos
  score: number; // 0-100
  accuracy: number; // 0-100
}
