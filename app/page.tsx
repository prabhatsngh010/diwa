"use client"
import Header from "@/components/header"
import CrackerGame from "@/components/cracker-game"
import FireworksGame from "@/components/fireworks-game"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
      <Header />

      <div className="bg-gradient-to-r from-primary via-secondary to-accent py-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white animate-sparkle">Happy Diwali!</h2>
        <p className="text-lg text-white/90 mt-2">
          May the light of Diwali fill your home with joy, prosperity, and endless happiness.
        </p>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Tabs defaultValue="crackers" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="crackers">Cracker Game</TabsTrigger>
            <TabsTrigger value="fireworks">Fireworks</TabsTrigger>
          </TabsList>

          <TabsContent value="crackers">
            <CrackerGame />
          </TabsContent>

          <TabsContent value="fireworks">
            <FireworksGame />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
