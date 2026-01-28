import WorkoutTracker from "@/components/workout-tracker"
import { ThemeProvider } from "@/components/theme-provider"

export default function Home() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <main className="min-h-screen bg-background">
        <div className="container mx-auto py-8 px-4">
          <h1 className="text-3xl font-bold text-center mb-8">Mi Rutina de Ejercicios</h1>
          <WorkoutTracker />
        </div>
      </main>
    </ThemeProvider>
  )
}

