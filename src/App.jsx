import React, { useState } from 'react';
import { 
  Layers, 
  Type, 
  Palette, 
  ChefHat, 
  ShoppingCart, 
  Check, 
  Minus, 
  Plus,
  RefreshCcw,
  Sparkles
} from 'lucide-react';

const COLORS = {
  flavors: {
    vanilla: { name: 'Classic Vanilla', class: 'bg-[#F3E5AB]', border: 'border-[#E6C98F]' },
    chocolate: { name: 'Rich Chocolate', class: 'bg-[#5D4037]', border: 'border-[#3E2723]' },
    strawberry: { name: 'Pink Strawberry', class: 'bg-[#F48FB1]', border: 'border-[#F06292]' },
    redVelvet: { name: 'Red Velvet', class: 'bg-[#B71C1C]', border: 'border-[#8e1616]' },
    lemon: { name: 'Zesty Lemon', class: 'bg-[#FFF59D]', border: 'border-[#FDD835]' },
  },
  frostings: {
    white: { name: 'Vanilla Buttercream', class: 'bg-white', text: 'text-gray-800' },
    chocolate: { name: 'Chocolate Ganache', class: 'bg-[#3E2723]', text: 'text-white' },
    pink: { name: 'Rose Swirl', class: 'bg-[#F8BBD0]', text: 'text-rose-900' },
    blue: { name: 'Sky Blue', class: 'bg-[#B3E5FC]', text: 'text-blue-900' },
    purple: { name: 'Lavender', class: 'bg-[#E1BEE7]', text: 'text-purple-900' },
  }
};

const TOPPINGS = [
  { id: 'sprinkles', name: 'Rainbow Sprinkles', price: 2, icon: '✨' },
  { id: 'berries', name: 'Fresh Berries', price: 5, icon: '🍓' },
  { id: 'choco_chips', name: 'Choco Chips', price: 3, icon: '🍪' },
  { id: 'candles', name: 'Candles', price: 4, icon: '🕯️' },
];

const SHAPES = [
  { id: 'round', name: 'Round', css: 'rounded-full' },
  { id: 'square', name: 'Square', css: 'rounded-md' },
];

