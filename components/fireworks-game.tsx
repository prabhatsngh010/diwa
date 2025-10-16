"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function FireworksGame() {
  const videoId = "CNjggrxUQ78"

  return (
    <Card className="border-2 border-secondary/30 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-secondary/10 to-accent/10">
        <CardTitle className="text-secondary">Diwali Fireworks</CardTitle>
        <CardDescription>Enjoy beautiful Diwali fireworks display!</CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="w-full aspect-video rounded-lg overflow-hidden border-2 border-secondary/30">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`}
              title="Diwali Fireworks"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>

          <p className="text-sm text-muted-foreground text-center">Enjoy this beautiful Diwali fireworks display!</p>
        </div>
      </CardContent>
    </Card>
  )
}
