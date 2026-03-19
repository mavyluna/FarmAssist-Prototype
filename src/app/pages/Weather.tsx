import { Droplets, Wind, Sun, CloudRain, Thermometer, MapPin } from "lucide-react";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, YAxis } from "recharts";

const forecastData = [
  { time: "06:00", temp: 24, rain: 10 },
  { time: "09:00", temp: 28, rain: 20 },
  { time: "12:00", temp: 32, rain: 5 },
  { time: "15:00", temp: 33, rain: 0 },
  { time: "18:00", temp: 30, rain: 40 },
  { time: "21:00", temp: 27, rain: 60 },
];

const dailyForecast = [
  { day: "Lunes (Mon)", temp: "33°/24°", icon: <Sun className="w-5 h-5 text-amber-500" /> },
  { day: "Martes (Tue)", temp: "31°/23°", icon: <CloudRain className="w-5 h-5 text-blue-500" /> },
  { day: "Miyerkules (Wed)", temp: "29°/23°", icon: <CloudRain className="w-5 h-5 text-blue-500" /> },
  { day: "Huwebes (Thu)", temp: "32°/24°", icon: <Sun className="w-5 h-5 text-amber-500" /> },
];

export function Weather() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      
      {/* location and temp */}
      <div className="text-center mt-2">
        <div className="inline-flex items-center gap-1.5 text-neutral-500 bg-neutral-100 px-3 py-1 rounded-full text-xs font-medium mb-3">
          <MapPin className="w-3.5 h-3.5" /> Batanes, Brgy. San Antonio
        </div>
        <h2 className="text-6xl font-light text-neutral-800">32°</h2>
        <p className="text-neutral-500 mt-1 font-medium">Mainit at Maasim (Partly Cloudy)</p>
        <p className="text-sm text-neutral-400 mt-1">H: 34° L: 24°</p>
      </div>

      {/* hourly chart */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-neutral-100">
        <h3 className="font-semibold text-neutral-800 text-sm mb-4">Oras-oras na Pagtaya (Hourly)</h3>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#737373' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#737373' }} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                labelStyle={{ fontWeight: 'bold', color: '#171717' }}
              />
              <Area type="monotone" dataKey="temp" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorTemp)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* farm metrics grid */}
      <div>
        <h3 className="font-bold text-neutral-800 text-lg mb-3">Mahalaga sa Taniman (Farming Metrics)</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-50 p-4 rounded-xl flex flex-col items-center justify-center text-center">
            <Droplets className="w-6 h-6 text-blue-500 mb-2" />
            <span className="text-xs text-blue-900/70 font-medium">Humidity</span>
            <span className="text-lg font-bold text-blue-900">78%</span>
            <span className="text-[10px] text-blue-700 mt-1">Mataas (High)</span>
          </div>
          
          <div className="bg-orange-50 p-4 rounded-xl flex flex-col items-center justify-center text-center">
            <Thermometer className="w-6 h-6 text-orange-500 mb-2" />
            <span className="text-xs text-orange-900/70 font-medium">Lupa (Soil Temp)</span>
            <span className="text-lg font-bold text-orange-900">28°C</span>
            <span className="text-[10px] text-orange-700 mt-1">Normal</span>
          </div>
          
          <div className="bg-sky-50 p-4 rounded-xl flex flex-col items-center justify-center text-center">
            <CloudRain className="w-6 h-6 text-sky-500 mb-2" />
            <span className="text-xs text-sky-900/70 font-medium">Pag-ulan (Precip)</span>
            <span className="text-lg font-bold text-sky-900">10 mm</span>
            <span className="text-[10px] text-sky-700 mt-1">Sapat (Adequate)</span>
          </div>
          
          <div className="bg-teal-50 p-4 rounded-xl flex flex-col items-center justify-center text-center">
            <Wind className="w-6 h-6 text-teal-500 mb-2" />
            <span className="text-xs text-teal-900/70 font-medium">Hangin (Wind)</span>
            <span className="text-lg font-bold text-teal-900">12 km/h</span>
            <span className="text-[10px] text-teal-700 mt-1">Mahina (Light)</span>
          </div>
        </div>
      </div>

      {/* 4-day forecast */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-100 p-4 mb-4">
        <h3 className="font-semibold text-neutral-800 text-sm mb-4">Susunod na Araw (Next Days)</h3>
        <div className="divide-y divide-neutral-100">
          {dailyForecast.map((day, i) => (
            <div key={i} className="py-3 flex items-center justify-between first:pt-0 last:pb-0">
              <span className="text-sm font-medium text-neutral-700">{day.day}</span>
              <div className="flex items-center gap-4">
                {day.icon}
                <span className="text-sm font-semibold w-16 text-right text-neutral-800">{day.temp}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
