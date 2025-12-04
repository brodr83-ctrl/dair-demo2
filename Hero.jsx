import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-10 items-center">
      <div>
        <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y:0, opacity:1 }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-extrabold">
          We build AI receptionist platforms for scalable front-desk automation: <span className="text-daiBlue-400">scheduling</span>, <span className="text-daiBlue-400">FAQs</span>, <span className="text-daiBlue-400">triage</span>, and <span className="text-daiBlue-400">human handoff</span>.
        </motion.h1>
        <p className="mt-6 text-slate-300 max-w-xl">Target audiences: product teams, IT/security, operations, and executives. Deployable cloud, on-prem, or edge. Developer-first APIs and enterprise-grade controls.</p>

        <div className="mt-8 flex gap-4">
          <a href="#contact" className="px-5 py-3 bg-daiBlue-600 rounded-md font-medium">Request a Technical Demo</a>
          <a href="#docs" className="px-5 py-3 border rounded-md text-slate-300">Explore SDKs</a>
        </div>

        <div className="mt-8 text-sm text-slate-400">
          <div>Primary CTA: Request a Technical Demo or Book a Pilot Project</div>
          <div className="mt-2">Secondary CTA: Explore SDKs or View Case Studies</div>
        </div>
      </div>

      <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
        <div className="mb-4 text-sm text-slate-400">Architecture Overview</div>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-black/40 rounded">NLU</div>
          <div className="p-4 bg-black/40 rounded">ASR / TTS</div>
          <div className="p-4 bg-black/40 rounded">Scheduler</div>
          <div className="p-4 bg-black/40 rounded">Integrations (CRM)</div>
          <div className="p-4 bg-black/40 rounded">Analytics</div>
          <div className="p-4 bg-black/40 rounded">Security</div>
        </div>
        <div className="mt-4 text-xs text-slate-500">High-level components: NLU, TTS/ASR, Scheduling Engine, Integrations, Analytics, Security.</div>
      </div>
    </section>
  )
}
