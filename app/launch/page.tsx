'use client'
import { useState } from 'react'
import Footer from '../components/Footer'

export default function Launch() {
  const [name, setName] = useState('')
  const [symbol, setSymbol] = useState('')

  const handleLaunch = () => {
    if (!name || !symbol) return alert('Please fill all fields')
    window.open('https://app.uniswap.org/', '_blank')
  }

  return (
    <main className="min-h-screen p-4 sm:p-6 md:p-8 bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white">
      <div className="w-full max-w-7xl mx-auto">
        <div className="mb-6 flex flex-wrap gap-2 justify-center">
          <a href="/" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Trade</a>
          <a href="/explore" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Explore</a>
          <a href="/swap" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Swap</a>
          <a href="/lend" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Lend & Stake</a>
          <a href="/launch" className="px-3 sm:px-4 py-2 rounded-xl bg-cyan-600 text-xs sm:text-sm">Launch</a>
          <a href="/profile" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Profile</a>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-cyan-300 mb-6">Launch Token</h1>

        <div className="bg-slate-900/60 border border-slate-700 rounded-2xl p-5 sm:p-6 max-w-lg">
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Token Name" className="w-full mb-3 bg-slate-800 border border-slate-600 rounded-xl px-4 py-3" />
          <input value={symbol} onChange={e => setSymbol(e.target.value)} placeholder="Symbol" className="w-full mb-3 bg-slate-800 border border-slate-600 rounded-xl px-4 py-3" />
          <button onClick={handleLaunch} className="w-full bg-cyan-600 hover:bg-cyan-500 py-3 rounded-xl font-semibold">Launch</button>
        </div>

        <Footer />
      </div>
    </main>
  )
}