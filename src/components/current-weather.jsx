import { Card, CardContent } from "./ui/card";
import { ArrowDown, ArrowUp, Droplets, Wind, Sun } from "lucide-react";

export function CurrentWeather({ data, locationName }) {
  const {
    weather: [currentWeather],
    main: { temp, feels_like, temp_min, temp_max, humidity },
    wind: { speed },
  } = data;

  const formatTemp = (temp) => `${Math.round(temp)}°`;

  return (
    <div className="space-y-4">
      <section className="glass rounded-3xl p-8 text-center relative overflow-hidden h-fit flex flex-col justify-between items-center md:items-start transition-all hover:scale-[1.01] duration-300">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 blur-[60px] rounded-full"></div>
        
        <div className="space-y-1 relative z-10 w-full text-center md:text-left">
          <h2 className="text-2xl font-bold flex items-center justify-center md:justify-start gap-2">
            {locationName?.name}
            {locationName?.state && (
               <span className="text-slate-500 font-medium">, {locationName.state}</span>
            )}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium tracking-wide">{locationName?.country}</p>
        </div>

        <div className="py-6 relative z-10 w-full flex flex-col items-center justify-center">
            <div className="mb-4">
                <img
                    src={`https://openweathermap.org/img/wn/${currentWeather.icon}@4x.png`}
                    alt={currentWeather.description}
                    className="h-32 w-32 object-contain drop-shadow-xl filter"
                />
            </div>
          <div className="relative inline-block mt-2">
            <span className="text-7xl md:text-8xl font-black text-glow tracking-tighter text-foreground">{formatTemp(temp)}</span>
          </div>
          <p className="text-lg font-medium capitalize mt-2">{currentWeather.description}</p>
          <p className="text-slate-500 dark:text-slate-400">Feels like {formatTemp(feels_like)}</p>
        </div>
        
        <div className="w-full flex justify-center gap-6 relative z-10">
             <span className="flex items-center gap-1 text-blue-500 font-medium">
                <ArrowDown className="h-4 w-4" />
                {formatTemp(temp_min)}
              </span>
              <span className="flex items-center gap-1 text-red-500 font-medium">
                <ArrowUp className="h-4 w-4" />
                {formatTemp(temp_max)}
              </span>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass p-5 rounded-2xl flex items-center gap-4 group hover:bg-white/10 transition-all">
          <div className="min-w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
            <Droplets className="text-blue-400 h-6 w-6" />
          </div>
          <div className="overflow-hidden">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider truncate">Humidity</p>
            <p className="text-xl font-bold truncate">{humidity}%</p>
          </div>
        </div>
        <div className="glass p-5 rounded-2xl flex items-center gap-4 group hover:bg-white/10 transition-all">
          <div className="min-w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center">
            <Wind className="text-cyan-400 h-6 w-6" />
          </div>
          <div className="overflow-hidden">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider truncate">Wind Speed</p>
            <p className="text-xl font-bold truncate">{speed} m/s</p>
          </div>
        </div>
      </div>
    </div>
  );
}
