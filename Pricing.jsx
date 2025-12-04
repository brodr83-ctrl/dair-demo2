export default function Pricing() {
  const plans = [
    { name: 'Starter', price: '$299/mo', items: ['Sandbox', '1000 calls', 'Basic analytics'] },
    { name: 'Growth', price: '$1,499/mo', items: ['Dedicated env', '10k calls', 'Integrations'] },
    { name: 'Enterprise', price: 'Contact', items: ['SLA', 'Onboarding', 'Custom integrations'] },
  ]

  return (
    <div id="pricing">
      <h2 className="text-2xl font-semibold mb-4">Plans & Pricing</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map(p => (
          <div key={p.name} className="p-6 bg-slate-800 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold">{p.name}</h4>
                <div className="text-sm text-slate-400">{p.items[0]}</div>
              </div>
              <div className="text-2xl font-bold">{p.price}</div>
            </div>
            <ul className="mt-4 text-sm text-slate-300 space-y-2">
              {p.items.map(i => <li key={i}>• {i}</li>)}
            </ul>
            <div className="mt-4">
              <a className="inline-block w-full text-center px-4 py-2 bg-daiBlue-600 rounded">Choose</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
