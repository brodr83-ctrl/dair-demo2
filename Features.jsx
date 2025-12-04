export default function Features() {
  const items = [
    { title: 'NLU & Dialogue Manager', desc: 'Intent detection, entity extraction, context & multi-turn flows.' },
    { title: 'Scheduling & Calendar Orchestration', desc: 'Google/Microsoft Calendar sync, calendar conflict resolution.' },
    { title: 'Knowledge Base & Policy Engine', desc: 'Organize FAQs, policies, and guided responses.' },
    { title: 'Multichannel Interfaces', desc: 'Voice, chat, web widgets, and SMS integrations.' },
    { title: 'Handoff & Orchestration', desc: 'CRM, TMS, Helpdesk connectors and escalation rules.' },
    { title: 'Analytics & Monitoring', desc: 'Real-time dashboards, anomaly detection, and CICD for models.' },
  ]

  return (
    <section id="features">
      <h2 className="text-2xl font-semibold mb-6">Product & Platform Overview</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {items.map(i => (
          <article key={i.title} className="p-6 bg-slate-800 rounded-lg border border-slate-700">
            <h3 className="font-semibold">{i.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{i.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
