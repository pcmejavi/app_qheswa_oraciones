import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle2, BookOpen, Zap, RotateCcw, Trophy } from 'lucide-react';
import ExerciseLevel from '@/components/ExerciseLevel';
import ReferenceGuide from '@/components/ReferenceGuide';
import AchievementsPanel from '@/components/AchievementsPanel';
import AchievementUnlockedNotification from '@/components/AchievementUnlockedNotification';
import type { UnlockedAchievement, AchievementId } from '@/lib/achievements';
import type { AchievementContext } from '@/lib/achievementDetector';

export default function Home() {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);
  const [resetKey, setResetKey] = useState(0);
  const [unlockedAchievements, setUnlockedAchievements] = useState<UnlockedAchievement[]>([]);
  const [levelScores, setLevelScores] = useState<Record<number, number>>({});
  const [levelsWithoutErrors, setLevelsWithoutErrors] = useState<number[]>([]);
  const [totalCorrectExercises, setTotalCorrectExercises] = useState(0);
  const [newAchievements, setNewAchievements] = useState<AchievementId[]>([]);
  const [notificationQueue, setNotificationQueue] = useState<AchievementId[]>([]);

  const levels = [
    { id: 1, title: 'Sustantivo + Verbo', description: 'Aprende la estructura básica' },
    { id: 2, title: 'Objeto Directo (-ta)', description: 'Marca el objeto en la oración' },
    { id: 3, title: 'Sufijos Posesivos', description: 'Indica pertenencia' },
    { id: 4, title: 'Tiempos Verbales', description: 'Pasado y futuro simple' },
    { id: 5, title: 'Sufijos Validadores', description: 'Énfasis y validación' },
  ];

  const handleExerciseComplete = (levelId: number) => {
    if (!completedExercises.includes(levelId)) {
      setCompletedExercises([...completedExercises, levelId]);
    }
  };

  const handleLevelComplete = (levelId: number, score: number, errorPercentage: number, correctExercises: number) => {
    // Actualizar puntuación del nivel
    setLevelScores(prev => ({ ...prev, [levelId]: score }));

    // Actualizar total de ejercicios correctos
    setTotalCorrectExercises(prev => prev + correctExercises);

    // Rastrear niveles sin errores
    if (errorPercentage === 0) {
      if (!levelsWithoutErrors.includes(levelId)) {
        setLevelsWithoutErrors(prev => [...prev, levelId]);
      }
    }

    // Detectar nuevos logros
    const context: AchievementContext = {
      levelId,
      metrics: {
        totalAttempts: 0,
        totalErrors: 0,
        errorPercentage,
        averageResponseTime: 0,
        score,
        accuracy: 100 - errorPercentage,
      },
      exerciseStats: [],
      completedLevels: [...completedExercises, levelId],
      allLevelScores: { ...levelScores, [levelId]: score },
      totalCorrectExercises: totalCorrectExercises + correctExercises,
      levelsWithoutErrors: errorPercentage === 0 ? [...levelsWithoutErrors, levelId] : levelsWithoutErrors,
    };

    // Importar la función de detección de logros
    import('@/lib/achievementDetector').then(({ detectNewAchievements }) => {
      const detected = detectNewAchievements(context, unlockedAchievements);
      
      if (detected.length > 0) {
        const newUnlocked = detected.map(id => ({
          id,
          unlockedAt: Date.now(),
          levelId,
        }));
        
        setUnlockedAchievements(prev => [...prev, ...newUnlocked]);
        setNewAchievements(detected);
        setNotificationQueue(detected);
      }
    });
  };

  const handleResetGame = () => {
    setCurrentLevel(1);
    setCompletedExercises([]);
    setResetKey(resetKey + 1);
    setLevelScores({});
    setLevelsWithoutErrors([]);
    setTotalCorrectExercises(0);
    setNewAchievements([]);
  };

  const handleNotificationDismiss = () => {
    setNotificationQueue(prev => prev.slice(1));
  };

  // Limpiar nuevos logros después de mostrarlos
  useEffect(() => {
    if (newAchievements.length > 0 && notificationQueue.length === 0) {
      const timer = setTimeout(() => {
        setNewAchievements([]);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [newAchievements, notificationQueue]);

  const achievementContext: AchievementContext = {
    levelId: currentLevel,
    metrics: {
      totalAttempts: 0,
      totalErrors: 0,
      errorPercentage: 0,
      averageResponseTime: 0,
      score: levelScores[currentLevel] || 0,
      accuracy: 100,
    },
    exerciseStats: [],
    completedLevels: completedExercises,
    allLevelScores: levelScores,
    totalCorrectExercises,
    levelsWithoutErrors,
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold text-foreground">
                Qheswa Simi Yachay
              </h1>
            </div>
            <div className="flex items-center gap-3">
              {unlockedAchievements.length > 0 && (
                <div className="flex items-center gap-2 bg-accent/10 px-3 py-2 rounded-lg">
                  <Trophy className="w-5 h-5 text-accent" />
                  <span className="text-sm font-semibold text-accent">
                    {unlockedAchievements.length} logros
                  </span>
                </div>
              )}
              {completedExercises.length > 0 && (
                <Button
                  variant="outline"
                  onClick={handleResetGame}
                  className="flex items-center gap-2 text-destructive hover:text-destructive"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reiniciar Todo
                </Button>
              )}
            </div>
          </div>
          <p className="text-lg text-muted-foreground mt-2">
            Plataforma Interactiva de Práctica de Quechua Cusqueño
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="exercises" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="exercises" className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Ejercicios
            </TabsTrigger>
            <TabsTrigger value="achievements" className="flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              Logros
            </TabsTrigger>
            <TabsTrigger value="reference" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Referencia
            </TabsTrigger>
          </TabsList>

          {/* Exercises Tab */}
          <TabsContent value="exercises" className="space-y-6">
            {/* Progress Overview */}
            <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
              <CardHeader>
                <CardTitle className="text-2xl">Tu Progreso</CardTitle>
                <CardDescription>
                  {completedExercises.length} de {levels.length} niveles completados
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="w-full bg-border rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-primary to-accent h-full transition-all duration-500"
                    style={{ width: `${(completedExercises.length / levels.length) * 100}%` }}
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-3">
                  {completedExercises.length === levels.length
                    ? '¡Anchatapuni kusikuni! ¡Felicidades, completaste todos los niveles!'
                    : `Continúa con el siguiente nivel para mejorar tu quechua.`}
                </p>
              </CardContent>
            </Card>

            {/* Level Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
              {levels.map((level) => {
                const isCompleted = completedExercises.includes(level.id);
                const isCurrent = currentLevel === level.id;
                const score = levelScores[level.id];

                return (
                  <button
                    key={level.id}
                    onClick={() => setCurrentLevel(level.id)}
                    className={`relative p-4 rounded-lg border-2 transition-all duration-300 text-left group ${
                      isCurrent
                        ? 'border-primary bg-primary/10 shadow-lg'
                        : isCompleted
                          ? 'border-accent bg-accent/5 hover:border-accent/60'
                          : 'border-border bg-card hover:border-primary/30'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-sm font-semibold text-primary">Nivel {level.id}</span>
                      {isCompleted && <CheckCircle2 className="w-5 h-5 text-accent" />}
                    </div>
                    <h3 className="font-bold text-sm mb-1">{level.title}</h3>
                    <p className="text-xs text-muted-foreground">{level.description}</p>
                    {score !== undefined && (
                      <p className="text-xs font-semibold text-primary mt-2">
                        Puntuación: {Math.round(score)}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Exercise Content */}
            <ExerciseLevel
              key={resetKey}
              level={currentLevel}
              onComplete={() => handleExerciseComplete(currentLevel)}
              onLevelComplete={handleLevelComplete}
            />
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <AchievementsPanel
              unlockedAchievements={unlockedAchievements}
              context={achievementContext}
              newAchievements={newAchievements}
            />
          </TabsContent>

          {/* Reference Tab */}
          <TabsContent value="reference">
            <ReferenceGuide />
          </TabsContent>
        </Tabs>
      </main>

      {/* Achievement Notifications */}
      {notificationQueue.length > 0 && (
        <AchievementUnlockedNotification
          achievementId={notificationQueue[0]}
          onDismiss={handleNotificationDismiss}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            Diseñado con respeto por la lengua quechua cusqueña.
            <br />
            Basado en materiales de la UNSAAC - Instituto de Idiomas
          </p>
        </div>
      </footer>
    </div>
  );
}
