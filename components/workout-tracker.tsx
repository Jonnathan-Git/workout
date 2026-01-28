"use client"

import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Dumbbell, Home, Calendar, BarChart, Info, Save, Plus, Trash2 } from "lucide-react"

// Tipos de datos
type Exercise = {
  id: string
  name: string
  series: number
  reps: string
  weight?: string
  completed: boolean
  notes?: string
  color?: string
}

type Workout = {
  id: string
  day: string
  date?: string
  exercises: Exercise[]
  completed: boolean
}

const jonathanWorkouts: Workout[] = [
  {
    id: "Día 1 -jonathan",
    day: "Lunes - Pecho y Hombros",
    exercises: [
      { id: "l1-1", name: "Press plano barra", series: 3, reps: "10", weight: "25-45 lb", completed: false, color: "bg-red-500" },
      { id: "l1-2", name: "Empuje manc.", series: 3, reps: "12", weight: "20-45 lb", completed: false, color: "bg-red-500" },
      { id: "l1-3", name: "Press declinado smith", series: 3, reps: "10", weight: "25-45 lb", completed: false, color: "bg-blue-500" },
      { id: "l1-4", name: "Peck Deck", series: 3, reps: "10", weight: "3-9 placas", completed: false, color: "bg-blue-500" },
      { id: "l1-5", name: "Press inclinado", series: 3, reps: "10", weight: "45 lb", completed: false, color: "bg-blue-500" },
      { id: "l1-6", name: "Apertura alta polea", series: 3, reps: "10", weight: "3-9 placas", completed: false, color: "bg-green-500" },
      { id: "l1-7", name: "Lagartijas", series: 3, reps: "10", weight: "", completed: false, color: "bg-green-500" },
      { id: "l1-8", name: "Jalon para pectoral", series: 3, reps: "10", weight: "3-7 placas", completed: false, color: "bg-yellow-500" },
      { id: "l1-9", name: "Apertura supino manc.", series: 3, reps: "10", weight: "20-30 lb", completed: false, color: "bg-yellow-500" },
      { id: "l1-10", name: "Elevacion frontal", series: 3, reps: "10", weight: "10-20 lb", completed: false, color: "bg-rose-500" },
      { id: "l1-11", name: "Facepull", series: 3, reps: "10", weight: "3-7 placas", completed: false, color: "bg-rose-500" },
      { id: "l1-12", name: "Press Militar", series: 3, reps: "10", weight: "20-40 lb", completed: false, color: "bg-rose-500" },
      { id: "l1-13", name: "Elevacion lateral", series: 3, reps: "10", weight: "15-25 lb", completed: false, color: "bg-violet-500" },
      { id: "l1-14", name: "Vuelo lateral", series: 3, reps: "10", weight: "10-15 lb", completed: false, color: "bg-violet-500" },
    ],
    completed: false,
  },
  {
    id: "Día 2 -jonathan",
    day: "Martes - Bíceps, Tríceps y Core",
    exercises: [
      { id: "m1-1", name: "Flex. codo supino", series: 3, reps: "10", weight: "15-20 lb", completed: false, color: "bg-red-500" },
      { id: "m1-2", name: "Flex. codo martillo alternado", series: 3, reps: "12", weight: "15-20 lb", completed: false, color: "bg-red-500" },
      { id: "m1-3", name: "Flex. codo barra Z", series: 3, reps: "10", weight: "15-20 lb", completed: false, color: "bg-blue-500" },
      { id: "m1-4", name: "Dorsi-Flex. codo", series: 3, reps: "10", weight: "20-30 lb", completed: false, color: "bg-blue-500" },
      { id: "m1-5", name: "Flex. polea", series: 3, reps: "10", weight: "3-5 placas", completed: false, color: "bg-green-500" },
      { id: "m1-6", name: "Curl Pbg-red-500icador", series: 3, reps: "(10-8-6)", weight: "15-20-25 lb", completed: false, color: "bg-green-500" },
      { id: "m1-7", name: "Press Frances", series: 3, reps: "10", weight: "15-20 lb", completed: false, color: "bg-yellow-500" },
      { id: "m1-8", name: "Ext. codo manc.", series: 3, reps: "10", weight: "3-9 placas", completed: false, color: "bg-yellow-500" },
      { id: "m1-9", name: "Patada de mula", series: 3, reps: "10", weight: "20-30 lb", completed: false, color: "bg-violet-500" },
      { id: "m1-10", name: "Ext. codo polea invertido", series: 3, reps: "10", weight: "3-9 placas", completed: false, color: "bg-violet-500" },
      { id: "m1-11", name: "Ext. copa manc.", series: 3, reps: "10 sisan 10", weight: "20-40 lb", completed: false, color: "bg-rose-500" },
      { id: "m1-12", name: "Plank", series: 3, reps: "1min", weight: "0", completed: false, color: "bg-red-500" },
      { id: "m1-13", name: "Antirotacion manc.", series: 3, reps: "10", weight: "10-45", completed: false, color: "bg-red-500" },
      { id: "m1-14", name: "Hag leg raise", series: 3, reps: "10", weight: "", completed: false, color: "bg-red-500" },
    ],
    completed: false,
  },
  {
    id: "Día 3 -jonathan",
    day: "Miércoles - Hombros y Espalda",
    exercises: [
      { id: "x1-1", name: "Dominadas", series: 3, reps: "10", weight: "", completed: false, color: "bg-blue-500" },
      { id: "x1-2", name: "Jalón abierto maquina", series: 3, reps: "10", weight: "3-9 placas", completed: false, color: "bg-red-500" },
      { id: "x1-3", name: "Jalón cerrado maquina", series: 3, reps: "10", weight: "3-9 placas", completed: false, color: "bg-red-500" },
      { id: "x1-4", name: "Remo maquina", series: 3, reps: "10", weight: "3-9 placas", completed: false, color: "bg-green-500" },
      { id: "x1-6", name: "Jalón cerrado diamante", series: 3, reps: "10", weight: "3-9 placas", completed: false, color: "bg-green-500" },
      { id: "x1-7", name: "Elevación frontal neutro", series: 3, reps: "10", weight: "20 lb", completed: false, color: "bg-violet-500" },
      { id: "x1-8", name: "Hombro posterior maquina", series: 3, reps: "10", weight: "3-7 placas", completed: false, color: "bg-violet-500" },
      { id: "x1-9", name: "Elev lateral manc", series: 3, reps: "10", weight: "20 lb", completed: false, color: "bg-yellow-500" },
      { id: "x1-10", name: "Press cerrado", series: 3, reps: "10", weight: "20-30 lb", completed: false, color: "bg-yellow-500" },
      { id: "x1-11", name: "rotacion disco", series: 3, reps: "20", weight: "25 lb", completed: false, color: "bg-rose-500" },
      { id: "x1-12", name: "Jumpling jack", series: 3, reps: "20", weight: "20 lb", completed: false, color: "bg-blue-500" },
      { id: "x1-13", name: "Skipping step", series: 3, reps: "20", weight: "20 lb", completed: false, color: "bg-blue-500" },
      { id: "x1-14", name: "Golpe al Frente", series: 3, reps: "20", weight: "10 lb", completed: false, color: "bg-blue-500" },
      { id: "x1-15", name: "Golpe arriba", series: 3, reps: "20", weight: "10 lb", completed: false, color: "bg-blue-500" },
    ],
    completed: false,
  },
  {
    id: "Día 4 -jonathan",
    day: "Jueves - Piernas",
    exercises: [
      { id: "j1-1", name: "Sentadilla copa", series: 3, reps: "10", weight: "30-40 lb", completed: false, color: "bg-green-500" },
      { id: "j1-2", name: "Desplante manc", series: 3, reps: "10", weight: "20 lb", completed: false, color: "bg-green-500" },
      { id: "j1-3", name: "Sentadilla abierta", series: 3, reps: "10", weight: "30-40 lb", completed: false, color: "bg-red-500" },
      { id: "j1-4", name: "Extension rodilla", series: 3, reps: "10", weight: "3-9 placas", completed: false, color: "bg-red-500" },
      { id: "j1-5", name: "Maquina Sumo", series: 3, reps: "12", weight: "45+25 lb", completed: false, color: "bg-blue-500" },
      { id: "j1-6", name: "Sissy Squat", series: 3, reps: "20", weight: "", completed: false, color: "bg-blue-500" },
      { id: "j1-7", name: "Bulgara", series: 3, reps: "8", weight: "10-25 lb", completed: false, color: "bg-blue-500" },
      { id: "j1-8", name: "Flex. maquina", series: 3, reps: "10", weight: "3-9 placas", completed: false, color: "bg-violet-500" },
      { id: "j1-9", name: "Aductor maquina", series: 3, reps: "15", weight: "25-45 lb", completed: false, color: "bg-violet-500" },
      { id: "j1-10", name: "Calf pantorrilla", series: 3, reps: "10", weight: "25-45 lb", completed: false, color: "bg-green-500" },
      { id: "j1-11", name: "Prensa isquios", series: 3, reps: "10", weight: "25-45 lb", completed: false, color: "bg-green-500" },
      { id: "j1-12", name: "Prensa pantorrilla", series: 3, reps: "15", weight: "25-45 lb", completed: false, color: "bg-green-500" },
    ],
    completed: false,
  },
  {
    id: "Día 5 -jonathan",
    day: "Viernes - Pectoral, Biceps y Core",
    exercises: [
      { id: "v1-1", name: "Press inclinado smith", series: 3, reps: "10", weight: "45 lb", completed: false, color: "bg-violet-500" },
      { id: "v1-2", name: "Peck Deck", series: 3, reps: "10", weight: "3-9 placas", completed: false, color: "bg-violet-500" },
      { id: "v1-3", name: "Press polea", series: 3, reps: "10", weight: "3-9 placas", completed: false, color: "bg-violet-500" },
      { id: "v1-4", name: "Jalon para pectoral", series: 3, reps: "10", weight: "2-3 placas", completed: false, color: "bg-red-500" },
      { id: "v1-5", name: "Press plano", series: 3, reps: "10", weight: "45 lb", completed: false, color: "bg-red-500" },
      { id: "v1-6", name: "Lagartijas altas", series: 3, reps: "10", weight: "", completed: false, color: "bg-red-500" },
      { id: "v1-7", name: "Curl 21 martillo", series: 3, reps: "7-7-7", weight: "15-20 lb", completed: false, color: "bg-blue-500" },
      { id: "v1-8", name: "Flex. polea rodillas", series: 3, reps: "12", weight: "3-9 placas", completed: false, color: "bg-blue-500" },
      { id: "v1-9", name: "Martillo en banca", series: 3, reps: "12", weight: "20 lb", completed: false, color: "bg-blue-500" },
      { id: "v1-10", name: "Plank punches", series: 3, reps: "10", weight: "", completed: false, color: "bg-violet-500" },
      { id: "v1-11", name: "Plank lateral", series: 3, reps: "30-50 sec", weight: "", completed: false, color: "bg-violet-500" },
      { id: "v1-12", name: "Crunch polea mecate", series: 3, reps: "10", weight: "", completed: false, color: "bg-violet-500" },
    ],
    completed: false,
  },
]

