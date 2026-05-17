import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle2, XCircle, Lightbulb } from 'lucide-react';
import { exercises } from '@/lib/exercises';
import LevelResults from './LevelResults';
import type { ExerciseStats, ScoreMetrics } from '@/lib/types';

interface ExerciseLevelProps {
  level: number;
  onComplete: () => void;
  onLevelComplete?: (levelId: number, score: number, errorPercentage: number, correctExercises: number) => void;
}

export default function ExerciseLevel({ level, onComplete, onLevelComplete }: ExerciseLevelProps) {
  const levelExercises = exercises[level as keyof typeof exercises] || [];
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });
  const [showHint, setShowHint] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [exerciseStats, setExerciseStats] = useState<ExerciseStats[]>([]);
  const [currentExerciseStartTime, setCurrentExerciseStartTime] = useState<number>(Date.now());
  const [currentExerciseAttempts, setCurrentExerciseAttempts] = useState(0);
  const [currentExerciseErrors, setCurrentExerciseErrors] = useState(0);

  const currentExercise = levelExercises[currentExerciseIndex];

  useEffect(() => {
    // Reiniciar el estado cuando se cambia de nivel
    setCurrentExerciseIndex(0);
    setInputValue('');
    setFeedback({ type: null, message: '' });
    setShowHint(false);
    setCompletedCount(0);
    setShowResults(false);
    setExerciseStats([]);
    setCurrentExerciseStartTime(Date.now());
    setCurrentExerciseAttempts(0);
    setCurrentExerciseErrors(0);
  }, [level]);

  useEffect(() => {
    // Iniciar el temporizador cuando se carga un nuevo ejercicio
    setCurrentExerciseStartTime(Date.now());
    setCurrentExerciseAttempts(0);
    setCurrentExerciseErrors(0);
  }, [currentExerciseIndex]);

  const handleSubmitAnswer = (answer: string) => {
    if (!answer.trim()) {
      setFeedback({
        type: 'error',
        message: 'Por favor, escribe una respuesta antes de verificar.',
      });
      return;
    }

    setCurrentExerciseAttempts(currentExerciseAttempts + 1);
    const isCorrect = answer.toLowerCase().trim() === currentExercise.answer.toLowerCase().trim();

    if (isCorrect) {
      setFeedback({
        type: 'success',
        message: '¡Correcto! Excelente trabajo.',
      });
      setCompletedCount(completedCount + 1);

      setTimeout(() => {
        if (currentExerciseIndex < levelExercises.length - 1) {
          // Guardar estadísticas del ejercicio actual
          const timeSpent = Date.now() - currentExerciseStartTime;
          const newStat: ExerciseStats = {
            exerciseId: currentExercise.id,
            attempts: currentExerciseAttempts + 1,
            correctAttempt: currentExerciseAttempts + 1,
            timeSpent,
            errors: currentExerciseErrors,
          };
          setExerciseStats([...exerciseStats, newStat]);

          setCurrentExerciseIndex(currentExerciseIndex + 1);
          setInputValue('');
          setFeedback({ type: null, message: '' });
          setShowHint(false);
        } else {
          // Último ejercicio completado
          const timeSpent = Date.now() - currentExerciseStartTime;
          const newStat: ExerciseStats = {
            exerciseId: currentExercise.id,
            attempts: currentExerciseAttempts + 1,
            correctAttempt: currentExerciseAttempts + 1,
            timeSpent,
            errors: currentExerciseErrors,
          };
          const finalStats = [...exerciseStats, newStat];
          setExerciseStats(finalStats);
          setShowResults(true);
          onComplete();
        }
      }, 1500);
    } else {
      setCurrentExerciseErrors(currentExerciseErrors + 1);
      setFeedback({
        type: 'error',
        message: `Intenta de nuevo. Pista: ${currentExercise.hint}`,
      });
    }
  };

  const handleRestart = () => {
    setCurrentExerciseIndex(0);
    setInputValue('');
    setFeedback({ type: null, message: '' });
    setShowHint(false);
    setCompletedCount(0);
    setShowResults(false);
    setExerciseStats([]);
    setCurrentExerciseStartTime(Date.now());
    setCurrentExerciseAttempts(0);
    setCurrentExerciseErrors(0);
  };

  const calculateMetrics = (): ScoreMetrics => {
    const totalErrors = exerciseStats.reduce((sum, stat) => sum + stat.errors, 0);
    const totalAttempts = exerciseStats.reduce((sum, stat) => sum + stat.attempts, 0);
    const totalTime = exerciseStats.reduce((sum, stat) => sum + stat.timeSpent, 0);
    const averageResponseTime = totalTime / (totalAttempts * 1000);
    const errorPercentage = (totalErrors / totalAttempts) * 100;
    const accuracy = 100 - errorPercentage;

    // Calcular puntuación (0-100)
    // 60% por precisión, 40% por velocidad
    const accuracyScore = accuracy * 0.6;
    const speedScore = Math.max(0, (10 - averageResponseTime) / 10 * 100) * 0.4; // Penaliza si tarda más de 10s
    const score = Math.max(0, Math.min(100, accuracyScore + speedScore));

    return {
      totalAttempts,
      totalErrors,
      errorPercentage,
      averageResponseTime,
      score,
      accuracy,
    };
  };

  if (!currentExercise) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">No hay ejercicios disponibles para este nivel.</p>
        </CardContent>
      </Card>
    );
  }

  if (showResults) {
    const metrics = calculateMetrics();
    const correctExercises = exerciseStats.filter(stat => stat.errors === 0).length;
    
    // Llamar al callback cuando se completa el nivel
    if (onLevelComplete) {
      onLevelComplete(level, metrics.score, metrics.errorPercentage, correctExercises);
    }
    
    return (
      <LevelResults
        levelId={level}
        metrics={metrics}
        exerciseStats={exerciseStats}
        onRestart={handleRestart}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">
            Ejercicio {currentExerciseIndex + 1} de {levelExercises.length}
          </span>
          <span className="text-sm text-accent font-semibold">
            {completedCount} correctos
          </span>
        </div>
        <div className="w-full bg-border rounded-full h-2">
          <div
            className="bg-primary h-full rounded-full transition-all duration-300"
            style={{ width: `${((currentExerciseIndex + 1) / levelExercises.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Exercise Card */}
      <Card className="border-2 border-primary/20">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
          <CardTitle className="text-xl">{currentExercise.title}</CardTitle>
          <CardDescription className="text-base">{currentExercise.description}</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {/* Exercise Content */}
          <div className="space-y-6">
            {/* Quechua Instruction */}
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-2">Construye la oración:</p>
              <p className="text-lg font-mono text-foreground">{currentExercise.quechua}</p>
            </div>

            {/* Answer Input */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Tu respuesta (traducción al español):</label>
              <div className="flex gap-2">
                <Input
                  placeholder="Escribe la traducción..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleSubmitAnswer(inputValue);
                    }
                  }}
                  className="text-base"
                  disabled={feedback.type === 'success'}
                />
                <Button
                  onClick={() => handleSubmitAnswer(inputValue)}
                  className="bg-primary hover:bg-primary/90"
                  disabled={feedback.type === 'success'}
                >
                  Verificar
                </Button>
              </div>
            </div>

            {/* Hint Button */}
            {!showHint && feedback.type !== 'success' && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowHint(true)}
                className="w-full flex items-center gap-2"
              >
                <Lightbulb className="w-4 h-4" />
                Mostrar pista
              </Button>
            )}

            {/* Hint Display */}
            {showHint && (
              <div className="bg-accent/10 border border-accent/30 rounded-lg p-3">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">Pista:</span> {currentExercise.hint}
                </p>
              </div>
            )}

            {/* Feedback */}
            {feedback.type && (
              <div
                className={`rounded-lg p-4 flex items-start gap-3 ${
                  feedback.type === 'success'
                    ? 'bg-accent/10 border border-accent/30'
                    : 'bg-destructive/10 border border-destructive/30'
                }`}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                )}
                <p
                  className={`text-sm ${
                    feedback.type === 'success' ? 'text-accent' : 'text-destructive'
                  }`}
                >
                  {feedback.message}
                </p>
              </div>
            )}

            {/* Correct Answer Display */}
            {feedback.type === 'success' && (
              <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">Respuesta correcta:</span> {currentExercise.answer}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex gap-3 justify-between">
        <Button
          variant="outline"
          onClick={() => {
            if (currentExerciseIndex > 0) {
              setCurrentExerciseIndex(currentExerciseIndex - 1);
              setInputValue('');
              setFeedback({ type: null, message: '' });
              setShowHint(false);
            }
          }}
          disabled={currentExerciseIndex === 0}
        >
          Anterior
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            if (currentExerciseIndex < levelExercises.length - 1) {
              setCurrentExerciseIndex(currentExerciseIndex + 1);
              setInputValue('');
              setFeedback({ type: null, message: '' });
              setShowHint(false);
            }
          }}
          disabled={currentExerciseIndex === levelExercises.length - 1}
        >
          Siguiente
        </Button>
      </div>
    </div>
  );
}
