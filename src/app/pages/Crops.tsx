import { useState } from "react";
import { Plus, CheckCircle2, Circle, Sprout, AlertCircle, Sun, Droplets, Leaf } from "lucide-react";
import { clsx } from "clsx";

const MOCK_CROPS = [
  { id: 1, name: "Palay (Rice)", var: "Dinorado", stage: "Vegetative", planted: "2024-03-01", harvest: "2024-06-15", status: "good" },
  { id: 2, name: "Kamatis (Tomato)", var: "Roma", stage: "Flowering", planted: "2024-04-10", harvest: "2024-07-01", status: "warning" },
  { id: 3, name: "Talong (Eggplant)", var: "Long Purple", stage: "Seedling", planted: "2024-05-01", harvest: "2024-08-10", status: "good" },
];

const MOCK_TASKS = [
  { id: 1, text: "Mag-dilig ng Palay (Water Rice)", crop: "Palay", due: "Ngayon (Today)", done: false, priority: "high" },
  { id: 2, text: "Bantayan ang uod sa Kamatis (Check pests)", crop: "Kamatis", due: "Ngayon (Today)", done: false, priority: "high" },
  { id: 3, text: "Maglagay ng Pataba (Fertilize)", crop: "Talong", due: "Bukas (Tomorrow)", done: false, priority: "med" },
  { id: 4, text: "Linisin ang paligid ng taniman (Weed)", crop: "Lahat (All)", due: "Linggo (Sunday)", done: true, priority: "low" },
];

export function Crops() {
  const [activeTab, setActiveTab] = useState("tasks");

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500 relative pb-10">
      
      {/* tabs */}
      <div className="flex p-1 bg-neutral-200 rounded-lg mb-6 sticky top-2 z-10">
        <button 
          onClick={() => setActiveTab("tasks")}
          className={clsx(
            "flex-1 py-2 text-sm font-medium rounded-md transition-all",
            activeTab === "tasks" ? "bg-white shadow-sm text-green-700" : "text-neutral-500 hover:text-neutral-700"
          )}
        >
          Mga Gawain (Tasks)
        </button>
        <button 
          onClick={() => setActiveTab("crops")}
          className={clsx(
            "flex-1 py-2 text-sm font-medium rounded-md transition-all",
            activeTab === "crops" ? "bg-white shadow-sm text-green-700" : "text-neutral-500 hover:text-neutral-700"
          )}
        >
          Aking Tanim (My Crops)
        </button>
      </div>

      {activeTab === "tasks" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-bold text-lg text-neutral-800">Gawin Ngayon (To-Do)</h2>
            <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full font-bold">2 Urgent</span>
          </div>
          
          <div className="space-y-3">
            {MOCK_TASKS.map(task => (
              <div key={task.id} className={clsx(
                "p-4 rounded-xl border transition-all flex items-start gap-3",
                task.done ? "bg-neutral-50 border-neutral-100 opacity-60" : "bg-white border-neutral-200 shadow-sm"
              )}>
                <button className="mt-0.5 shrink-0 hover:scale-110 transition-transform">
                  {task.done ? <CheckCircle2 className="w-6 h-6 text-green-500" /> : <Circle className="w-6 h-6 text-neutral-300" />}
                </button>
                <div className="flex-1">
                  <h3 className={clsx("font-semibold text-sm", task.done ? "line-through text-neutral-500" : "text-neutral-800")}>{task.text}</h3>
                  <div className="flex items-center gap-2 mt-1 text-xs font-medium">
                    <span className="text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{task.crop}</span>
                    <span className={clsx(
                      task.priority === "high" && !task.done ? "text-red-500" : "text-neutral-400"
                    )}>{task.due}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 bg-blue-50 border border-blue-100 p-4 rounded-xl flex gap-3">
            <div className="bg-white p-2 rounded-full h-fit text-blue-500 shadow-sm">
              <Sun className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-blue-900 text-sm">Tip (Paalala):</h4>
              <p className="text-xs text-blue-800/80 mt-1 leading-relaxed">
                Napakainit ngayon! Siguraduhing madiligan ang mga bagong tanim bago mag alas-diyes ng umaga (Water seedlings before 10 AM due to high heat).
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "crops" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-bold text-lg text-neutral-800">Mga Nakatanim (Planted)</h2>
          </div>
          
          <div className="space-y-4">
            {MOCK_CROPS.map(crop => (
              <div key={crop.id} className="bg-white p-4 rounded-xl border border-neutral-200 shadow-sm relative overflow-hidden">
                {crop.status === "warning" && (
                  <div className="absolute top-0 right-0 bg-amber-500 text-white p-1 rounded-bl-lg shadow-sm">
                    <AlertCircle className="w-4 h-4" />
                  </div>
                )}
                
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-xl text-green-600 shrink-0">
                    <Sprout className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-neutral-800 text-lg">{crop.name}</h3>
                    <p className="text-xs text-neutral-500 font-medium">Variety: {crop.var}</p>
                    
                    <div className="mt-3 bg-neutral-100 rounded-full h-2 w-full overflow-hidden">
                      <div className="bg-green-500 h-full" style={{ width: crop.stage === "Seedling" ? "20%" : crop.stage === "Vegetative" ? "50%" : "80%" }}></div>
                    </div>
                    <div className="flex justify-between mt-1 text-[10px] font-bold text-neutral-500 uppercase tracking-wider">
                      <span>Tanim (Planted)</span>
                      <span className="text-green-600">{crop.stage}</span>
                      <span>Ani (Harvest)</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-neutral-100">
                  <div className="flex items-center gap-2 text-xs text-neutral-600 font-medium">
                    <Droplets className="w-3.5 h-3.5 text-blue-500" /> Tubig: Araw-araw
                  </div>
                  <div className="flex items-center gap-2 text-xs text-neutral-600 font-medium">
                    <Leaf className="w-3.5 h-3.5 text-green-500" /> Pataba: Tuwing 2 Linggo
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FAB */}
      <button className="fixed bottom-20 left-1/2 -translate-x-1/2 w-14 h-14 bg-green-600 text-white rounded-full shadow-lg shadow-green-600/30 flex items-center justify-center hover:bg-green-700 hover:scale-105 active:scale-95 transition-all z-20">
        <Plus className="w-6 h-6" />
      </button>

    </div>
  );
}