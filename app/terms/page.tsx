'use client'
import Footer from '../components/Footer'

export default function Terms() {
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

        <h1 className="text-3xl sm:text-4xl font-bold text-cyan-300 mb-6">Terms of Service</h1>

        <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
          <p>Last updated: November 2026</p>
          <p>By using Base Tokenized Stocks dashboard, you agree to the following terms:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>This is a non-custodial interface. We do not hold your funds.</li>
            <li>Tokenized stocks are issued by third parties. We are not the issuer.</li>
            <li>Trading involves risk. You may lose your capital.</li>
            <li>You are responsible for complying with local regulations.</li>
            <li>The interface is provided "as is" without warranties.</li>
          </ul>
          <p>This dashboard is an open-source project and does not provide financial advice.</p>
        </div>

        <Footer />
      </div>
    </main>
  )
}