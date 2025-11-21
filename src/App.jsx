import React, { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown, Activity, BarChart2, RefreshCcw, Newspaper, Zap, Layers, Cpu, Sprout, Shield, Crown } from 'lucide-react';

const MarketDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date("2025-11-21T15:00:00"));
  const [selectedSector, setSelectedSector] = useState(null);

  // 模拟时钟
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(prev => new Date(prev.getTime() + 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 核心指数数据 (基于搜索结果真实数据)
  const indices = [
    {
      name: '上证指数',
      code: '000001',
      value: '3,834.89',
      change: -96.16,
      percent: -2.45,
      status: 'down',
      volume: '4.89亿手'
    },
    {
      name: '深证成指',
      code: '399001',
      value: '12,538.07',
      change: -678.22, 
      percent: -5.13, 
      status: 'down',
      volume: '5.12亿手'
    },
    {
      name: '创业板指',
      code: '399006',
      value: '2,920.08',
      change: -123.55,
      percent: -4.05, 
      status: 'down',
      volume: '1.88亿手'
    },
    {
      name: '科创50',
      code: '000688',
      value: '986.45',
      change: -28.45,
      percent: -2.80,
      status: 'down',
      volume: '0.76亿手'
    }
  ];

  // 板块数据
  const sectors = [
    { name: '种业', change: 3.24, flow: '+12.5亿', icon: Sprout, type: 'up' },
    { name: '银行', change: 0.85, flow: '+45.2亿', icon: Shield, type: 'up' },
    { name: '水产养殖', change: 1.12, flow: '+3.4亿', icon: Activity, type: 'up' },
    { name: '海南自贸', change: 0.45, flow: '+1.2亿', icon: Layers, type: 'up' },
    { name: '能源金属', change: -5.67, flow: '-28.9亿', icon: Zap, type: 'down' },
    { name: '存储芯片', change: -6.12, flow: '-34.5亿', icon: Cpu, type: 'down' },
    { name: '光伏设备', change: -4.89, flow: '-22.1亿', icon: Activity, type: 'down' },
    { name: '美容护理', change: -3.56, flow: '-8.7亿', icon: Activity, type: 'down' }
  ];

  // 真实新闻资讯
  const news = [
    { time: '15:21', source: '澎湃新闻', title: '外交部回应日方言论：应立即收回错误言论', tag: '宏观' },
    { time: '15:00', source: '股市直击', title: 'A股收评：沪指低开低走跌2.45% 创指跌超4% 下跌个股超5000家', tag: '收盘' },
    { time: '13:42', source: '喜娜AI', title: '大连圣亚(600593)触及跌停，游资撤离导致股价重挫', tag: '个股' },
    { time: '10:20', source: '新浪财经', title: '德明利(001309)跌停分析：三季报亏损叠加股东减持', tag: '个股' },
    { time: '09:47', source: '证券日报', title: '三大指数集体低开，能源金属板块领跌', tag: '盘面' },
    { time: '09:15', source: '央行', title: '10年期国债收益率微升，LPR维持3.00%不变', tag: '政策' },
  ];

  // 模拟分时图路径
  const chartPath = "M 0 30 Q 50 25 100 40 T 200 60 T 300 80 T 400 95 L 400 120 L 0 120 Z";
  const linePath = "M 0 30 Q 50 25 100 40 T 200 60 T 300 80 T 400 95";

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-yellow-500 selection:text-black">
      {/* 顶部导航栏 */}
      <header className="border-b border-yellow-600/30 bg-slate-900/95 sticky top-0 z-50 backdrop-blur shadow-lg shadow-yellow-900/10">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-yellow-500 to-yellow-700 p-1.5 rounded-md shadow-md shadow-yellow-500/20">
              <Crown size={20} className="text-white" />
            </div>
            <h1 className="text-lg font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200">
              中国股票群英会专属软件
              <span className="text-xs font-normal text-yellow-600/80 ml-2 border border-yellow-700/50 px-1.5 py-0.5 rounded">VIP专用版</span>
            </h1>
          </div>
          <div className="flex items-center space-x-6 text-sm text-slate-400">
            <div className="flex items-center space-x-2">
              <span className={`w-2 h-2 rounded-full animate-pulse ${currentTime.getSeconds() % 2 === 0 ? 'bg-green-500' : 'bg-green-900'}`}></span>
              <span className="text-xs text-slate-500">专线连接正常</span>
            </div>
            <div className="font-mono text-yellow-500/80">
              2025-11-21 (周五) {currentTime.toLocaleTimeString()}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 grid grid-cols-12 gap-4">
        
        {/* 左侧：核心指数 */}
        <div className="col-span-12 grid grid-cols-1 md:grid-cols-4 gap-4 mb-2">
          {indices.map((index, i) => (
            <div key={i} className="bg-slate-800 rounded-lg p-4 border border-slate-700 shadow-lg hover:border-yellow-600/30 transition-all relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity text-yellow-500">
                <BarChart2 size={48} />
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-slate-400 text-sm font-medium">{index.name}</h3>
                <span className="text-xs bg-slate-700 px-1.5 py-0.5 rounded text-slate-300">{index.code}</span>
              </div>
              <div className={`text-3xl font-bold mb-1 font-mono ${index.percent >= 0 ? 'text-red-500' : 'text-green-500'}`}>
                {index.value}
              </div>
              <div className="flex items-center space-x-3 text-sm font-medium">
                <span className={`${index.percent >= 0 ? 'text-red-400' : 'text-green-400'} flex items-center`}>
                  {index.percent >= 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                  {Math.abs(index.change)}
                </span>
                <span className={`${index.percent >= 0 ? 'text-red-400' : 'text-green-400'}`}>
                  {index.percent >= 0 ? '+' : ''}{index.percent}%
                </span>
              </div>
              <div className="mt-3 h-1 w-full bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${index.percent >= 0 ? 'bg-red-500' : 'bg-green-500'}`} 
                  style={{ width: `${Math.min(Math.abs(index.percent) * 20, 100)}%` }}
                ></div>
              </div>
              <div className="mt-2 text-xs text-slate-500 flex justify-between">
                <span>成交: {index.volume}</span>
                <span>{index.status === 'down' ? '放量下跌' : '缩量整理'}</span>
              </div>
            </div>
          ))}
        </div>

        {/* 左侧栏：分时图与市场分析 */}
        <div className="col-span-12 lg:col-span-8 space-y-4">
          
          {/* 上证综指分时走势 */}
          <div className="bg-slate-800 rounded-lg p-1 border border-slate-700">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700">
              <div className="flex items-center space-x-4">
                <h2 className="font-bold text-slate-100 flex items-center">
                    <span className="w-1 h-4 bg-yellow-500 mr-2 rounded-full"></span>
                    上证指数分时走势
                </h2>
                <div className="flex space-x-1 bg-slate-700 rounded p-0.5">
                  <button className="px-3 py-0.5 text-xs bg-yellow-600 rounded text-white shadow-sm">分时</button>
                  <button className="px-3 py-0.5 text-xs text-slate-400 hover:text-white transition-colors">日K</button>
                  <button className="px-3 py-0.5 text-xs text-slate-400 hover:text-white transition-colors">周K</button>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-xs text-slate-400">
                <span className="flex items-center"><span className="w-2 h-2 bg-white mr-1"></span>现价</span>
                <span className="flex items-center"><span className="w-2 h-2 bg-yellow-400 mr-1"></span>均价</span>
              </div>
            </div>
            <div className="h-80 w-full p-4 relative">
              <svg className="w-full h-full" viewBox="0 0 400 120" preserveAspectRatio="none">
                <line x1="0" y1="30" x2="400" y2="30" stroke="#334155" strokeWidth="0.5" strokeDasharray="4" />
                <line x1="0" y1="60" x2="400" y2="60" stroke="#334155" strokeWidth="0.5" strokeDasharray="4" />
                <line x1="0" y1="90" x2="400" y2="90" stroke="#334155" strokeWidth="0.5" strokeDasharray="4" />
                
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22c55e" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={chartPath} fill="url(#chartGradient)" />
                <path d={linePath} fill="none" stroke="#22c55e" strokeWidth="2" />
                <path d="M 0 35 L 400 100" fill="none" stroke="#eab308" strokeWidth="1" strokeDasharray="2" />
              </svg>
              
              <div className="absolute top-4 right-2 text-xs text-red-400">3900.00</div>
              <div className="absolute top-1/2 right-2 text-xs text-slate-500">3850.00</div>
              <div className="absolute bottom-4 right-2 text-xs text-green-400">3800.00</div>
              <div className="absolute bottom-0 left-0 text-xs text-slate-500">09:30</div>
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 text-xs text-slate-500">11:30/13:00</div>
              <div className="absolute bottom-0 right-0 text-xs text-slate-500">15:00</div>
            </div>
          </div>

          {/* 市场情绪与AI分析 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 涨跌分布 */}
            <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
              <h3 className="text-sm font-bold text-slate-200 mb-4 flex items-center">
                <Activity size={16} className="mr-2 text-blue-400" /> 
                市场情绪温度计
              </h3>
              <div className="flex justify-between items-end h-32 space-x-1">
                <div className="w-1/5 bg-gradient-to-t from-green-900 to-green-600 rounded-t opacity-90 relative group" style={{height: '85%'}}>
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-green-400 font-bold">跌停</span>
                </div>
                <div className="w-1/5 bg-gradient-to-t from-green-800 to-green-500 rounded-t opacity-70" style={{height: '60%'}}></div>
                <div className="w-1/5 bg-slate-700 rounded-t" style={{height: '10%'}}></div>
                <div className="w-1/5 bg-gradient-to-t from-red-800 to-red-500 rounded-t opacity-40" style={{height: '15%'}}></div>
                <div className="w-1/5 bg-gradient-to-t from-red-900 to-red-600 rounded-t opacity-30 relative" style={{height: '5%'}}>
                   <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-red-400 font-bold">涨停</span>
                </div>
              </div>
              <div className="mt-3 flex justify-between text-xs text-slate-400">
                <span>下跌家数: 5000+</span>
                <span>上涨家数: 320</span>
              </div>
              <div className="mt-2 text-xs text-center bg-blue-900/30 text-blue-300 p-1 rounded border border-blue-900/50">
                情绪评价: 极度恐慌
              </div>
            </div>

            {/* AI 异动分析 */}
            <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
              <h3 className="text-sm font-bold text-slate-200 mb-3 flex items-center">
                <Zap size={16} className="mr-2 text-yellow-400" /> 
                群英会·独家内参
              </h3>
              <div className="space-y-3">
                <div className="bg-slate-700/50 p-2 rounded border-l-2 border-green-500 hover:bg-slate-700 transition-colors">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-bold text-slate-200">德明利 (001309)</span>
                    <span className="text-xs bg-green-900 text-green-300 px-1 rounded">-10.00%</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    触及跌停。内部模型显示：三季报净利亏损2707万，叠加控股股东持续减持，建议会员规避。
                  </p>
                </div>
                <div className="bg-slate-700/50 p-2 rounded border-l-2 border-green-500 hover:bg-slate-700 transition-colors">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-bold text-slate-200">大连圣亚 (600593)</span>
                    <span className="text-xs bg-green-900 text-green-300 px-1 rounded">-10.00%</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    文旅板块回调，游资获利盘快速撤离导致踩踏，短期抛压极大。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 右侧栏：板块与新闻 */}
        <div className="col-span-12 lg:col-span-4 space-y-4">
          
          {/* 板块涨跌榜 */}
          <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
            <div className="p-3 border-b border-slate-700 bg-slate-800/50 flex justify-between items-center">
              <h3 className="font-bold text-slate-200">行业板块资金流向</h3>
              <RefreshCcw size={14} className="text-slate-500 cursor-pointer hover:text-slate-300" />
            </div>
            <div className="divide-y divide-slate-700">
              {sectors.map((item, idx) => (
                <div 
                  key={idx} 
                  className="p-3 flex items-center justify-between hover:bg-slate-700/50 cursor-pointer transition-colors group"
                  onMouseEnter={() => setSelectedSector(item.name)}
                  onMouseLeave={() => setSelectedSector(null)}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-1.5 rounded-lg ${item.type === 'up' ? 'bg-red-900/30 text-red-500' : 'bg-green-900/30 text-green-500'} group-hover:scale-110 transition-transform`}>
                      <item.icon size={16} />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-200">{item.name}</div>
                      <div className="text-xs text-slate-500">主力净流 {item.flow}</div>
                    </div>
                  </div>
                  <div className={`text-right font-mono font-bold ${item.type === 'up' ? 'text-red-500' : 'text-green-500'}`}>
                    {item.type === 'up' ? '+' : ''}{item.change}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 实时资讯 */}
          <div className="bg-slate-800 rounded-lg border border-slate-700 flex flex-col h-96">
            <div className="p-3 border-b border-slate-700 bg-slate-800/50 flex items-center">
              <Newspaper size={16} className="mr-2 text-yellow-500" />
              <h3 className="font-bold text-slate-200">VIP 专属电报</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar">
              {news.map((item, i) => (
                <div key={i} className="p-2 hover:bg-slate-700/30 rounded group cursor-default">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono text-slate-500 bg-slate-800 px-1 rounded border border-slate-700">{item.time}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                      item.tag === '个股' ? 'bg-yellow-900/30 text-yellow-500' :
                      item.tag === '收盘' ? 'bg-red-900/30 text-red-500' :
                      'bg-blue-900/30 text-blue-400'
                    }`}>{item.tag}</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-snug group-hover:text-white transition-colors">
                    {item.title}
                  </p>
                  <div className="mt-1 flex justify-between items-center">
                    <span className="text-[10px] text-slate-600">{item.source}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* 底部跑马灯 */}
      <footer className="bg-slate-950 border-t border-yellow-900/30 py-2 px-4 fixed bottom-0 w-full z-40 shadow-inner">
        <div className="flex items-center overflow-hidden whitespace-nowrap">
          <div className="flex animate-marquee space-x-8 text-xs font-mono">
            <span className="text-yellow-600 font-bold">[群英会提醒]</span>
            <span className="text-slate-400">机构观点: 东吴证券认为大盘短期将下探3900点整数关口</span>
            <span className="text-slate-400">财信证券: 慢牛根基未动摇，等待企稳信号</span>
            <span className="text-green-500">汇率: 离岸人民币 7.2584 (-0.015%)</span>
            <span className="text-red-500">商品: 纽约黄金 $2,784.50 (+0.45%)</span>
            <span className="text-green-500">北向资金: 净流出 89.5亿</span>
            <span className="text-slate-400">高盛: 维持2025年超配A股评级，预计2026年温和复苏</span>
          </div>
        </div>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #1e293b; 
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #475569; 
          border-radius: 2px;
        }
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default MarketDashboard;