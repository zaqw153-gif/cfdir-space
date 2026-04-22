import React, { useState } from 'react';
import { Users, Coffee, Monitor, Video, X, MapPin, ChevronRight, Layout, Presentation, BrainCircuit, Mic, Library, ExternalLink, ShoppingCart } from 'lucide-react';

const App = () => {
  const [selectedZone, setSelectedZone] = useState(null);

  // 1. 標竿學習參考資料
  const references = [
    { 
      title: "文藻外語大學 空間規劃標竿案例", 
      url: "https://a001.wzu.edu.tw/article/526219",
      source: "標竿學習：校外參訪案例紀錄"
    },
    { 
      title: "國立高雄大學", 
      url: "https://ga.nuk.edu.tw/p/405-1010-13036,c512.php?Lang=zh-tw",
      source: "標竿學習：校外參訪案例紀錄"
    },
    { 
      title: "台東女子高級中學", 
      url: "https://ws.moe.edu.tw/001/Upload/1/relpic/7632/84589/3969ce4e-fd7c-40a8-b0ff-50dc7c9b57ac.jpg",
      source: "標竿學習：校外參訪案例紀錄"
    }

  ];

  // 2. 空間設備採購參考 (新增加區塊資料)
  const shoppingLinks = [
    { 
      title: "移動式多角形組合桌 (共創大廳用)", 
      url: "https://reurl.cc/YDYAjx", // 請替換為實際採購連結
      source: "參考規格：具備輪組、可拼裝與收折"
    },
    { 
      title: "吧檯桌椅", 
      url: "https://reurl.cc/N2Y7px", // 請替換為實際採購連結
      source: "參考規格：支援無線投影與大面積拼接"
    },
    { 
      title: "洽談圓桌", 
      url: "https://reurl.cc/vEQZeN", // 請替換為實際採購連結
      source: "參考規格：耐髒汙材質、高度可調"
    }
  ];

  const zones = [
    { 
      id: 'hall', 
      name: '師生職共創大廳', 
      size: '13坪', 
      color: 'bg-blue-600', 
      lightColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      icon: <Users size={20} />,
      desc: '激盪區：整合行政專案協作與自主學習展示。',
      layout: [
        { label: '成果展示投影牆/白板', pos: 'bottom-0 left-12 w-3/4 h-3', bg: 'bg-slate-800', textColor: 'text-white' },
        { label: '成果展示投影牆/白板', pos: 'top-0 left-12 w-3/4 h-3', bg: 'bg-slate-800', textColor: 'text-white' },
        { label: '綜合共創大桌 (移動式多角形桌)', icon: <Users size={14} />, pos: 'top-12 right-6 w-2/5 h-2/3', bg: 'bg-blue-200/80', textColor: 'text-blue-900' },
        { label: '學生自主學習共創角(3-4人)', icon: <BrainCircuit size={14} />, pos: 'top-35 left-28 w-1/5 h-1/5', bg: 'bg-blue-100', textColor: 'text-blue-700' },
        { label: '學生自主學習共創角(3-4人)', icon: <BrainCircuit size={14} />, pos: 'top-60 left-6 w-1/5 h-1/5', bg: 'bg-blue-100', textColor: 'text-blue-700' },
        { label: '學生自主學習共創角(3-4人)', icon: <BrainCircuit size={14} />, pos: 'top-12 left-6 w-1/5 h-1/5', bg: 'bg-blue-100', textColor: 'text-blue-700' },
      ],
      services: [
        { title: '行政共創', detail: '配置可移動大桌，供同仁跨組專案討論。 可移動 可依照人數調整' },
        { title: '成果展示', detail: '牆面虛擬展覽投影/每學年固定資訊。' }
      ]
    },
    { 
      id: 'lounge', 
      name: '交流沙龍', 
      size: '8坪', 
      color: 'bg-orange-500', 
      lightColor: 'bg-orange-50',
      textColor: 'text-orange-600',
      icon: <Coffee size={20} />,
      desc: '溫馨角：對話。',
      layout: [
        { label: '咖啡吧檯(高角桌椅)', icon: <Coffee size={12} />, pos: 'top-0 right-0 w-1/3 h-full', bg: 'bg-orange-200', textColor: 'text-orange-900' },
        { label: '諮詢區', pos: 'bottom-4 left-4 w-1/5 h-1/3', bg: 'bg-orange-100', textColor: 'text-orange-700' }
      ],
      services: [
        { title: '同仁休息站', detail: '高角桌椅*6。' },
        { title: '師生諮詢', detail: '1對1/三組_可沙發或圓桌。' }
      ]
    },
    { 
      id: 'lab', 
      name: '資訊實作室', 
      size: '8坪', 
      color: 'bg-purple-600', 
      lightColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      icon: <Monitor size={20} />,
      desc: '孵化器：數位與創新翻轉。',
      layout: [
        { label: '資訊聚集區', icon: <BrainCircuit size={12} />, pos: 'top-4 left-4 w-3/4 h-1/5', bg: 'bg-purple-200', textColor: 'text-purple-900' },
        { label: '數位實作', icon: <Monitor size={12} />, pos: 'bottom-4 right-4 w-1/3 h-1/2', bg: 'bg-purple-100', textColor: 'text-purple-700' }
      ],
      services: [
        { title: '教與學資源匯聚區', detail: '綜合整理中心資源，例如DM、流程圖等。' },
        { title: '數位產出', detail: '數位工作討論與實作。' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-12 font-sans text-slate-900">
      <header className="max-w-6xl mx-auto mb-12 flex flex-col items-center">
        <div className="flex items-center gap-2 mb-2 bg-white px-4 py-1.5 rounded-full shadow-sm border border-slate-200">
          <MapPin className="text-red-500" size={16} />
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Tzu Chi University CFDIR</span>
        </div>
        <h1 className="text-4xl font-black mb-4 text-center">自主學習空間規劃 平面示意原型</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest">規劃專員：Section Chief Lin Yu-Chen</p>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {zones.map((zone, index) => (
          <div 
            key={zone.id}
            onClick={() => setSelectedZone(zone)}
            className={`${index === 0 ? 'lg:col-span-12' : 'lg:col-span-6'} bg-white rounded-[2.5rem] p-8 border-2 border-slate-200 shadow-xl shadow-slate-300/20 hover:border-slate-300 transition-all cursor-pointer group flex flex-col lg:flex-row gap-8 relative overflow-hidden`}
          >
            <div className={`w-full ${index === 0 ? 'lg:w-3/5' : 'lg:w-1/2'} aspect-[16/10] bg-slate-50 rounded-[1.5rem] relative overflow-hidden border border-slate-100 shadow-inner`}>
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgdmlld0JveD0iMCAwIDIwIDIwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNlMmU4ZjAiIGZpbGwtb3BhY2l0eT0iMC41Ij48cGF0aCBkPSJNMCAwaDguMXY4LjFIMFYwem0wIDEwaDguMXY4LjFIMFYwem0xMCAwaDguMXY4LjFIMTBWMHptMCAxMGg4LjF2OC4xSDEwVjB6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50"></div>
              {zone.layout.map((item, i) => (
                <div 
                  key={i} 
                  className={`absolute ${item.pos} ${item.bg} border border-white/80 rounded-2xl flex flex-col items-center justify-center p-3 text-center shadow-lg shadow-black/5 animate-in fade-in zoom-in-90 duration-500`}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {item.icon && <div className={`${item.textColor} mb-1.5 opacity-80`}>{item.icon}</div>}
                  <span className={`text-[11px] font-extrabold ${item.textColor} leading-tight`}>{item.label}</span>
                </div>
              ))}
            </div>

            <div className={`w-full ${index === 0 ? 'lg:w-2/5' : 'lg:w-1/2'} flex flex-col justify-center`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2.5 ${zone.lightColor} ${zone.textColor} rounded-xl`}>{zone.icon}</div>
                <h2 className="text-2xl font-black">{zone.name}</h2>
              </div>
              <p className="text-slate-500 mb-6 leading-relaxed">{zone.desc}</p>
              <div className={`inline-flex items-center gap-2 font-bold text-sm ${zone.textColor} group-hover:gap-3 transition-all`}>
                查看詳細規劃 <ChevronRight size={16} />
              </div>
            </div>
          </div>
        ))}
      </main>

      {/* 標竿學習與設備採購參考區塊 */}
      <section className="max-w-6xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* 左側：標竿學習 */}
        <div>
          <div className="flex items-center gap-3 mb-6 px-4">
            <Library className="text-slate-400" size={24} />
            <h3 className="text-xl font-black text-slate-700 tracking-widest uppercase">標竿學習參考連結</h3>
          </div>
          <div className="flex flex-col gap-4">
            {references.map((ref, idx) => (
              <a 
                key={idx}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border-2 border-slate-200 rounded-[1.5rem] p-6 flex items-center justify-between hover:border-blue-400 hover:shadow-lg transition-all group"
              >
                <div className="flex items-center gap-5">
                  <div className="p-4 bg-slate-100 rounded-2xl group-hover:bg-blue-50 transition-colors">
                    <ExternalLink className="text-slate-400 group-hover:text-blue-500" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{ref.title}</h4>
                    <p className="text-xs text-slate-400 mt-1 font-medium">{ref.source}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* 右側：空間購買物品參考 */}
        <div>
          <div className="flex items-center gap-3 mb-6 px-4">
            <ShoppingCart className="text-slate-400" size={24} />
            <h3 className="text-xl font-black text-slate-700 tracking-widest uppercase">空間設備採購參考</h3>
          </div>
          <div className="flex flex-col gap-4">
            {shoppingLinks.map((shop, idx) => (
              <a 
                key={idx}
                href={shop.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border-2 border-slate-200 rounded-[1.5rem] p-6 flex items-center justify-between hover:border-emerald-400 hover:shadow-lg transition-all group"
              >
                <div className="flex items-center gap-5">
                  <div className="p-4 bg-slate-100 rounded-2xl group-hover:bg-emerald-50 transition-colors">
                    <ExternalLink className="text-slate-400 group-hover:text-emerald-500" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">{shop.title}</h4>
                    <p className="text-xs text-slate-400 mt-1 font-medium">{shop.source}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

      </section>

      {/* 詳情彈窗 */}
      {selectedZone && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-6 z-50">
          <div className="bg-white rounded-[3rem] p-10 max-w-lg w-full shadow-2xl relative">
            <button onClick={() => setSelectedZone(null)} className="absolute top-8 right-8 p-2 hover:bg-slate-100 rounded-full transition-colors">
              <X size={24} className="text-slate-400" />
            </button>
            <h2 className="text-2xl font-black mb-2">{selectedZone.name}</h2>
            <p className="text-sm text-slate-400 mb-8 tracking-widest uppercase">配置坪數：{selectedZone.size}</p>
            <div className="space-y-6 mb-8">
              {selectedZone.services.map((s, i) => (
                <div key={i} className="border-l-4 border-slate-100 pl-4 hover:border-blue-400 transition-colors">
                  <h4 className="font-bold text-slate-800 mb-1">{s.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{s.detail}</p>
                </div>
              ))}
            </div>
            <button onClick={() => setSelectedZone(null)} className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg active:scale-95 transition-transform ${selectedZone.color}`}>
              確認配置方案
            </button>
          </div>
        </div>
      )}

      <footer className="max-w-6xl mx-auto mt-20 py-10 border-t border-slate-200 text-center text-slate-400 text-xs font-bold tracking-[0.2em]">
        &copy; 2026 Tzu Chi University CFDIR | 規劃專員：Lin Yu-Chen Section Chief
      </footer>
    </div>
  );
};

export default App;