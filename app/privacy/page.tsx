'use client'
import Footer from '../components/Footer'

export default function Privacy() {
  return (
    <main className="min-h-screen p-4 sm:p-6 md:p-8 bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white">
      <div className="w-full max-w-4xl mx-auto">
        <div className="mb-6 flex flex-wrap gap-2 justify-center">
          <a href="/" className="px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Trade</a>
          <a href="/explore" className="px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Explore</a>
          <a href="/swap" className="px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Swap</a>
          <a href="/lend" className="px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Lend & Stake</a>
          <a href="/launch" className="px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Launch</a>
          <a href="/profile" className="px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs sm:text-sm">Profile</a>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-cyan-300 mb-6">Privacy Policy</h1>

        <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
          <p>Last updated: November 2026</p>
          <p>We respect your privacy:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>We do not collect personal data or wallet addresses on our servers.</li>
            <li>Wallet connection is handled directly by your wallet provider (MetaMask, etc.).</li>
            <li>No cookies or tracking is used for analytics.</li>
            <li>All data stays in your browser (localStorage for favorites only).</li>
            <li>We do not sell or share any information.</li>
          </ul>
          <p>This is an open-source, non-custodial dashboard.</p>
        </div>

        <Footer />
      </div>
    </main>
  )
}