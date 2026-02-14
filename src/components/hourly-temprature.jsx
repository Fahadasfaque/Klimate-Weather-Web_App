import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { format } from "date-fns";

export function HourlyTemperature({ data }) {
  const chartData = data.list
    .slice(0, 8)
    .map((item) => ({
      time: format(new Date(item.dt * 1000), "ha"),
      temp: Math.round(item.main.temp),
      feels_like: Math.round(item.main.feels_like),
    }));

  return (
    <section className="glass rounded-3xl p-6 relative h-fit flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-lg">Today's Temperature</h3>
      </div>
      <div className="h-[200px] w-full relative mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="50%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              padding={{ left: 10, right: 10 }}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}°`}
              hide
            />
            <Tooltip
              cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2 }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="rounded-xl border border-white/10 bg-black/80 backdrop-blur-md p-3 shadow-xl">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-slate-400 font-bold">
                            Temp
                          </span>
                          <span className="font-bold text-white text-lg">
                            {payload[0].value}°
                          </span>
                        </div>
                        {payload[1] && (
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-slate-400 font-bold">
                            Feels Like
                          </span>
                          <span className="font-bold text-slate-300 text-lg">
                            {payload[1].value}°
                          </span>
                        </div>
                        )}
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Line
              type="natural"
              dataKey="temp"
              stroke="url(#lineGrad)"
              strokeWidth={4}
              dot={false}
              className="chart-glow"
            />
            {/* <Line
              type="monotone"
              dataKey="feels_like"
              stroke="#64748b"
              strokeWidth={2}
              dot={false}
              strokeDasharray="5 5"
              strokeOpacity={0.5}
            /> */}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
