'use client'

import { useEffect, useState } from 'react'
import Footer from '../components/Footer'

export default function Explore() {
  const [stocks, setStocks] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<any | null>(null)

  useEffect(() => {
    fetch('/api/stocks')
      .then(res => res.json())
      .then(data => setStocks(data.tokens || []))
  }, [])

  const filtered = stocks.filter(s =>
    s.symbol?.toLowerCase().includes(search.toLowerCase()) ||
    s.name?.toLowerCase().includes(search.toLowerCase())
  )

  const formatPrice = (p: any) => (p == null || isNaN(Number(p)) ? 'N/A' : Number(p).toFixed(2))
  const getLogo = (s: string) => `https://api.coinbase.com/v1/tokenized-stocks/images/${s}`

  return (
    <main className="min-h-screen p-4 sm:p-6 md:p-8 bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white">
      <div className="w-full max-w-7xl mx-auto">
        <div className="mb-6 flex flex-wrap gap-2 justify-center">
          <a href="/" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Trade</a>
          <a href="/explore" className="px-3 sm:px-4 py-2 rounded-xl bg-cyan-600 text-xs sm:text-sm">Explore</a>
          <a href="/swap" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Swap</a>
          <a href="/lend" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Lend & Stake</a>
          <a href="/launch" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Launch</a>
          <a href="/profile" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Profile</a>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-cyan-300 mb-6">Explore Stocks</h1>

        <input type="text" placeholder="Search stocks..." value={search} onChange={e => setSearch(e.target.value)} className="w-full mb-6 bg-slate-900/70 border border-slate-700 rounded-xl px-5 py-3 sm:py-4" />

        <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map(stock => (
            <div key={stock.symbol} onClick={() => setSelected(stock)} className="bg-slate-900/60 border border-slate-700 rounded-2xl p-4 cursor-pointer hover:border-cyan-500/50 transition">
              <div className="flex items-center gap-3">
                <img src={getLogo(stock.symbol)} alt="" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-800" onError={e => (e.target as HTMLImageElement).style.display = 'none'} />
                <div className="flex-1 min-w-0">
                  <div className="font-bold truncate">{stock.symbol}</div>
                  <div className="text-slate-400 text-xs sm:text-sm truncate">{stock.name}</div>
                </div>
                <div className="text-emerald-400 font-semibold">${formatPrice(stock.nav_price)}</div>
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={() => setSelected(null)}>
            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 max-w-md w-full" onClick={e => e.stopPropagation()}>
              <div className="flex items-center gap-4 mb-4">
                <img src={getLogo(selected.symbol)} alt="" className="w-12 h-12 rounded-full bg-slate-800" onError={e => (e.target as HTMLImageElement).style.display = 'none'} />
                <div>
                  <h2 className="text-xl font-bold">{selected.symbol}</h2>
                  <p className="text-slate-400 text-sm">{selected.name}</p>
                </div>
              </div>
              <p className="mb-4">Price: <span className="text-emerald-400">${formatPrice(selected.nav_price)}</span></p>
              <div className="flex gap-2">
                <a href={`https://aerodrome.finance/swap?to=${selected.contract_address}`} target="_blank" className="flex-1 bg-emerald-600 text-center py-2.5 rounded-xl">Buy</a>
                <button onClick={() => setSelected(null)} className="flex-1 bg-slate-700 py-2.5 rounded-xl">Close</button>
              </div>
            </div>
          </div>
        )}

        <Footer />
      </div>
    </main>
  )
}