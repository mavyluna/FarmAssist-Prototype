import { ArrowRight, CloudRain, Droplets, Sun, Wind, ChevronRight, Sprout } from "lucide-react";
import { Link } from "react-router";

export function Home() {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* welcome banner */}
      <div className="h-32 rounded-2xl overflow-hidden relative shadow-sm mb-2">
        <img 
          src="https://images.unsplash.com/photo-1719020688858-f812336cf7aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtaW5nJTIwcGhpbGlwcGluZXN8ZW58MXx8fHwxNzczMzg1NjE0fDA&ixlib=rb-4.1.0&q=80&w=1080" 
          alt="Farming Philippines" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 to-transparent flex flex-col justify-end p-4">
          <h2 className="text-white font-bold text-xl drop-shadow-md">Kamusta, Juan!</h2>
          <p className="text-green-100 text-xs font-medium drop-shadow flex items-center gap-1">
            <Sun className="w-3 h-3 text-yellow-400" /> Magandang araw para magtanim.
          </p>
        </div>
      </div>

      {/* weather card */}
      <section className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-5 text-white shadow-lg relative overflow-hidden">
        <div className="absolute -top-10 -right-10 opacity-20">
          <Sun className="w-40 h-40" />
        </div>
        <div className="relative z-10 flex justify-between items-start">
          <div>
            <h2 className="text-sm font-medium text-blue-100">Ngayong Araw (Today)</h2>
            <div className="text-4xl font-bold mt-1 mb-2">32°C</div>
            <p className="text-sm">Bahagyang Maulap (Partly Cloudy)</p>
          </div>
          <div className="text-right">
            <CloudRain className="w-10 h-10 ml-auto mb-2" />
            <div className="text-xs text-blue-100 flex items-center justify-end gap-1">
              <Droplets className="w-3 h-3" /> 60% Humidity
            </div>
          </div>
        </div>
        
        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-blue-400/50 pt-3">
          <div className="text-center">
            <span className="block text-xs text-blue-100">Ulan (Rain)</span>
            <span className="text-sm font-semibold">10%</span>
          </div>
          <div className="text-center">
            <span className="block text-xs text-blue-100">Hangin (Wind)</span>
            <span className="text-sm font-semibold">12 km/h</span>
          </div>
          <div className="text-center">
            <span className="block text-xs text-blue-100">Lupa (Soil)</span>
            <span className="text-sm font-semibold">Tuyot (Dry)</span>
          </div>
        </div>
        
        <Link to="/weather" className="absolute bottom-3 right-4 flex items-center text-xs text-white/80 hover:text-white font-medium">
          Mas Detalyado <ArrowRight className="w-3 h-3 ml-1" />
        </Link>
      </section>

      {/* quick reminders / tasks */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-neutral-800 text-lg">Mga Gawain (Tasks)</h3>
          <Link to="/crops" className="text-green-600 text-sm font-semibold hover:underline">Lahat (All)</Link>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-neutral-100 divide-y divide-neutral-100">
          <div className="p-4 flex items-start gap-3">
            <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
              <Droplets className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-neutral-800 text-sm">Mag-dilig ng Palay (Water Rice)</h4>
              <p className="text-xs text-neutral-500 mt-0.5">Mababang moisture sa Lupa 3 (Low moisture in Lot 3)</p>
            </div>
            <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-full">Ngayon</span>
          </div>
          
          <div className="p-4 flex items-start gap-3">
            <div className="bg-green-100 p-2 rounded-lg text-green-600">
              <Wind className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-neutral-800 text-sm">Maglagay ng Pataba (Fertilize)</h4>
              <p className="text-xs text-neutral-500 mt-0.5">Kamatis - Pataasin ang Nitrogen</p>
            </div>
            <span className="text-[10px] font-medium text-neutral-500">Bukas</span>
          </div>
        </div>
      </section>

      {/* market ticker */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-neutral-800 text-lg">Presyo Ngayon (Market)</h3>
          <Link to="/market" className="text-green-600 text-sm font-semibold hover:underline">Detalye (Details)</Link>
        </div>
        
        <div className="flex gap-3 overflow-x-auto pb-2 snap-x hide-scrollbar">
          <div className="min-w-[140px] snap-center bg-white border border-neutral-200 rounded-xl p-3 shadow-sm flex flex-col items-center">
            <span className="text-xs text-neutral-500 mb-1">Palay (Dry)</span>
            <div className="text-lg font-bold text-neutral-800">₱22.50</div>
            <div className="text-[10px] text-green-600 flex items-center font-medium mt-1">
              <ArrowRight className="w-3 h-3 -rotate-45 mr-0.5" /> +₱0.50 mula kahapon
            </div>
          </div>
          
          <div className="min-w-[140px] snap-center bg-white border border-neutral-200 rounded-xl p-3 shadow-sm flex flex-col items-center">
            <span className="text-xs text-neutral-500 mb-1">Kamatis</span>
            <div className="text-lg font-bold text-neutral-800">₱85.00</div>
            <div className="text-[10px] text-red-500 flex items-center font-medium mt-1">
              <ArrowRight className="w-3 h-3 rotate-45 mr-0.5" /> -₱5.00 mula kahapon
            </div>
          </div>
          
          <div className="min-w-[140px] snap-center bg-white border border-neutral-200 rounded-xl p-3 shadow-sm flex flex-col items-center">
            <span className="text-xs text-neutral-500 mb-1">Talong</span>
            <div className="text-lg font-bold text-neutral-800">₱45.00</div>
            <div className="text-[10px] text-neutral-400 flex items-center font-medium mt-1">
              Walang pinagbago
            </div>
          </div>
        </div>
      </section>

      {/* farming tips banner */}
      <section>
        <Link to="/crops" className="block bg-green-50 border border-green-200 rounded-xl p-4 flex items-center justify-between hover:bg-green-100 transition-colors">
          <div className="flex gap-3 items-center">
            <div className="bg-white p-2 rounded-full shadow-sm text-green-600">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-green-900 text-sm">Tip ng Linggo (Tip of the Week)</h4>
              <p className="text-xs text-green-700 mt-0.5">Paghahanda bago umulan ng malakas...</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-green-600" />
        </Link>
      </section>
      
    </div>
  );
}
