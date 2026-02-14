import { Sunrise, Sunset, Compass, Gauge, Sun, Eye, Wind } from "lucide-react";
import { format } from "date-fns";

export function WeatherDetails({ data }) {
  const { wind, main, sys, visibility } = data;

  const formatTime = (timestamp) => {
    return format(new Date(timestamp * 1000), "h:mm a");
  };

  const getWindDirection = (degree) => {
    const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    const index =
      Math.round(((degree %= 360) < 0 ? degree + 360 : degree) / 45) % 8;
    return directions[index];
  };

  const details = [
    {
      title: "Sunrise",
      value: formatTime(sys.sunrise),
      icon: Sunrise,
      color: "text-orange-400",
      bgColor: "bg-slate-900/10 dark:bg-white/5",
    },
    {
      title: "Sunset",
      value: formatTime(sys.sunset),
      icon: Sunset,
      color: "text-indigo-400",
       bgColor: "bg-slate-900/10 dark:bg-white/5",
    },
    {
      title: "Wind Direction",
      value: `${getWindDirection(wind.deg)} (${wind.deg}°)`,
      icon: Compass,
      color: "text-emerald-400",
       bgColor: "bg-slate-900/10 dark:bg-white/5",
    },
    {
      title: "Pressure",
      value: `${main.pressure} hPa`,
      icon: Gauge,
      color: "text-purple-400",
       bgColor: "bg-slate-900/10 dark:bg-white/5",
    },
    {
        title: "Visibility",
        value: `${visibility / 1000} km`,
        icon: Eye,
        color: "text-red-400",
         bgColor: "bg-slate-900/10 dark:bg-white/5",
    },
    // Adding Cloudiness as a proxy for UV since UV data isn't in this specific API response object usually
     {
        title: "Clouds",
        value: `${data.clouds?.all ?? 0}%`,
        icon: Sun,
        color: "text-yellow-400",
         bgColor: "bg-slate-900/10 dark:bg-white/5",
    },

  ];

  return (
    <section className="glass rounded-3xl p-6">
      <h3 className="font-bold text-lg mb-6">Weather Details</h3>
      <div className="grid grid-cols-2 gap-4">
          {details.map((detail) => (
            <div
              key={detail.title}
               className={`p-4 rounded-2xl ${detail.bgColor} flex items-center gap-4 border border-white/5 transition-all hover:bg-white/10`}
            >
              <detail.icon className={`h-8 w-8 ${detail.color}`} />
              <div className="overflow-hidden">
                <p className="text-xs text-slate-500 font-bold uppercase truncate">{detail.title}</p>
                <p className="font-bold truncate">{detail.value}</p>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}
