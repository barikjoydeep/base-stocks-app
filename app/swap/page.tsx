'use client'
import { useState } from 'react'
import Footer from '../components/Footer'

export default function Swap() {
  const [from, setFrom] = useState('USDC')
  const [to, setTo] = useState('NVDAc')
  const [amount, setAmount] = useState('100')

  return (
    <main className="min-h-screen p-4 sm:p-6 md:p-8 bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white">
      <div className="w-full max-w-7xl mx-auto">
        <div className="mb-6 flex flex-wrap gap-2 justify-center">
          <a href="/" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Trade</a>
          <a href="/explore" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Explore</a>
          <a href="/swap" className="px-3 sm:px-4 py-2 rounded-xl bg-cyan-600 text-xs sm:text-sm">Swap</a>
          <a href="/lend" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Lend & Stake</a>
          <a href="/launch" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Launch</a>
          <a href="/profile" className="px-3 sm:px-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Profile</a>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-cyan-300 mb-6">Swap</h1>

        <div className="bg-slate-900/70 border border-cyan-700/40 rounded-2xl p-5 sm:p-6 max-w-lg">
          <div className="space-y-4">
            <select value={from} onChange={e => setFrom(e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-3">
              <option>USDC</option><option>ETH</option>
            </select>
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-3" />
            <select value={to} onChange={e => setTo(e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-3">
              <option>NVDAc</option><option>TSLAc</option><option>AAPLc</option>
            </select>
          </div>
          <a href="https://aerodrome.finance/swap" target="_blank" className="mt-6 block text-center bg-cyan-600 py-3 rounded-xl font-semibold">Swap on Aerodrome</a>
        </div>

        <Footer />
      </div>
    </main>
  )
}