// Componente principal
const WorkoutTracker = () => {
  const [workouts, setWorkouts] = useState<Workout[]>([])
  const [history, setHistory] = useState<Workout[]>([])
  const [showExerciseInfo, setShowExerciseInfo] = useState<string | null>(null)
  const [customExercise, setCustomExercise] = useState<Partial<Exercise>>({
    name: "",
    series: 3,
    reps: "10",
  })
  const [selectedWorkoutId, setSelectedWorkoutId] = useState<string | null>(null)

  // Cargar datos guardados al iniciar
  useEffect(() => {
    const savedWorkouts = localStorage.getItem("workouts")
    const savedHistory = localStorage.getItem("workoutHistory")

    if (savedWorkouts) {
      setWorkouts(JSON.parse(savedWorkouts))
    } else {
      setWorkouts(jonathanWorkouts)
    }

    if (savedHistory) {
      setHistory(JSON.parse(savedHistory))
    }
  }, [])

  // Guardar cambios en localStorage
  useEffect(() => {
    localStorage.setItem("workouts", JSON.stringify(workouts))
    localStorage.setItem("workoutHistory", JSON.stringify(history))
  }, [workouts, history])

  // Marcar ejercicio como completado
  const toggleExerciseCompleted = (workoutId: string, exerciseId: string) => {
    setWorkouts(
      workouts.map((workout) => {
        if (workout.id === workoutId) {
          const updatedExercises = workout.exercises.map((exercise) => {
            if (exercise.id === exerciseId) {
              return { ...exercise, completed: !exercise.completed }
            }
            return exercise
          })

          const allCompleted = updatedExercises.every((ex) => ex.completed)

          return {
            ...workout,
            exercises: updatedExercises,
            completed: allCompleted,
          }
        }
        return workout
      }),
    )
  }

  // Actualizar peso del ejercicio
  const updateExerciseWeight = (workoutId: string, exerciseId: string, weight: string) => {
    setWorkouts(
      workouts.map((workout) => {
        if (workout.id === workoutId) {
          const updatedExercises = workout.exercises.map((exercise) => {
            if (exercise.id === exerciseId) {
              return { ...exercise, weight }
            }
            return exercise
          })
          return { ...workout, exercises: updatedExercises }
        }
        return workout
      }),
    )
  }

  // Actualizar notas del ejercicio
  const updateExerciseNotes = (workoutId: string, exerciseId: string, notes: string) => {
    setWorkouts(
      workouts.map((workout) => {
        if (workout.id === workoutId) {
          const updatedExercises = workout.exercises.map((exercise) => {
            if (exercise.id === exerciseId) {
              return { ...exercise, notes }
            }
            return exercise
          })
          return { ...workout, exercises: updatedExercises }
        }
        return workout
      }),
    )
  }

  // Completar entrenamiento
  const completeWorkout = (workoutId: string) => {
    const workout = workouts.find((w) => w.id === workoutId)
    if (!workout) return

    const completedWorkout: Workout = {
      ...workout,
      id: `${workout.id}-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      completed: true,
    }

    setHistory([completedWorkout, ...history])

    setWorkouts(
      workouts.map((w) => {
        if (w.id === workoutId) {
          return {
            ...w,
            completed: false,
            exercises: w.exercises.map((ex) => ({ ...ex, completed: false })),
          }
        }
        return w
      }),
    )
  }

  // Añadir ejercicio personalizado
  const addCustomExercise = (workoutId: string) => {
    if (!customExercise.name) return

    const newExercise: Exercise = {
      id: `custom-${Date.now()}`,
      name: customExercise.name,
      series: customExercise.series || 3,
      reps: customExercise.reps || "10",
      weight: customExercise.weight || "",
      completed: false,
    }

    setWorkouts(
      workouts.map((workout) => {
        if (workout.id === workoutId) {
          return {
            ...workout,
            exercises: [...workout.exercises, newExercise],
          }
        }
        return workout
      }),
    )

    setCustomExercise({
      name: "",
      series: 3,
      reps: "10",
    })

    setSelectedWorkoutId(null)
  }

  // Eliminar ejercicio
  const deleteExercise = (workoutId: string, exerciseId: string) => {
    if (confirm("¿Estás seguro de eliminar este ejercicio?")) {
      setWorkouts(
        workouts.map((workout) => {
          if (workout.id === workoutId) {
            return {
              ...workout,
              exercises: workout.exercises.filter((ex) => ex.id !== exerciseId),
            }
          }
          return workout
        }),
      )
    }
  }

  // Reiniciar todos los entrenamientos
  const resetAllWorkouts = () => {
    if (
      confirm(
        "¿Estás seguro de reiniciar todos los entrenamientos? Esto marcará todos los ejercicios como no completados.",
      )
    ) {
      setWorkouts(
        workouts.map((workout) => ({
          ...workout,
          completed: false,
          exercises: workout.exercises.map((ex) => ({ ...ex, completed: false })),
        })),
      )
    }
  }

  // Limpiar historial
  const clearHistory = () => {
    if (confirm("¿Estás seguro de eliminar todo el historial de entrenamientos?")) {
      setHistory([])
    }
  }

  // Información de ejercicios (puedes añadir descripciones específicas)
  const exerciseInfo: Record<string, string> = {
    "Press plano": "Press de pecho en banco plano. Acostado boca arriba, baja la barra o manc.s hasta el pecho y empuja hacia arriba.",
    "Press declinado": "Press de pecho en banco declinado. Enfocado en la parte inferior del pecho.",
    "Press inclinado": "Press de pecho en banco inclinado. Enfocado en la parte superior del pecho.",
    "Peck Deck": "Máquina de apertura de pecho. Siéntate y junta los brazos frente al pecho.",
    "Sentadilla": "Ejercicio básico para piernas. Baja la cadera manteniendo la espalda recta.",
    "Peso muerto": "Levanta el peso desde el suelo manteniendo la espalda recta.",
    "Sissy Squat": "Sentadilla con los talones elevados y torso inclinado hacia atrás.",
    "Plank": "Plancha frontal. Mantén el cuerpo recto apoyado en antebrazos y puntas de los pies.",
    "Col 21": "Curl de bíceps en 3 rangos de movimiento: mitad inferior, mitad superior y completo.",
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Rutina de Jonathan</h1>
          <p className="text-muted-foreground">Entrenamiento semanal basado en las imágenes proporcionadas</p>
        </div>
        <Button variant="outline" onClick={resetAllWorkouts}>
          Reiniciar Todos los Entrenamientos
        </Button>
      </div>

      <Tabs defaultValue="workouts">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="workouts" className="flex items-center gap-2">
            <Calendar size={16} /> Entrenamientos Semanales
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2">
            <BarChart size={16} /> Historial
          </TabsTrigger>
        </TabsList>

        <TabsContent value="workouts" className="space-y-4 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {workouts.map((workout) => (
              <Card key={workout.id} className={workout.completed ? "border-bg-green-500-500" : ""}>
                <CardHeader>
                  <CardTitle className="flex justify-between items-center">
                    {workout.day}
                    {workout.completed && (
                      <Badge className="bg-bg-green-500-500">
                        Completado
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription>{workout.exercises.length} ejercicios</CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {workout.exercises.map((exercise) => (
                      <AccordionItem key={exercise.id} value={exercise.id} >
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex items-center justify-between w-full pr-4">
                            <div className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-full ${exercise.color}`} />
                              <Checkbox
                                id={`check-${exercise.id}`}
                                checked={exercise.completed}
                                onCheckedChange={() => toggleExerciseCompleted(workout.id, exercise.id)}
                                className="mr-2"
                              />
                              <span className={exercise.completed ? "line-through text-muted-foreground" : ""}>
                                {exercise.name}
                              </span>
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {exercise.weight}
                            </span>
                            <span className="text-sm text-muted-foreground">
                              {exercise.series} x {exercise.reps}
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-3 pt-2">
                            <div className="flex flex-col space-y-1.5">
                              <Label htmlFor={`weight-${exercise.id}`}>Peso / Intensidad</Label>
                              <Input
                                id={`weight-${exercise.id}`}
                                value={exercise.weight || ""}
                                onChange={(e) => updateExerciseWeight(workout.id, exercise.id, e.target.value)}
                                placeholder="Ej: 25-45 lb o 3-9 placas"
                              />
                            </div>

                            <div className="flex flex-col space-y-1.5">
                              <Label htmlFor={`notes-${exercise.id}`}>Notas</Label>
                              <Input
                                id={`notes-${exercise.id}`}
                                value={exercise.notes || ""}
                                onChange={(e) => updateExerciseNotes(workout.id, exercise.id, e.target.value)}
                                placeholder="Añade notas sobre este ejercicio"
                              />
                            </div>

                            <div className="flex justify-between items-center mt-3">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowExerciseInfo(exercise.name)}
                                className="flex items-center gap-1"
                              >
                                <Info size={14} /> Info
                              </Button>

                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => deleteExercise(workout.id, exercise.id)}
                                className="flex items-center gap-1"
                              >
                                <Trash2 size={14} /> Eliminar
                              </Button>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedWorkoutId(selectedWorkoutId === workout.id ? null : workout.id)}
                    className="flex items-center gap-1"
                  >
                    <Plus size={16} /> Añadir Ejercicio
                  </Button>

                  <Button
                    onClick={() => completeWorkout(workout.id)}
                    className="flex items-center gap-1"
                    disabled={workout.exercises.length === 0}
                  >
                    <Save size={16} /> Completar
                  </Button>
                </CardFooter>

                {selectedWorkoutId === workout.id && (
                  <div className="px-6 pb-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Añadir Ejercicio</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="exercise-name">Nombre del Ejercicio</Label>
                            <Input
                              id="exercise-name"
                              value={customExercise.name}
                              onChange={(e) => setCustomExercise({ ...customExercise, name: e.target.value })}
                              placeholder="Ej: Press inclinado con manc.s"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="exercise-series">Series</Label>
                              <Input
                                id="exercise-series"
                                type="number"
                                value={customExercise.series}
                                onChange={(e) =>
                                  setCustomExercise({ ...customExercise, series: Number.parseInt(e.target.value) || 3 })
                                }
                                min={1}
                              />
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="exercise-reps">Repeticiones</Label>
                              <Input
                                id="exercise-reps"
                                value={customExercise.reps}
                                onChange={(e) => setCustomExercise({ ...customExercise, reps: e.target.value })}
                                placeholder="Ej: 10-12"
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="exercise-weight">Peso / Intensidad</Label>
                            <Input
                              id="exercise-weight"
                              value={customExercise.weight || ""}
                              onChange={(e) => setCustomExercise({ ...customExercise, weight: e.target.value })}
                              placeholder="Ej: 20-30 lb o 3-5 placas"
                            />
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-end">
                        <Button onClick={() => addCustomExercise(workout.id)}>Añadir</Button>
                      </CardFooter>
                    </Card>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-4 mt-4">
          {history.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center">
                <p className="text-muted-foreground">No hay entrenamientos completados en el historial.</p>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="flex justify-end mb-4">
                <Button variant="destructive" onClick={clearHistory}>
                  Limpiar Historial
                </Button>
              </div>

              <div className="space-y-4">
                {history.map((workout) => (
                  <Card key={workout.id}>
                    <CardHeader>
                      <CardTitle className="flex justify-between items-center">
                        {workout.day}
                        <Badge>{workout.date}</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {workout.exercises.map((exercise) => (
                          <div key={exercise.id} className="flex justify-between items-center border-b pb-2">
                            <div>
                              <span className="font-medium">{exercise.name}</span>
                              {exercise.notes && <p className="text-sm text-muted-foreground">{exercise.notes}</p>}
                            </div>
                            <div className="text-sm">
                              {exercise.series} x {exercise.reps}
                              {exercise.weight && ` @ ${exercise.weight}`}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </TabsContent>
      </Tabs>

      {showExerciseInfo && (
        <div className="fixed inset-0 bg-bg-rose-500/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>{showExerciseInfo}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{exerciseInfo[showExerciseInfo] || "No hay información disponible para este ejercicio."}</p>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button onClick={() => setShowExerciseInfo(null)}>Cerrar</Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  )
}

export default WorkoutTracker