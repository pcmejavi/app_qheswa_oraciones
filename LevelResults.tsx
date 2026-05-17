import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Trophy, RotateCcw, TrendingUp } from 'lucide-react';
import type { ScoreMetrics, ExerciseStats } from '@/lib/types';

interface LevelResultsProps {
  levelId: number;
  metrics: ScoreMetrics;
  exerciseStats: ExerciseStats[];
  onRestart: () => void;
  onNextLevel?: () => void;
}

export default function LevelResults({
  levelId,
  metrics,
  exerciseStats,
  onRestart,
  onNextLevel,
}: LevelResultsProps) {
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-accent';
    if (score >= 75) return 'text-primary';
    if (score >= 60) return 'text-orange-600';
    return 'text-destructive';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 90) return 'bg-accent/10 border-accent/30';
    if (score >= 75) return 'bg-primary/10 border-primary/30';
    if (score >= 60) return 'bg-orange-100/50 border-orange-300/50';
    return 'bg-destructive/10 border-destructive/30';
  };

  return (
    <div className="space-y-6">
      {/* Main Score Card */}
      <Card className={`border-2 ${getScoreBgColor(metrics.score)}`}>
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Trophy className={`w-16 h-16 ${getScoreColor(metrics.score)}`} />
          </div>
          <CardTitle className="text-3xl">¡Nivel Completado!</CardTitle>
          <CardDescription>Nivel {levelId} de 5</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Score Display */}
            <div className="text-center">
              <p className={`text-6xl font-bold ${getScoreColor(metrics.score)}`}>
                {Math.round(metrics.score)}
              </p>
              <p className="text-sm text-muted-foreground mt-2">Puntuación Final</p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Precisión</span>
                <span className="text-muted-foreground">{Math.round(metrics.accuracy)}%</span>
              </div>
              <Progress value={metrics.accuracy} className="h-3" />
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card rounded-lg p-4 border border-border">
                <p className="text-xs text-muted-foreground mb-1">Errores</p>
                <p className="text-2xl font-bold text-destructive">{metrics.totalErrors}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {metrics.errorPercentage.toFixed(1)}% de error
                </p>
              </div>

              <div className="bg-card rounded-lg p-4 border border-border">
                <p className="text-xs text-muted-foreground mb-1">Tiempo Promedio</p>
                <p className="text-2xl font-bold text-primary">
                  {metrics.averageResponseTime.toFixed(1)}s
                </p>
                <p className="text-xs text-muted-foreground mt-1">por respuesta</p>
              </div>

              <div className="bg-card rounded-lg p-4 border border-border">
                <p className="text-xs text-muted-foreground mb-1">Intentos Totales</p>
                <p className="text-2xl font-bold text-foreground">{metrics.totalAttempts}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {metrics.totalAttempts - metrics.totalErrors} correctos
                </p>
              </div>

              <div className="bg-card rounded-lg p-4 border border-border">
                <p className="text-xs text-muted-foreground mb-1">Tiempo Total</p>
                <p className="text-2xl font-bold text-foreground">
                  {(metrics.totalAttempts * metrics.averageResponseTime).toFixed(0)}s
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {((metrics.totalAttempts * metrics.averageResponseTime) / 60).toFixed(1)} min
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Exercise Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Estadísticas por Ejercicio
          </CardTitle>
          <CardDescription>Detalles de cada ejercicio completado</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {exerciseStats.map((stat, index) => (
              <div key={stat.exerciseId} className="border border-border rounded-lg p-3">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-medium">Ejercicio {index + 1}</span>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                    {stat.attempts} intento{stat.attempts !== 1 ? 's' : ''}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Tiempo</p>
                    <p className="font-semibold">{(stat.timeSpent / 1000).toFixed(1)}s</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Errores</p>
                    <p className={`font-semibold ${stat.errors > 0 ? 'text-destructive' : 'text-accent'}`}>
                      {stat.errors}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Estado</p>
                    <p className={`font-semibold ${stat.errors === 0 ? 'text-accent' : 'text-orange-600'}`}>
                      {stat.errors === 0 ? '✓ Correcto' : '⚠ Con errores'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3 justify-between">
        <Button
          variant="outline"
          onClick={onRestart}
          className="flex items-center gap-2 flex-1"
        >
          <RotateCcw className="w-4 h-4" />
          Reiniciar Nivel
        </Button>
        {onNextLevel && (
          <Button
            onClick={onNextLevel}
            className="bg-primary hover:bg-primary/90 flex-1"
          >
            Siguiente Nivel
          </Button>
        )}
      </div>
    </div>
  );
}
