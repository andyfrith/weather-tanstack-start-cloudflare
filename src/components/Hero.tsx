import { SunIcon } from "lucide-react";
import { RainBackground } from "./shadcnio/RainBackground";

export default function Hero() {
  return (
    <RainBackground>
      <section className="relative py-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10"></div>
        <div className="relative max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-6 mb-6">
            <SunIcon className="w-12 h-12 md:w-16 md:h-16 text-cyan-400" />
            <h1 className="text-6xl md:text-7xl font-black text-white tracking-[-0.04em]">
              <span className="text-gray-300">WEATHER</span>{" "}
              <span className="bg-linear-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                AI
              </span>
            </h1>
          </div>
          <p className="text-2xl md:text-3xl text-gray-300 mb-4 font-light">
            A demo application of next generation AI and weather data
          </p>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-8">
            Built using TanStack Start, TanStack Router, and TanStack Query.
            Fueled by data from the OpenWeatherMap API. Touched by Google Gemini
            AI.
          </p>
          <div className="flex flex-col items-center gap-4">
            <a
              href="https://tanstack.com/start"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-cyan-500/50"
            >
              Documentation
            </a>
          </div>
        </div>
      </section>
    </RainBackground>
  );
}
