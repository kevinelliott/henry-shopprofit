"use client";

import Link from "next/link";

const intelligenceLayers = [
  {
    icon: "📊",
    title: "Job Profitability Matrix",
    desc: "Every job type classified by margin × volume. Know your Stars (high profit, high volume), your Cash Cows, and your money-losers — instantly.",
  },
  {
    icon: "🔧",
    title: "Parts Markup Analyzer",
    desc: "Actual markup % by parts category. Flags inconsistent pricing across techs and jobs. Stop leaving money on the workbench.",
  },
  {
    icon: "⏱️",
    title: "Labor Efficiency Tracker",
    desc: "Flat-rate hours vs actual clock hours per tech, per job type. Industry average: 70% efficiency. Most shops don't even measure this.",
  },
  {
    icon: "🔄",
    title: "Comeback & Warranty Tracker",
    desc: "Track rework costs per tech and per job type. Quality scores help you spot training needs before they become customer complaints.",
  },
  {
    icon: "🏗️",
    title: "Bay Utilization Intelligence",
    desc: "Revenue per bay per day. Hours filled vs available. Find your bottlenecks and maximize throughput.",
  },
  {
    icon: "💰",
    title: "Revenue Leak Calculator",
    desc: "Aggregates all profit leaks — labor inefficiency, parts underpricing, comebacks, idle bays — into one annual dollar figure. The number that changes behavior.",
  },
];

