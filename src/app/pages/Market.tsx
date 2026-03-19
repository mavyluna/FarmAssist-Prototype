import { TrendingUp, TrendingDown, Minus, Search, ArrowRight } from "lucide-react";

const MARKET_DATA = [
  { id: 1, name: "Palay (Dry)", price: "₱22.50", unit: "per kg", trend: "up", change: "+₱0.50", demand: "High" },
  { id: 2, name: "Kamatis", price: "₱85.00", unit: "per kg", trend: "down", change: "-₱5.00", demand: "Low" },
  { id: 3, name: "Talong", price: "₱45.00", unit: "per kg", trend: "stable", change: "0", demand: "Stable" },
  { id: 4, name: "Kalabasa", price: "₱30.00", unit: "per kg", trend: "up", change: "+₱2.00", demand: "High" },
  { id: 5, name: "Ampalaya", price: "₱65.00", unit: "per kg", trend: "down", change: "-₱3.00", demand: "Low" },
  { id: 6, name: "Sitaw", price: "₱50.00", unit: "per bundle", trend: "up", change: "+₱5.00", demand: "High" },
];

export function Market() {
  return (
    <div className="flex flex-col gap-5 animate-in fade-in duration-500 pb-10">
      
      {/* header image */}
      <div className="h-40 rounded-2xl overflow-hidden relative shadow-sm">
        <img 
          src="https://images.unsplash.com/photo-1690934164598-99267828e900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJrZXQlMjB2ZWdldGFibGVzJTIwYmFza2V0fGVufDF8fHx8MTc3MzM4NTYxNHww&ixlib=rb-4.1.0&q=80&w=1080" 
          alt="Market Vegetables" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
          <h2 className="text-white font-bold text-2xl drop-shadow-md">Presyo sa Merkado</h2>
          <p className="text-neutral-200 text-sm font-medium drop-shadow">Batanes Local Market</p>
        </div>
      </div>

      {/* search bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-neutral-400">
          <Search className="w-5 h-5" />
        </div>
        <input 
          type="text" 
          placeholder="Hanapin ang pananim (Search crop)..." 
          className="w-full bg-white border border-neutral-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent shadow-sm"
        />
      </div>

      {/* market ticker / hot items */}
      <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 flex items-start gap-3 shadow-sm">
        <div className="bg-white p-2 rounded-full text-orange-500 shadow-sm shrink-0">
          <TrendingUp className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-orange-900 text-sm">Mataas na Demand (Hot!)</h4>
          <p className="text-xs text-orange-800/80 mt-1">
            Naghahanap ang mga mamimili ng <strong className="font-bold">Kalabasa</strong> at <strong className="font-bold">Sitaw</strong> ngayon. 
          </p>
        </div>
      </div>

      {/* price list */}
      <div>
        <div className="flex justify-between items-end mb-3">
          <h3 className="font-bold text-neutral-800 text-lg">Pangkalahatang Presyo</h3>
          <span className="text-xs text-neutral-500 font-medium">Na-update: 2 oras ang nakalipas</span>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-neutral-100 overflow-hidden divide-y divide-neutral-100">
          {MARKET_DATA.map((item) => (
            <div key={item.id} className="p-4 flex items-center justify-between hover:bg-neutral-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg flex items-center justify-center ${
                  item.trend === "up" ? "bg-green-100 text-green-600" : 
                  item.trend === "down" ? "bg-red-100 text-red-600" : 
                  "bg-neutral-100 text-neutral-500"
                }`}>
                  {item.trend === "up" ? <TrendingUp className="w-5 h-5" /> : 
                   item.trend === "down" ? <TrendingDown className="w-5 h-5" /> : 
                   <Minus className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="font-bold text-neutral-800">{item.name}</h4>
                  <div className="text-xs font-medium mt-0.5 flex items-center gap-2">
                    <span className="text-neutral-500">{item.unit}</span>
                    {item.demand === "High" && <span className="text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">Mabenta</span>}
                  </div>
                </div>
              </div>
              <div className="text-right flex flex-col items-end">
                <span className="font-bold text-lg text-neutral-800">{item.price}</span>
                <span className={`text-xs font-bold flex items-center mt-0.5 ${
                  item.trend === "up" ? "text-green-600" : 
                  item.trend === "down" ? "text-red-500" : 
                  "text-neutral-400"
                }`}>
                  {item.change !== "0" && item.change}
                  {item.change === "0" && "Walang pagbabago"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <button className="w-full py-3 bg-neutral-100 text-neutral-700 font-bold rounded-xl text-sm hover:bg-neutral-200 transition-colors flex justify-center items-center gap-2 mt-2">
        Tignan ang Historya (View History) <ArrowRight className="w-4 h-4" />
      </button>

    </div>
  );
}
