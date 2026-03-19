import { User, Bell, Shield, LifeBuoy, Languages, Moon, Volume2, TextSelect, ChevronRight, LogOut, Info } from "lucide-react";
import { Link } from "react-router";

export function Settings() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      
      {/* profile section */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-neutral-100 flex items-center gap-4">
        <div className="bg-green-100 p-4 rounded-full text-green-700 shrink-0">
          <User className="w-8 h-8" />
        </div>
        <div className="flex-1">
          <h2 className="font-bold text-xl text-neutral-800">Juan Dela Cruz</h2>
          <p className="text-sm text-neutral-500 font-medium">0917-123-4567</p>
          <div className="mt-2 flex items-center gap-1.5 bg-amber-50 text-amber-600 text-[10px] uppercase font-bold tracking-wider w-fit px-2 py-0.5 rounded-full border border-amber-200">
            <Shield className="w-3 h-3" /> Rehistradong Magsasaka
          </div>
        </div>
        <button className="p-2 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-neutral-700 transition-colors">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* settings list */}
      <div className="space-y-4">
        
        {/* wika / accessibility */}
        <div className="bg-white rounded-xl shadow-sm border border-neutral-100 overflow-hidden divide-y divide-neutral-100">
          <div className="p-3 bg-neutral-50 border-b border-neutral-200">
            <h3 className="font-bold text-xs text-neutral-500 uppercase tracking-wider">Wika at Aksesibilidad (Language & Accessibility)</h3>
          </div>
          
          <button className="w-full flex items-center justify-between p-4 hover:bg-neutral-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                <Languages className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-neutral-800 text-sm">Piliin ang Wika (Language)</div>
                <div className="text-xs text-neutral-500 font-medium mt-0.5">Tagalog</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-neutral-400" />
          </button>
          
          <button className="w-full flex items-center justify-between p-4 hover:bg-neutral-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="bg-purple-50 p-2 rounded-lg text-purple-600">
                <TextSelect className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-neutral-800 text-sm">Laki ng Teksto (Text Size)</div>
                <div className="text-xs text-neutral-500 font-medium mt-0.5">Malaki (Large)</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-neutral-400" />
          </button>

          <div className="w-full flex items-center justify-between p-4 bg-white">
            <div className="flex items-center gap-3">
              <div className="bg-orange-50 p-2 rounded-lg text-orange-600">
                <Volume2 className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-neutral-800 text-sm">Basahin ng Malakas (Voice Reader)</div>
                <div className="text-xs text-neutral-500 font-medium mt-0.5">Naka-on</div>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
            </label>
          </div>
        </div>

        {/* preferences */}
        <div className="bg-white rounded-xl shadow-sm border border-neutral-100 overflow-hidden divide-y divide-neutral-100">
          <div className="p-3 bg-neutral-50 border-b border-neutral-200">
            <h3 className="font-bold text-xs text-neutral-500 uppercase tracking-wider">Mga Kagustuhan (Preferences)</h3>
          </div>
          
          <button className="w-full flex items-center justify-between p-4 hover:bg-neutral-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="bg-rose-50 p-2 rounded-lg text-rose-600">
                <Bell className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-neutral-800 text-sm">Notipikasyon (Notifications)</div>
                <div className="text-xs text-neutral-500 font-medium mt-0.5">Panahon, Paalala sa Tanim</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-neutral-400" />
          </button>

          <div className="w-full flex items-center justify-between p-4 bg-white">
            <div className="flex items-center gap-3">
              <div className="bg-slate-100 p-2 rounded-lg text-slate-700">
                <Moon className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-neutral-800 text-sm">Madilim na Tema (Dark Mode)</div>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
            </label>
          </div>
        </div>

        {/* support */}
        <div className="bg-white rounded-xl shadow-sm border border-neutral-100 overflow-hidden divide-y divide-neutral-100">
          <div className="p-3 bg-neutral-50 border-b border-neutral-200">
            <h3 className="font-bold text-xs text-neutral-500 uppercase tracking-wider">Tulong (Support)</h3>
          </div>
          
          <button className="w-full flex items-center justify-between p-4 hover:bg-neutral-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600">
                <LifeBuoy className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-neutral-800 text-sm">Tawagan ang Suporta (Call Help)</div>
                <div className="text-xs text-neutral-500 font-medium mt-0.5">Kausapin ang DA Rep</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-neutral-400" />
          </button>
          
          <button className="w-full flex items-center justify-between p-4 hover:bg-neutral-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="bg-sky-50 p-2 rounded-lg text-sky-600">
                <Info className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-neutral-800 text-sm">Tungkol sa App (About App)</div>
                <div className="text-xs text-neutral-500 font-medium mt-0.5">Bersyon 1.0.4</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-neutral-400" />
          </button>
        </div>

      </div>

      <button className="w-full py-4 mt-2 mb-8 text-red-600 font-bold bg-white border border-red-100 rounded-xl shadow-sm hover:bg-red-50 flex justify-center items-center gap-2 transition-colors">
        <LogOut className="w-5 h-5" /> Mag-logout (Sign Out)
      </button>

    </div>
  );
}