const competitors = [
  { name: "Mitchell 1 Manager SE", price: "$300+/mo", intel: "❌", focus: "Shop management" },
  { name: "ShopWare", price: "$200+/mo", intel: "❌", focus: "Shop management" },
  { name: "ShopBoss", price: "$150+/mo", intel: "Limited", focus: "Shop management" },
  { name: "Spreadsheets", price: "Free", intel: "❌", focus: "Manual, error-prone" },
  { name: "ShopProfit", price: "$29/mo", intel: "✅ 6 Layers", focus: "Pure profitability intelligence" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 via-gray-950 to-orange-900/20" />
        <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-1.5 mb-6">
              <span className="text-amber-400 text-sm font-medium">🔧 Built for Independent Auto Repair Shops</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Know Which Jobs <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                Actually Make You Money
              </span>
            </h1>
            <p className="text-xl text-gray-400 mb-4 max-w-2xl mx-auto">
              The average independent shop loses <span className="text-amber-400 font-semibold">$30,000+/year</span> to 
              labor inefficiency, inconsistent parts markup, and invisible profit leaks.
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-xl mx-auto">
              ShopProfit shows you exactly where the money goes — and how to keep more of it.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                href="/auth"
                className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-3.5 rounded-lg font-semibold text-lg hover:from-amber-400 hover:to-orange-500 transition-all shadow-lg shadow-amber-500/25"
              >
                Start Free — See Your Leaks
              </Link>
              <a
                href="#intelligence"
                className="border border-gray-700 text-gray-300 px-8 py-3.5 rounded-lg font-semibold text-lg hover:border-amber-500/50 hover:text-amber-400 transition-all"
              >
                How It Works
              </a>
            </div>
            <p className="text-sm text-gray-600 mt-4">Free tier: 10 jobs. No credit card required.</p>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-gray-800 bg-gray-900/50">
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-amber-400">174K+</div>
            <div className="text-sm text-gray-500">Auto repair shops in the US</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-400">5-15%</div>
            <div className="text-sm text-gray-500">Average net profit margin</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-red-400">30%</div>
            <div className="text-sm text-gray-500">Average unbilled tech time</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-400">$30K+</div>
            <div className="text-sm text-gray-500">Annual revenue leak per shop</div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">You Run a Great Shop. But Do You Know Your Numbers?</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Most shop owners know they&apos;re busy. Few know which jobs actually profit. 
            Industry data shows the average shop operates at just 70% labor efficiency — 
            meaning 30% of tech time goes unbilled.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="text-3xl mb-3">😰</div>
            <h3 className="font-semibold text-lg mb-2">Oil Changes Might Lose Money</h3>
            <p className="text-gray-400 text-sm">
              High volume doesn&apos;t mean high profit. Many shops lose $5-15 per oil change 
              when you factor in actual labor time, bay occupation, and parts cost.
            </p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="text-3xl mb-3">📉</div>
            <h3 className="font-semibold text-lg mb-2">Parts Markup is Inconsistent</h3>
            <p className="text-gray-400 text-sm">
              One tech marks up 30%, another 80%. Without visibility, your parts margin 
              swings wildly from job to job. That&apos;s thousands left on the table.
            </p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="text-3xl mb-3">🔄</div>
            <h3 className="font-semibold text-lg mb-2">Comebacks Cost You Twice</h3>
            <p className="text-gray-400 text-sm">
              Rework isn&apos;t just lost labor — it&apos;s lost reputation. Most shops don&apos;t track 
              comeback rates by tech or job type. You can&apos;t fix what you don&apos;t measure.
            </p>
          </div>
        </div>
      </section>

      {/* Intelligence Layers */}
      <section id="intelligence" className="bg-gray-900/30 border-y border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">6 Intelligence Layers. Zero Guesswork.</h2>
            <p className="text-gray-400 text-lg">
              ShopProfit isn&apos;t shop management software. It&apos;s the intelligence layer your shop management software doesn&apos;t have.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {intelligenceLayers.map((layer) => (
              <div key={layer.title} className="bg-gray-950 border border-gray-800 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
                <div className="text-3xl mb-3">{layer.icon}</div>
                <h3 className="font-semibold text-lg mb-2 text-amber-400">{layer.title}</h3>
                <p className="text-gray-400 text-sm">{layer.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitor Comparison */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Your Shop Software Manages Jobs. ShopProfit Makes Them Profitable.</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Software</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Price</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Profit Intelligence</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Focus</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((c) => (
                <tr
                  key={c.name}
                  className={`border-b border-gray-800/50 ${c.name === "ShopProfit" ? "bg-amber-500/5" : ""}`}
                >
                  <td className={`py-3 px-4 font-medium ${c.name === "ShopProfit" ? "text-amber-400" : ""}`}>
                    {c.name}
                  </td>
                  <td className={`py-3 px-4 ${c.name === "ShopProfit" ? "text-green-400 font-semibold" : "text-gray-400"}`}>
                    {c.price}
                  </td>
                  <td className="py-3 px-4">{c.intel}</td>
                  <td className="py-3 px-4 text-gray-400">{c.focus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-gray-900/30 border-y border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Find Your Profit Leaks for Less Than an Oil Change</h2>
            <p className="text-gray-400">ShopProfit costs $348/year. Most shops find $30,000+ in annual leaks. That&apos;s an 86x ROI.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-6">
              <h3 className="font-semibold text-lg mb-1">Free</h3>
              <div className="text-3xl font-bold mb-4">$0<span className="text-sm text-gray-500 font-normal">/mo</span></div>
              <ul className="space-y-2 text-sm text-gray-400 mb-6">
                <li>✓ 10 jobs</li>
                <li>✓ 2 technicians</li>
                <li>✓ Job Profitability Matrix</li>
                <li>✓ Basic revenue stats</li>
                <li className="text-gray-600">✗ Parts Markup Analyzer</li>
                <li className="text-gray-600">✗ Comeback Tracker</li>
                <li className="text-gray-600">✗ Revenue Leak Calculator</li>
              </ul>
              <Link href="/auth" className="block text-center border border-gray-700 rounded-lg py-2.5 hover:border-amber-500/50 transition-colors">
                Start Free
              </Link>
            </div>
            <div className="bg-gray-950 border-2 border-amber-500/50 rounded-xl p-6 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                MOST POPULAR
              </div>
              <h3 className="font-semibold text-lg mb-1">Pro</h3>
              <div className="text-3xl font-bold mb-4">$29<span className="text-sm text-gray-500 font-normal">/mo</span></div>
              <ul className="space-y-2 text-sm text-gray-400 mb-6">
                <li>✓ Unlimited jobs</li>
                <li>✓ 5 technicians</li>
                <li>✓ All 6 intelligence layers</li>
                <li>✓ Parts Markup Analyzer</li>
                <li>✓ Labor Efficiency Tracker</li>
                <li>✓ Revenue Leak Calculator</li>
                <li>✓ Print-ready reports</li>
              </ul>
              <Link href="/auth" className="block text-center bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg py-2.5 font-semibold hover:from-amber-400 hover:to-orange-500 transition-all">
                Start Pro
              </Link>
            </div>
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-6">
              <h3 className="font-semibold text-lg mb-1">Shop</h3>
              <div className="text-3xl font-bold mb-4">$69<span className="text-sm text-gray-500 font-normal">/mo</span></div>
              <ul className="space-y-2 text-sm text-gray-400 mb-6">
                <li>✓ Everything in Pro</li>
                <li>✓ Unlimited technicians</li>
                <li>✓ Multi-bay analytics</li>
                <li>✓ Tech performance rankings</li>
                <li>✓ Comeback trend analysis</li>
                <li>✓ Priority support</li>
                <li>✓ CSV import/export</li>
              </ul>
              <Link href="/auth" className="block text-center border border-gray-700 rounded-lg py-2.5 hover:border-amber-500/50 transition-colors">
                Start Shop
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Your Shop Is Leaking Money Right Now</h2>
        <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
          Every day without visibility is another day of invisible profit loss. 
          ShopProfit shows you the leaks in minutes.
        </p>
        <Link
          href="/auth"
          className="inline-block bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-3.5 rounded-lg font-semibold text-lg hover:from-amber-400 hover:to-orange-500 transition-all shadow-lg shadow-amber-500/25"
        >
          Find Your Profit Leaks Free →
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center text-sm text-gray-600">
          <div>© 2026 ShopProfit. Built for independent shops.</div>
          <div className="flex gap-4">
            <span>Privacy</span>
            <span>Terms</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
