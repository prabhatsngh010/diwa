export default function Header() {
  return (
    <header className="bg-gradient-to-r from-primary via-secondary to-accent py-8 text-center shadow-lg">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 animate-sparkle">🪔 Happy Diwali 🪔</h1>
        <p className="text-xl text-white/90">Celebrate the Festival of Lights with your friends!</p>
        <div className="flex justify-center gap-4 mt-4 text-2xl">
          <span className="animate-bounce" style={{ animationDelay: "0s" }}>
            🎆
          </span>
          <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>
            ✨
          </span>
          <span className="animate-bounce" style={{ animationDelay: "0.4s" }}>
            🎇
          </span>
          <span className="animate-bounce" style={{ animationDelay: "0.6s" }}>
            💫
          </span>
        </div>
      </div>
    </header>
  )
}
