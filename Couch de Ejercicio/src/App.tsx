import React, { useState } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Badge } from './components/ui/badge';
import { Progress } from './components/ui/progress';
import { Separator } from './components/ui/separator';
import { Switch } from './components/ui/switch';
import { 
  Play, 
  Pause, 
  Square, 
  Timer, 
  Activity, 
  History, 
  Settings, 
  Heart, 
  Dumbbell, 
  Mountain, 
  Bike, 
  Clock, 
  Target, 
  Trophy, 
  Calendar,
  User,
  Plus,
  Edit,
  Trash2,
  ArrowLeft,
  Home,
  MapPin,
  Zap,
  Flame
} from 'lucide-react';

type Screen = 
  | 'splash' 
  | 'register' 
  | 'home' 
  | 'workout-types' 
  | 'custom-routine' 
  | 'workout-session' 
  | 'workout-summary' 
  | 'history' 
  | 'sports' 
  | 'settings';

interface UserProfile {
  name: string;
  age: string;
  weight: string;
  height: string;
  gender: string;
  experience: string;
  goal: string;
  favoriteSport: string;
}

interface WorkoutSession {
  id: string;
  sport: string;
  duration: number;
  distance?: number;
  calories: number;
  date: Date;
}

interface Exercise {
  name: string;
  sets?: number;
  reps?: number;
  duration?: number;
  completed: boolean;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: '',
    age: '',
    weight: '',
    height: '',
    gender: '',
    experience: '',
    goal: '',
    favoriteSport: ''
  });
  
  const [selectedSport, setSelectedSport] = useState('');
  const [workoutType, setWorkoutType] = useState('');
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);
  const [workoutTime, setWorkoutTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const [userSports, setUserSports] = useState([
    'Correr', 'Ciclismo', 'Gimnasio', 'Yoga', 'Natación'
  ]);

  const workoutHistory: WorkoutSession[] = [
    { id: '1', sport: 'Correr', duration: 1800, distance: 5.2, calories: 320, date: new Date('2024-12-10') },
    { id: '2', sport: 'Gimnasio', duration: 2700, calories: 450, date: new Date('2024-12-08') },
    { id: '3', sport: 'Yoga', duration: 3600, calories: 180, date: new Date('2024-12-06') },
    { id: '4', sport: 'Ciclismo', duration: 4200, distance: 15.8, calories: 580, date: new Date('2024-12-05') },
  ];

  const motivationalMessages = [
    "¡Hoy es el día perfecto para superarte!",
    "Cada paso cuenta hacia tu mejor versión",
    "Tu único límite eres tú mismo",
    "El cambio comienza con una decisión",
    "¡Eres más fuerte de lo que crees!"
  ];

  const sports = [
    { name: 'Correr', icon: Activity, color: 'bg-blue-500' },
    { name: 'Ciclismo', icon: Bike, color: 'bg-green-500' },
    { name: 'Escalada', icon: Mountain, color: 'bg-orange-500' },
    { name: 'Gimnasio', icon: Dumbbell, color: 'bg-purple-500' },
    { name: 'Yoga', icon: Heart, color: 'bg-pink-500' },
    { name: 'Natación', icon: Activity, color: 'bg-cyan-500' },
  ];

  const routineExercises: Exercise[] = [
    { name: 'Calentamiento', duration: 300, completed: false },
    { name: 'Sentadillas', sets: 3, reps: 15, completed: false },
    { name: 'Flexiones', sets: 3, reps: 12, completed: false },
    { name: 'Plancha', duration: 180, completed: false },
    { name: 'Burpees', sets: 2, reps: 10, completed: false },
    { name: 'Estiramiento', duration: 300, completed: false },
  ];

  // Simulate timer
  React.useEffect(() => {
    if (isWorkoutActive && !isPaused) {
      const interval = setInterval(() => {
        setWorkoutTime(prev => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isWorkoutActive, isPaused]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-ES', { 
      day: 'numeric', 
      month: 'short' 
    });
  };

  // Splash Screen
  if (currentScreen === 'splash') {
    setTimeout(() => setCurrentScreen('register'), 3000);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-600 to-orange-500 flex flex-col items-center justify-center text-white p-6">
        <div className="text-center space-y-8">
          <div className="relative">
            <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mb-6 mx-auto animate-pulse">
              <Dumbbell size={64} className="text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-2">Couch de Ejercicio</h1>
            <p className="text-xl opacity-90">Tu entrenador personal digital</p>
          </div>
          <div className="space-y-4">
            <Zap size={24} className="mx-auto text-yellow-300" />
            <p className="text-lg font-medium">{motivationalMessages[0]}</p>
          </div>
        </div>
      </div>
    );
  }

  // Register Screen
  if (currentScreen === 'register') {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-md mx-auto">
          <Card className="mt-8">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-blue-600">¡Bienvenido!</CardTitle>
              <p className="text-muted-foreground">Personaliza tu experiencia de entrenamiento</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre</Label>
                <Input 
                  id="name" 
                  placeholder="Tu nombre"
                  value={userProfile.name}
                  onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Edad</Label>
                  <Input 
                    id="age" 
                    placeholder="25"
                    value={userProfile.age}
                    onChange={(e) => setUserProfile({...userProfile, age: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Peso (kg)</Label>
                  <Input 
                    id="weight" 
                    placeholder="70"
                    value={userProfile.weight}
                    onChange={(e) => setUserProfile({...userProfile, weight: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="height">Estatura (cm)</Label>
                  <Input 
                    id="height" 
                    placeholder="175"
                    value={userProfile.height}
                    onChange={(e) => setUserProfile({...userProfile, height: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Sexo</Label>
                  <Select value={userProfile.gender} onValueChange={(value) => setUserProfile({...userProfile, gender: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="masculino">Masculino</SelectItem>
                      <SelectItem value="femenino">Femenino</SelectItem>
                      <SelectItem value="otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">Nivel de experiencia</Label>
                <Select value={userProfile.experience} onValueChange={(value) => setUserProfile({...userProfile, experience: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar nivel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="principiante">Principiante</SelectItem>
                    <SelectItem value="intermedio">Intermedio</SelectItem>
                    <SelectItem value="avanzado">Avanzado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal">Objetivo principal</Label>
                <Select value={userProfile.goal} onValueChange={(value) => setUserProfile({...userProfile, goal: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="¿Cuál es tu objetivo?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="perder-peso">Perder peso</SelectItem>
                    <SelectItem value="ganar-musculo">Ganar músculo</SelectItem>
                    <SelectItem value="mantenerse-activo">Mantenerse activo</SelectItem>
                    <SelectItem value="mejorar-resistencia">Mejorar resistencia</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="favoriteSport">Deporte favorito</Label>
                <Select value={userProfile.favoriteSport} onValueChange={(value) => setUserProfile({...userProfile, favoriteSport: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Elige tu deporte favorito" />
                  </SelectTrigger>
                  <SelectContent>
                    {sports.map((sport) => (
                      <SelectItem key={sport.name} value={sport.name.toLowerCase()}>
                        {sport.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button 
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                onClick={() => setCurrentScreen('home')}
              >
                ¡Comenzar mi viaje!
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Home Screen
  if (currentScreen === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-b-3xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-xl font-bold">¡Hola, {userProfile.name || 'Atleta'}!</h1>
                <p className="opacity-90">¿Listo para entrenar?</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <User size={24} />
              </div>
            </div>
            <div className="bg-white/10 p-4 rounded-2xl">
              <div className="flex items-center gap-2 mb-2">
                <Flame size={20} className="text-yellow-300" />
                <span className="font-medium">Mensaje del día</span>
              </div>
              <p className="text-sm opacity-90">{motivationalMessages[1]}</p>
            </div>
          </div>

          {/* Menu Options */}
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Button
                variant="outline"
                className="h-32 flex flex-col items-center justify-center space-y-3 bg-green-50 hover:bg-green-100 border-green-200"
                onClick={() => setCurrentScreen('workout-types')}
              >
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <Play size={24} className="text-white" />
                </div>
                <span className="font-medium text-green-700">Iniciar entrenamiento</span>
              </Button>

              <Button
                variant="outline"
                className="h-32 flex flex-col items-center justify-center space-y-3 bg-blue-50 hover:bg-blue-100 border-blue-200"
                onClick={() => setCurrentScreen('sports')}
              >
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <Heart size={24} className="text-white" />
                </div>
                <span className="font-medium text-blue-700">Mis deportes</span>
              </Button>

              <Button
                variant="outline"
                className="h-32 flex flex-col items-center justify-center space-y-3 bg-orange-50 hover:bg-orange-100 border-orange-200"
                onClick={() => setCurrentScreen('history')}
              >
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <History size={24} className="text-white" />
                </div>
                <span className="font-medium text-orange-700">Historial</span>
              </Button>

              <Button
                variant="outline"
                className="h-32 flex flex-col items-center justify-center space-y-3 bg-purple-50 hover:bg-purple-100 border-purple-200"
                onClick={() => setCurrentScreen('settings')}
              >
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                  <Settings size={24} className="text-white" />
                </div>
                <span className="font-medium text-purple-700">Configuración</span>
              </Button>
            </div>

            {/* Quick Stats */}
            <Card className="bg-gradient-to-r from-green-500 to-blue-500 text-white">
              <CardContent className="p-4">
                <h3 className="font-medium mb-3">Esta semana</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold">4</div>
                    <div className="text-xs opacity-90">Entrenamientos</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">6.2</div>
                    <div className="text-xs opacity-90">Horas</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">1,530</div>
                    <div className="text-xs opacity-90">Calorías</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Workout Types Screen
  if (currentScreen === 'workout-types') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="bg-white shadow-sm p-4 flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => setCurrentScreen('home')}>
              <ArrowLeft size={20} />
            </Button>
            <h1 className="text-xl font-bold">Iniciar entrenamiento</h1>
          </div>

          <div className="p-4 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Elige tu deporte</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {sports.map((sport) => {
                  const IconComponent = sport.icon;
                  return (
                    <Button
                      key={sport.name}
                      variant={selectedSport === sport.name ? "default" : "outline"}
                      className="w-full justify-start h-14"
                      onClick={() => setSelectedSport(sport.name)}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${sport.color}`}>
                        <IconComponent size={18} className="text-white" />
                      </div>
                      {sport.name}
                    </Button>
                  );
                })}
              </CardContent>
            </Card>

            {selectedSport && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Tipo de entrenamiento</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start h-14"
                    onClick={() => {
                      setWorkoutType('custom');
                      setCurrentScreen('custom-routine');
                    }}
                  >
                    <Target size={20} className="mr-3 text-blue-500" />
                    Rutina personalizada
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="w-full justify-start h-14"
                    onClick={() => {
                      setWorkoutType('timer');
                      setCurrentScreen('workout-session');
                      setIsWorkoutActive(true);
                    }}
                  >
                    <Timer size={20} className="mr-3 text-green-500" />
                    Cronómetro/Temporizador
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="w-full justify-start h-14"
                    onClick={() => {
                      setWorkoutType('manual');
                      setCurrentScreen('workout-summary');
                    }}
                  >
                    <Edit size={20} className="mr-3 text-orange-500" />
                    Registrar manualmente
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Custom Routine Screen
  if (currentScreen === 'custom-routine') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="bg-white shadow-sm p-4 flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => setCurrentScreen('workout-types')}>
              <ArrowLeft size={20} />
            </Button>
            <h1 className="text-xl font-bold">Rutina de {selectedSport}</h1>
          </div>

          <div className="p-4 space-y-4">
            <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
              <CardContent className="p-4">
                <h3 className="font-bold mb-2">Rutina recomendada</h3>
                <p className="text-sm opacity-90">Basada en tu nivel: {userProfile.experience || 'Intermedio'}</p>
                <p className="text-sm opacity-90">Duración estimada: 45 minutos</p>
              </CardContent>
            </Card>

            <div className="space-y-3">
              {routineExercises.map((exercise, index) => (
                <Card key={index} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{exercise.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {exercise.duration ? `${Math.floor(exercise.duration / 60)} min` : 
                           `${exercise.sets} series × ${exercise.reps} repeticiones`}
                        </p>
                      </div>
                      <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center">
                        {exercise.completed && <div className="w-3 h-3 bg-green-500 rounded-full" />}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="space-y-3 pt-4">
              <Button 
                className="w-full bg-gradient-to-r from-green-500 to-blue-500"
                onClick={() => {
                  setCurrentScreen('workout-session');
                  setIsWorkoutActive(true);
                }}
              >
                <Play size={20} className="mr-2" />
                Comenzar rutina
              </Button>
              
              <Button variant="outline" className="w-full">
                <Edit size={20} className="mr-2" />
                Personalizar rutina
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Workout Session Screen
  if (currentScreen === 'workout-session') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-500 to-blue-600 text-white">
        <div className="max-w-md mx-auto p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-white hover:bg-white/20"
              onClick={() => setCurrentScreen('workout-types')}
            >
              <ArrowLeft size={20} />
            </Button>
            <h1 className="text-lg font-bold">{selectedSport}</h1>
            <div className="w-8 h-8" />
          </div>

          {/* Timer */}
          <div className="text-center mb-12">
            <div className="w-64 h-64 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-6 relative">
              <div className="text-6xl font-bold">{formatTime(workoutTime)}</div>
              <div className="absolute bottom-8 text-lg opacity-80">
                {isWorkoutActive ? (isPaused ? 'Pausado' : 'En curso') : 'Detenido'}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-4 text-center">
                <Clock size={24} className="mx-auto mb-2" />
                <div className="text-2xl font-bold">{Math.floor(workoutTime / 60)}</div>
                <div className="text-sm opacity-80">Minutos</div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-4 text-center">
                <Activity size={24} className="mx-auto mb-2" />
                <div className="text-2xl font-bold">{Math.floor(workoutTime * 8.5)}</div>
                <div className="text-sm opacity-80">Calorías</div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-4 text-center">
                <Heart size={24} className="mx-auto mb-2" />
                <div className="text-2xl font-bold">142</div>
                <div className="text-sm opacity-80">BPM</div>
              </CardContent>
            </Card>
          </div>

          {/* Controls */}
          <div className="flex gap-4 justify-center">
            <Button
              size="lg"
              variant="outline"
              className="w-16 h-16 rounded-full border-white text-white hover:bg-white/20"
              onClick={() => setIsPaused(!isPaused)}
            >
              {isPaused ? <Play size={24} /> : <Pause size={24} />}
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="w-16 h-16 rounded-full border-white text-white hover:bg-white/20"
              onClick={() => {
                setIsWorkoutActive(false);
                setCurrentScreen('workout-summary');
              }}
            >
              <Square size={24} />
            </Button>
          </div>

          <div className="text-center mt-8">
            <p className="text-lg opacity-90">¡Sigue así! 💪</p>
            <p className="text-sm opacity-70">Estás haciendo un gran trabajo</p>
          </div>
        </div>
      </div>
    );
  }

  // Workout Summary Screen
  if (currentScreen === 'workout-summary') {
    const calories = Math.floor(workoutTime * 8.5);
    const distance = workoutTime > 0 ? (workoutTime * 0.08).toFixed(1) : '5.2';
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-500 to-blue-600 text-white">
        <div className="max-w-md mx-auto p-6">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy size={32} />
            </div>
            <h1 className="text-3xl font-bold mb-2">¡Excelente trabajo!</h1>
            <p className="text-lg opacity-90">Entrenamiento completado</p>
          </div>

          {/* Stats */}
          <div className="space-y-4 mb-8">
            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <Clock size={24} className="mx-auto mb-2" />
                    <div className="text-3xl font-bold">{formatTime(workoutTime || 1800)}</div>
                    <div className="text-sm opacity-80">Duración</div>
                  </div>
                  
                  <div className="text-center">
                    <MapPin size={24} className="mx-auto mb-2" />
                    <div className="text-3xl font-bold">{distance}</div>
                    <div className="text-sm opacity-80">km recorridos</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20">
              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <Flame size={24} className="mx-auto mb-2" />
                    <div className="text-3xl font-bold">{calories || 320}</div>
                    <div className="text-sm opacity-80">Calorías quemadas</div>
                  </div>
                  
                  <div className="text-center">
                    <Heart size={24} className="mx-auto mb-2" />
                    <div className="text-3xl font-bold">142</div>
                    <div className="text-sm opacity-80">BPM promedio</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Motivational Message */}
          <Card className="bg-white/10 border-white/20 mb-8">
            <CardContent className="p-6 text-center">
              <Zap size={32} className="mx-auto mb-4 text-yellow-300" />
              <h3 className="text-xl font-bold mb-2">¡Increíble progreso!</h3>
              <p className="opacity-90">Has quemado un 15% más de calorías que la semana pasada. ¡Sigue así!</p>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="space-y-3">
            <Button 
              className="w-full bg-white text-blue-600 hover:bg-gray-100"
              onClick={() => setCurrentScreen('home')}
            >
              <Home size={20} className="mr-2" />
              Volver al inicio
            </Button>
            
            <Button variant="outline" className="w-full border-white text-white hover:bg-white/20">
              <History size={20} className="mr-2" />
              Ver historial completo
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // History Screen
  if (currentScreen === 'history') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="bg-white shadow-sm p-4 flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => setCurrentScreen('home')}>
              <ArrowLeft size={20} />
            </Button>
            <h1 className="text-xl font-bold">Historial</h1>
          </div>

          <div className="p-4 space-y-4">
            {/* Filter */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Filtrar por deporte:</span>
                  <Select defaultValue="todos">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos</SelectItem>
                      <SelectItem value="correr">Correr</SelectItem>
                      <SelectItem value="gimnasio">Gimnasio</SelectItem>
                      <SelectItem value="yoga">Yoga</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Progress Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Progreso semanal</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-blue-600">4</div>
                      <div className="text-sm text-muted-foreground">Entrenamientos</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-600">6.2h</div>
                      <div className="text-sm text-muted-foreground">Tiempo total</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-orange-600">1,530</div>
                      <div className="text-sm text-muted-foreground">Calorías</div>
                    </div>
                  </div>
                  <Progress value={75} className="h-2" />
                  <p className="text-sm text-center text-muted-foreground">75% de tu objetivo semanal</p>
                </div>
              </CardContent>
            </Card>

            {/* Workout History */}
            <div className="space-y-3">
              {workoutHistory.map((workout) => {
                const sport = sports.find(s => s.name === workout.sport);
                const IconComponent = sport?.icon || Activity;
                
                return (
                  <Card key={workout.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${sport?.color || 'bg-gray-500'}`}>
                          <IconComponent size={20} className="text-white" />
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{workout.sport}</h4>
                            <span className="text-sm text-muted-foreground">{formatDate(workout.date)}</span>
                          </div>
                          
                          <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                            <span>{formatTime(workout.duration)}</span>
                            {workout.distance && <span>{workout.distance} km</span>}
                            <span>{workout.calories} cal</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // My Sports Screen
  if (currentScreen === 'sports') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="bg-white shadow-sm p-4 flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => setCurrentScreen('home')}>
              <ArrowLeft size={20} />
            </Button>
            <h1 className="text-xl font-bold">Mis deportes</h1>
          </div>

          <div className="p-4 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  Deportes favoritos
                  <Button size="sm" variant="outline">
                    <Plus size={16} className="mr-2" />
                    Añadir
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {userSports.map((sport, index) => {
                  const sportData = sports.find(s => s.name === sport);
                  const IconComponent = sportData?.icon || Activity;
                  
                  return (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${sportData?.color || 'bg-gray-500'}`}>
                          <IconComponent size={18} className="text-white" />
                        </div>
                        <span className="font-medium">{sport}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="ghost">
                          <Edit size={14} />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-red-500">
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Estadísticas por deporte</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {userSports.slice(0, 3).map((sport, index) => {
                  const sportData = sports.find(s => s.name === sport);
                  const IconComponent = sportData?.icon || Activity;
                  const mockData = [
                    { sessions: 12, hours: 18.5, calories: 2340 },
                    { sessions: 8, hours: 14.2, calories: 1680 },
                    { sessions: 6, hours: 9.0, calories: 720 }
                  ];
                  
                  return (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${sportData?.color || 'bg-gray-500'}`}>
                          <IconComponent size={16} className="text-white" />
                        </div>
                        <span className="font-medium">{sport}</span>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-center text-sm">
                        <div>
                          <div className="font-bold text-blue-600">{mockData[index].sessions}</div>
                          <div className="text-muted-foreground">Sesiones</div>
                        </div>
                        <div>
                          <div className="font-bold text-green-600">{mockData[index].hours}h</div>
                          <div className="text-muted-foreground">Tiempo</div>
                        </div>
                        <div>
                          <div className="font-bold text-orange-600">{mockData[index].calories}</div>
                          <div className="text-muted-foreground">Calorías</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Settings Screen
  if (currentScreen === 'settings') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="bg-white shadow-sm p-4 flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => setCurrentScreen('home')}>
              <ArrowLeft size={20} />
            </Button>
            <h1 className="text-xl font-bold">Configuración</h1>
          </div>

          <div className="p-4 space-y-4">
            {/* Profile */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Perfil de usuario</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {userProfile.name.charAt(0) || 'U'}
                  </div>
                  <div>
                    <h3 className="font-medium">{userProfile.name || 'Usuario'}</h3>
                    <p className="text-sm text-muted-foreground">
                      {userProfile.goal || 'Mantenerse activo'}
                    </p>
                  </div>
                </div>
                
                <Button variant="outline" className="w-full">
                  <Edit size={16} className="mr-2" />
                  Editar perfil
                </Button>
              </CardContent>
            </Card>

            {/* Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Preferencias</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Idioma</span>
                  <Select defaultValue="es">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="es">Español</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="fr">Français</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <span>Notificaciones</span>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <span>Recordatorios de entrenamiento</span>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <span>Modo oscuro</span>
                  <Switch />
                </div>
              </CardContent>
            </Card>

            {/* About */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Acerca de</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span>Versión de la app</span>
                  <span className="text-muted-foreground">1.0.0</span>
                </div>
                
                <Separator />
                
                <Button variant="ghost" className="w-full justify-start p-0">
                  Términos y condiciones
                </Button>
                
                <Button variant="ghost" className="w-full justify-start p-0">
                  Política de privacidad
                </Button>
                
                <Button variant="ghost" className="w-full justify-start p-0">
                  Contactar soporte
                </Button>
              </CardContent>
            </Card>

            <Button variant="outline" className="w-full text-red-600 border-red-200 hover:bg-red-50">
              Cerrar sesión
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}