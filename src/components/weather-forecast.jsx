import { ArrowDown, ArrowUp, Droplets, Wind, Calendar, Moon, Cloud, Sun } from "lucide-react";
import { format } from "date-fns";

export function WeatherForecast({ data }) {
  const dailyForecasts = data.list.reduce((acc, forecast) => {
    const date = format(new Date(forecast.dt * 1000), "yyyy-MM-dd");

    if (!acc[date]) {
      acc[date] = {
        temp_min: forecast.main.temp_min,
        temp_max: forecast.main.temp_max,
        humidity: forecast.main.humidity,
        wind: forecast.wind.speed,
        weather: forecast.weather[0],
        date: forecast.dt,
      };
    } else {
      acc[date].temp_min = Math.min(acc[date].temp_min, forecast.main.temp_min);
      acc[date].temp_max = Math.max(acc[date].temp_max, forecast.main.temp_max);
    }

    return acc;
  }, {});

  const nextDays = Object.values(dailyForecasts).slice(1, 8); // Get next 7 days if available

  const formatTemp = (temp) => `${Math.round(temp)}°`;

  const getWeatherIcon = (description) => {
      const lowerDesc = description.toLowerCase();
      if (lowerDesc.includes('clear') || lowerDesc.includes('sunny')) return <Sun className="h-5 w-5 text-yellow-500" />;
      if (lowerDesc.includes('rain')) return <Droplets className="h-5 w-5 text-blue-500" />;
      if (lowerDesc.includes('cloud')) return <Cloud className="h-5 w-5 text-slate-400" />;
      return <Moon className="h-5 w-5 text-indigo-400" />;
  }

  return (
    <section className="glass rounded-3xl p-6 h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-lg">7-Day Forecast</h3>
        <Calendar className="text-slate-500 h-5 w-5" />
      </div>
      <div className="space-y-3">
        {nextDays.map((day) => (
          <div
            key={day.date}
            className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between group hover:bg-white/10 transition-all cursor-default"
          >
            <div className="flex items-center gap-3">
              {getWeatherIcon(day.weather.description)}
              <div>
                <p className="text-sm font-bold text-foreground">
                  {format(new Date(day.date * 1000), "EEE, MMM d")}
                </p>
                <p className="text-[10px] text-slate-500 uppercase font-bold">
                  {day.weather.description}
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-sm font-bold text-foreground">
                <span className="text-blue-400">{formatTemp(day.temp_min)}</span>
                <span className="text-slate-500 mx-1">/</span>
                <span className="text-orange-400">{formatTemp(day.temp_max)}</span>
              </p>
              <p className="text-[10px] text-slate-500 font-medium">
                {day.humidity}% • {day.wind}m/s
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
