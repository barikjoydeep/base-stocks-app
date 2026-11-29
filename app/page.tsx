'use client'

import { useEffect, useState } from 'react'
import { useAccount, useConnect, useDisconnect, useBalance, useReadContracts } from 'wagmi'
import { erc20Abi } from 'viem'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import Footer from './components/Footer'

export default function Home() {
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()

  const [stocks, setStocks] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<any | null>(null)
  const [mounted, setMounted] = useState(false)
  const [activityData, setActivityData] = useState<any[]>([])
  const [showBanner, setShowBanner] = useState(true)

  const { data: ethBalance } = useBalance({ address, chainId: 8453, query: { enabled: isConnected } })

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    fetch('/api/stocks')
      .then(res => res.json())
      .then(data => setStocks(data.tokens || []))
  }, [])

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        const res = await fetch(`https://api.growthepie.com/v1/export/txcount.json?cachebust=${Date.now()}`)
        const data = await res.json()
        const baseData = data
          .filter((item: any) => item.origin_key === 'base')
          .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .slice(0, 10)
          .reverse()
        if (baseData.length > 0) {
          setActivityData(baseData.map((d: any) => ({
            date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            txs: Number(d.value) || 0
          })))
        }
      } catch {
        setActivityData([
          { date: 'Nov 25', txs: 10200000 },
          { date: 'Nov 26', txs: 9600000 },
          { date: 'Nov 27', txs: 11200000 },
          { date: 'Nov 28', txs: 9600000 },
          { date: 'Nov 29', txs: 9800000 },
        ])
      }
    }
    fetchActivity()
  }, [])

  const topStocks = stocks.slice(0, 12)
  const balanceContracts = topStocks.map(s => ({
    address: s.contract_address as `0x${string}`,
    abi: erc20Abi,
    functionName: 'balanceOf',
    args: [address as `0x${string}`],
  }))

  const { data: balances } = useReadContracts({
    contracts: isConnected && address ? balanceContracts : [],
    query: { enabled: isConnected && !!address && topStocks.length > 0 },
  })

  const getBalance = (index: number) => {
    if (!balances?.[index]?.result) return 0
    const raw = balances[index].result as bigint
    const decimals = topStocks[index]?.decimals || 8
    return Number(raw) / Math.pow(10, decimals)
  }

  const filtered = stocks.filter(s =>
    s.symbol?.toLowerCase().includes(search.toLowerCase()) ||
    s.name?.toLowerCase().includes(search.toLowerCase())
  )

  const formatPrice = (p: any) => (p == null || isNaN(Number(p)) ? 'N/A' : Number(p).toFixed(2))
  const getLogo = (s: string) => `https://api.coinbase.com/v1/tokenized-stocks/images/${s}`

  const portfolioTokens = topStocks.map((s, i) => ({
    ...s,
    balance: getBalance(i),
    value: getBalance(i) * (Number(s.nav_price) || 0),
  })).filter(t => t.balance > 0)

  const totalValue = portfolioTokens.reduce((sum, t) => sum + t.value, 0)

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white relative">
      <img 
        src="/mascot.png" 
        alt="Mascot" 
        className="fixed left-2 bottom-4 w-16 sm:w-20 md:w-24 z-40 drop-shadow-lg pointer-events-none"
      />

      {showBanner && (
        <div className="bg-cyan-600/90 text-white text-sm py-2.5 px-4 relative">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-center">
            <a href="https://x.com/joydeepbarik12" target="_blank" className="hover:underline font-medium">Follow us on X: @joydeepbarik12</a>
            <span className="hidden sm:inline text-white/60">•</span>
            <a href="https://t.me/barikjoydeep" target="_blank" className="hover:underline font-medium">Join Telegram: @barikjoydeep</a>
            <span className="hidden sm:inline text-white/60">•</span>
            <a href="mailto:joydeep.mf@gmail.com" className="hover:underline font-medium">Email: joydeep.mf@gmail.com</a>
          </div>
          <button onClick={() => setShowBanner(false)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white text-xl">×</button>
        </div>
      )}

      <div className="p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-7xl mx-auto">
          <div className="mb-6 flex flex-wrap gap-2 justify-center">
            <a href="/" className="px-3 sm:px-4 py-2 rounded-xl bg-cyan-600 text-xs sm:text-sm">Trade</a>
            <a href="/explore" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Explore</a>
            <a href="/swap" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Swap</a>
            <a href="/lend" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Lend & Stake</a>
            <a href="/launch" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Launch</a>
            <a href="/profile" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Profile</a>
          </div>

          <div className="mb-6">
            <h1 className="text-3xl sm:text-4xl font-bold text-cyan-300">Base Tokenized Stocks</h1>
            <p className="text-blue-200/70 text-sm">Stocks Maxxing Dashboard</p>
          </div>

          {isConnected && portfolioTokens.length > 0 && (
            <div className="mb-6 p-5 bg-slate-900/70 border border-cyan-700/30 rounded-2xl">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-cyan-300">Your Holdings</h2>
                <div className="text-right">
                  <div className="text-sm text-slate-400">Total Value</div>
                  <div className="text-2xl font-bold text-emerald-400">${totalValue.toFixed(2)}</div>
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {portfolioTokens.map(t => (
                  <div key={t.symbol} className="flex items-center gap-3 bg-slate-800/50 rounded-xl p-3">
                    <img src={getLogo(t.symbol)} alt="" className="w-8 h-8 rounded-full" onError={e => (e.target as any).style.display = 'none'} />
                    <div className="flex-1">
                      <div className="font-medium">{t.symbol}</div>
                      <div className="text-xs text-slate-400">{t.balance.toFixed(4)} tokens</div>
                    </div>
                    <div className="text-emerald-400 font-semibold">${t.value.toFixed(2)}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activityData.length > 0 && (
            <div className="mb-6 p-4 sm:p-6 bg-slate-900/60 border border-slate-700 rounded-2xl">
              <h2 className="text-lg font-semibold text-cyan-300 mb-4">Base Daily Transactions</h2>
              <div className="h-48 sm:h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={activityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                    <YAxis stroke="#94a3b8" fontSize={12} />
                    <Tooltip />
                    <Line type="monotone" dataKey="txs" stroke="#22d3ee" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          <div className="mb-6 p-4 sm:p-5 bg-slate-900/80 rounded-2xl border border-slate-700">
            {isConnected ? (
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="text-sm text-slate-400">Wallet</div>
                  <div className="font-mono text-sm text-emerald-400 break-all">{address}</div>
                  <div className="text-sm mt-1">ETH: {ethBalance ? (Number(ethBalance.value) / 1e18).toFixed(4) : '...'}</div>
                </div>
                <button onClick={() => disconnect()} className="bg-rose-600 px-5 py-2 rounded-xl text-sm">Disconnect</button>
              </div>
            ) : mounted && (
              <div className="flex flex-wrap gap-2">
                {connectors.map(c => (
                  <button key={c.id} onClick={() => connect({ connector: c })} className="bg-indigo-600 px-5 py-2.5 rounded-xl text-sm">Connect {c.name}</button>
                ))}
              </div>
            )}
          </div>

          <input type="text" placeholder="Search stocks..." value={search} onChange={e => setSearch(e.target.value)} className="w-full mb-6 bg-slate-900/70 border border-slate-700 rounded-xl px-5 py-3" />

          <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map(stock => {
              const idx = topStocks.findIndex(s => s.symbol === stock.symbol)
              const bal = idx >= 0 ? getBalance(idx) : 0
              return (
                <div key={stock.symbol} onClick={() => setSelected(stock)} className="bg-slate-900/60 border border-slate-700 rounded-2xl p-4 cursor-pointer hover:border-cyan-500/50 transition">
                  <div className="flex items-center gap-3">
                    <img src={getLogo(stock.symbol)} alt={stock.symbol} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-800" onError={e => (e.target as HTMLImageElement).style.display = 'none'} />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold truncate">{stock.symbol}</div>
                      <div className="text-slate-400 text-xs truncate">{stock.name}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-emerald-400 font-semibold">${formatPrice(stock.nav_price)}</div>
                      {bal > 0 && <div className="text-xs text-cyan-400">{bal.toFixed(2)} held</div>}
                    </div>
                  </div>
                  <div className="mt-3 text-xs text-slate-400 flex justify-between">
                    <span>Supply: {(stock.total_supply || 0).toFixed(0)}</span>
                    <span>Mult: {stock.multiplier || 1}</span>
                  </div>
                </div>
              )
            })}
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
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between"><span className="text-slate-400">Reference Price</span><span className="text-emerald-400">${formatPrice(selected.nav_price)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Total Supply</span><span>{(selected.total_supply || 0).toFixed(2)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Multiplier</span><span>{selected.multiplier || 1}</span></div>
                </div>
                <div className="flex gap-2">
                  <a href={`https://aerodrome.finance/swap?to=${selected.contract_address}`} target="_blank" className="flex-1 bg-emerald-600 text-center py-2.5 rounded-xl text-sm">Swap</a>
                  <button onClick={() => setSelected(null)} className="flex-1 bg-slate-700 py-2.5 rounded-xl text-sm">Close</button>
                </div>
              </div>
            </div>
          )}

          <Footer />
        </div>
      </div>
    </main>
  )
}