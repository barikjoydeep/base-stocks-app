'use client'
import Footer from '../components/Footer'

export default function Lend() {
  const pools = [
    { symbol: 'NVDAc', name: 'NVIDIA', apy: '14.3%', tvl: '$2.4M' },
    { symbol: 'AAPLc', name: 'Apple', apy: '17.2%', tvl: '$1.8M' },
    { symbol: 'METAc', name: 'Meta', apy: '10.0%', tvl: '$980K' },
    { symbol: 'GOOGLc', name: 'Google', apy: '12.7%', tvl: '$1.5M' },
    { symbol: 'TSLAc', name: 'Tesla', apy: '9.8%', tvl: '$3.1M' },
    { symbol: 'AMZNc', name: 'Amazon', apy: '11.4%', tvl: '$1.2M' },
  ]

  const handleSupply = () => {
    window.open('https://app.aave.com/?marketName=proto_base_v3', '_blank')
  }

  return (
    <main className="min-h-screen p-4 sm:p-6 md:p-8 bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white">
      <div className="w-full max-w-7xl mx-auto">
        <div className="mb-6 flex flex-wrap gap-2 justify-center">
          <a href="/" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Trade</a>
          <a href="/explore" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Explore</a>
          <a href="/swap" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Swap</a>
          <a href="/lend" className="px-3 sm:px-4 py-2 rounded-xl bg-cyan-600 text-xs sm:text-sm">Lend & Stake</a>
          <a href="/launch" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Launch</a>
          <a href="/profile" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Profile</a>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-cyan-300 mb-2">Lend & Stake</h1>
        <p className="text-slate-300 text-sm sm:text-base mb-6">Earn yield by lending tokenized stocks on Base</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
          <div className="bg-slate-900/60 border border-slate-700 rounded-2xl p-4">
            <div className="text-slate-400 text-xs sm:text-sm">Total TVL</div>
            <div className="text-xl sm:text-2xl font-bold text-emerald-400">$10.98M</div>
          </div>
          <div className="bg-slate-900/60 border border-slate-700 rounded-2xl p-4">
            <div className="text-slate-400 text-xs sm:text-sm">Avg APY</div>
            <div className="text-xl sm:text-2xl font-bold text-cyan-400">12.6%</div>
          </div>
          <div className="bg-slate-900/60 border border-slate-700 rounded-2xl p-4 col-span-2 sm:col-span-1">
            <div className="text-slate-400 text-xs sm:text-sm">Active Pools</div>
            <div className="text-xl sm:text-2xl font-bold">{pools.length}</div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pools.map(p => (
            <div key={p.symbol} className="bg-slate-900/60 border border-slate-700 rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-4">
                <img src={`https://api.coinbase.com/v1/tokenized-stocks/images/${p.symbol}`} alt={p.symbol} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-800" onError={e => (e.target as HTMLImageElement).style.display = 'none'} />
                <div>
                  <div className="font-bold text-lg">{p.symbol}</div>
                  <div className="text-slate-400 text-sm">{p.name}</div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-slate-400">APY</span><span className="text-emerald-400 font-semibold">{p.apy}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">TVL</span><span>{p.tvl}</span></div>
              </div>
              <button onClick={handleSupply} className="w-full mt-4 bg-cyan-600 hover:bg-cyan-500 py-2.5 rounded-xl font-medium text-sm">Supply</button>
            </div>
          ))}
        </div>

        <Footer />
      </div>
    </main>
  )
}