export default function CakeBuilderApp() {
  const [config, setConfig] = useState({
    shape: 'round',
    layers: 2,
    flavor: 'vanilla',
    frosting: 'white',
    toppings: [],
    message: '',
    messageColor: '#000000',
  });

  const [activeTab, setActiveTab] = useState('base');

  // Helper to toggle array items
  const toggleTopping = (id) => {
    setConfig(prev => {
      const exists = prev.toppings.includes(id);
      return {
        ...prev,
        toppings: exists 
          ? prev.toppings.filter(t => t !== id)
          : [...prev.toppings, id]
      };
    });
  };

  const calculatePrice = () => {
    let base = 20;
    base += config.layers * 10;
    base += config.toppings.reduce((acc, curr) => {
      const t = TOPPINGS.find(item => item.id === curr);
      return acc + (t ? t.price : 0);
    }, 0);
    if (config.message) base += 5;
    return base;
  };

  const renderLayer = (index) => {
    const flavorStyle = COLORS.flavors[config.flavor];
    const widthPercent = 100 - (index * 5); // Tapering effect for stacked look if desired, or keep uniform
    
    // Determine shape styling
    const shapeClass = config.shape === 'round' ? 'rounded-[50%]' : 'rounded-lg';
    const isTopLayer = index === config.layers - 1;

    return (
      <div 
        key={index}
        className={`relative flex items-center justify-center transition-all duration-500 ease-in-out`}
        style={{
          width: `${config.shape === 'round' ? 240 : 220}px`,
          height: '60px',
          zIndex: config.layers - index,
          marginTop: '-10px' // Overlap slightly to look connected
        }}
      >
        {/* The Sponge Layer */}
        <div className={`
          w-full h-full shadow-lg relative overflow-hidden
          ${flavorStyle.class} 
          ${flavorStyle.border} border-b-4 border-r-4
          ${config.shape === 'round' ? 'rounded-2xl' : 'rounded-md'}
        `}>
          {/* Inner texture detail */}
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        </div>

        {/* Frosting / Filling between layers */}
        {!isTopLayer && (
           <div className={`absolute -top-2 w-[102%] h-4 ${COLORS.frostings[config.frosting].class} rounded-full opacity-90 shadow-sm z-10`}></div>
        )}

        {/* Top Frosting (Only on top layer) */}
        {isTopLayer && (
          <div className={`
            absolute -top-1 w-[104%] h-[120%] 
            ${COLORS.frostings[config.frosting].class}
            ${config.shape === 'round' ? 'rounded-[50%] rounded-b-[30px]' : 'rounded-t-lg rounded-b-[20px]'}
            shadow-md flex items-center justify-center text-center p-4
            transition-colors duration-300
          `}>
             {/* Drips Effect */}
             <div className="absolute -bottom-2 w-full flex justify-around opacity-90">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className={`w-6 h-6 rounded-full ${COLORS.frostings[config.frosting].class}`}></div>
                ))}
             </div>

             {/* Toppings Container */}
             <div className="absolute inset-0 z-20 overflow-hidden rounded-[inherit]">
               {config.toppings.includes('sprinkles') && (
                 <div className="absolute inset-0 opacity-70" style={{ backgroundImage: 'radial-gradient(#ff0000 2px, transparent 2px), radial-gradient(#00ff00 2px, transparent 2px)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px' }}></div>
               )}
               {config.toppings.includes('berries') && (
                 <div className="absolute top-2 left-0 right-0 flex justify-center gap-4 flex-wrap">
                   {[...Array(5)].map((_, i) => <span key={i} className="text-xl drop-shadow-md">🍓</span>)}
                 </div>
               )}
               {config.toppings.includes('choco_chips') && (
                 <div className="absolute inset-0 flex justify-around flex-wrap p-4">
                   {[...Array(8)].map((_, i) => <span key={i} className="text-sm drop-shadow-sm rotate-45">🍫</span>)}
                 </div>
               )}
                {config.toppings.includes('candles') && (
                 <div className="absolute -top-10 left-0 right-0 flex justify-center gap-2">
                   {[...Array(config.layers)].map((_, i) => (
                      <div key={i} className="flex flex-col items-center animate-pulse">
                         <div className="w-2 h-4 bg-orange-400 rounded-full blur-[2px]"></div>
                         <div className="w-2 h-8 bg-blue-300 border border-blue-400 rounded-sm"></div>
                      </div>
                   ))}
                 </div>
               )}
             </div>

             {/* Message */}
             {config.message && (
               <div 
                  className={`relative z-30 font-handwriting text-lg font-bold leading-tight drop-shadow-sm`}
                  style={{ color: config.messageColor, fontFamily: 'cursive' }}
               >
                 {config.message}
               </div>
             )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-rose-50 font-sans text-slate-800 selection:bg-rose-200">
      
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ChefHat className="text-rose-500" size={28} />
            <h1 className="text-xl font-bold bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
              CakeCraft
            </h1>
          </div>
          <div className="flex items-center gap-4 bg-rose-100 px-4 py-1.5 rounded-full">
            <span className="text-sm font-semibold text-rose-700">Total:</span>
            <span className="text-xl font-bold text-rose-800">${calculatePrice()}</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Visual Preview */}
        <div className="lg:col-span-7 flex flex-col gap-6 order-1 lg:order-1">
          <div className="bg-white rounded-3xl shadow-xl border border-rose-100 min-h-[500px] flex items-center justify-center relative overflow-hidden bg-grid-slate-100">
            {/* Background elements */}
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#d1d5db_1px,transparent_1px)] [background-size:16px_16px]"></div>
            
            <div className="relative flex flex-col-reverse items-center transform scale-100 md:scale-125 transition-transform">
              {/* Render Layers in Reverse order for stacking */}
              {[...Array(config.layers)].map((_, i) => renderLayer(i))}
              
              {/* Cake Stand */}
              <div className="mt-[-5px] z-0 flex flex-col items-center">
                 <div className="w-64 h-4 bg-slate-200 rounded-full shadow-md border border-slate-300"></div>
                 <div className="w-4 h-16 bg-slate-300 shadow-inner"></div>
                 <div className="w-32 h-4 bg-slate-200 rounded-full shadow-lg border border-slate-300"></div>
              </div>
            </div>

            <div className="absolute bottom-4 right-4 text-xs text-slate-400">
              Preview Mode
            </div>
          </div>
        </div>

        {/* Right Column: Controls */}
        <div className="lg:col-span-5 flex flex-col gap-4 order-2 lg:order-2 h-fit">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
            
            {/* Tab Navigation */}
            <div className="flex border-b border-slate-100">
              {[
                { id: 'base', icon: Layers, label: 'Base' },
                { id: 'frosting', icon: Palette, label: 'Frosting' },
                { id: 'toppings', icon: Sparkles, label: 'Decor' },
                { id: 'text', icon: Type, label: 'Message' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors
                    ${activeTab === tab.id ? 'bg-rose-50 text-rose-600 border-b-2 border-rose-500' : 'text-slate-500 hover:bg-slate-50'}
                  `}
                >
                  <tab.icon size={18} />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-6 min-h-[300px]">
              
              {/* BASE TAB */}
              {activeTab === 'base' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">Shape</label>
                    <div className="grid grid-cols-2 gap-3">
                      {SHAPES.map(s => (
                        <button
                          key={s.id}
                          onClick={() => setConfig({ ...config, shape: s.id })}
                          className={`p-3 border rounded-xl flex items-center justify-center gap-2 transition-all
                            ${config.shape === s.id ? 'border-rose-500 bg-rose-50 text-rose-700 ring-1 ring-rose-500' : 'border-slate-200 hover:border-rose-200'}
                          `}
                        >
                          <div className={`w-6 h-6 bg-slate-300 ${s.css}`}></div>
                          {s.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">Size (Layers)</label>
                    <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-xl border border-slate-200">
                      <button 
                        onClick={() => setConfig(p => ({...p, layers: Math.max(1, p.layers - 1)}))}
                        className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm hover:text-rose-500 disabled:opacity-50"
                        disabled={config.layers <= 1}
                      >
                        <Minus size={16} />
                      </button>
                      <div className="flex-1 text-center font-bold text-lg">{config.layers} Layers</div>
                      <button 
                         onClick={() => setConfig(p => ({...p, layers: Math.min(5, p.layers + 1)}))}
                         className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm hover:text-rose-500 disabled:opacity-50"
                         disabled={config.layers >= 5}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  <div>
                     <label className="block text-sm font-semibold text-slate-700 mb-3">Sponge Flavor</label>
                     <div className="grid grid-cols-1 gap-2">
                       {Object.entries(COLORS.flavors).map(([key, val]) => (
                         <button
                           key={key}
                           onClick={() => setConfig({ ...config, flavor: key })}
                           className={`flex items-center gap-3 p-2 rounded-lg border transition-all text-left
                             ${config.flavor === key ? 'border-rose-500 bg-rose-50 ring-1 ring-rose-500' : 'border-transparent hover:bg-slate-50'}
                           `}
                         >
                           <div className={`w-8 h-8 rounded-full shadow-sm border ${val.class} ${val.border}`}></div>
                           <span className="text-sm font-medium">{val.name}</span>
                         </button>
                       ))}
                     </div>
                  </div>
                </div>
              )}

              {/* FROSTING TAB */}
              {activeTab === 'frosting' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">Frosting Color</label>
                    <div className="grid grid-cols-3 gap-3">
                      {Object.entries(COLORS.frostings).map(([key, val]) => (
                        <button
                          key={key}
                          onClick={() => setConfig({ ...config, frosting: key })}
                          className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all
                            ${config.frosting === key ? 'border-rose-500 bg-rose-50 ring-1 ring-rose-500' : 'border-slate-200 hover:bg-slate-50'}
                          `}
                        >
                          <div className={`w-10 h-10 rounded-full shadow-inner ${val.class} border border-black/5`}></div>
                          <span className="text-xs font-medium text-center">{val.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TOPPINGS TAB */}
              {activeTab === 'toppings' && (
                 <div className="space-y-4">
                   <label className="block text-sm font-semibold text-slate-700 mb-3">Select Toppings</label>
                   {TOPPINGS.map((t) => (
                     <button
                       key={t.id}
                       onClick={() => toggleTopping(t.id)}
                       className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all
                         ${config.toppings.includes(t.id) ? 'border-rose-500 bg-rose-50 text-rose-700 shadow-sm' : 'border-slate-200 hover:border-rose-200'}
                       `}
                     >
                       <div className="flex items-center gap-3">
                         <span className="text-2xl">{t.icon}</span>
                         <div className="text-left">
                            <div className="font-medium text-sm">{t.name}</div>
                            <div className="text-xs text-slate-500">+${t.price}</div>
                         </div>
                       </div>
                       {config.toppings.includes(t.id) && <Check size={18} className="text-rose-500" />}
                     </button>
                   ))}
                 </div>
              )}

              {/* TEXT TAB */}
              {activeTab === 'text' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">Message on Cake</label>
                    <input
                      type="text"
                      maxLength={20}
                      placeholder="e.g. Happy Birthday!"
                      value={config.message}
                      onChange={(e) => setConfig({ ...config, message: e.target.value })}
                      className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                    <div className="text-right text-xs text-slate-400 mt-1">
                      {config.message.length}/20 chars
                    </div>
                  </div>

                  <div>
                     <label className="block text-sm font-semibold text-slate-700 mb-3">Message Color</label>
                     <div className="flex gap-2 flex-wrap">
                        {['#000000', '#FFFFFF', '#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'].map(color => (
                          <button
                            key={color}
                            onClick={() => setConfig({...config, messageColor: color})}
                            style={{ backgroundColor: color }}
                            className={`w-8 h-8 rounded-full border border-slate-200 shadow-sm transition-transform hover:scale-110
                               ${config.messageColor === color ? 'ring-2 ring-offset-2 ring-slate-400' : ''}
                            `}
                          />
                        ))}
                     </div>
                  </div>
                </div>
              )}

            </div>

            {/* Action Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100">
               <button className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-rose-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                 <ShoppingCart size={20} />
                 Add to Cart - ${calculatePrice()}
               </button>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}