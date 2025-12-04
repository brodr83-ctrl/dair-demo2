import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState('')
  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    const form = new FormData(e.target)
    const body = {
      name: form.get('name'),
      email: form.get('email'),
      message: form.get('message'),
    }
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (res.ok) setStatus('sent')
    else setStatus('error')
  }

  return (
    <section id="contact">
      <h2 className="text-2xl font-semibold mb-4">Contact / Request Demo</h2>
      <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4 bg-slate-800 p-6 rounded-lg border border-slate-700">
        <div>
          <label className="text-sm text-slate-300">Name</label>
          <input name="name" required className="w-full mt-2 p-3 rounded bg-black/40" />
        </div>
        <div>
          <label className="text-sm text-slate-300">Work email</label>
          <input name="email" type="email" required className="w-full mt-2 p-3 rounded bg-black/40" />
        </div>
        <div className="md:col-span-2">
          <label className="text-sm text-slate-300">Tell us about your use case</label>
          <textarea name="message" rows={5} required className="w-full mt-2 p-3 rounded bg-black/40" />
        </div>

        <div className="md:col-span-2 flex justify-between items-center">
          <div className="text-sm text-slate-400">By submitting you agree we may contact you. We follow data minimization and retention policies.</div>
          <div>
            <button type="submit" className="px-4 py-2 bg-daiBlue-600 rounded">Send</button>
          </div>
        </div>

        <div className="md:col-span-2">
          {status === 'sending' && <div className="text-sm text-slate-300">Sending…</div>}
          {status === 'sent' && <div className="text-sm text-emerald-400">Thanks — we will respond soon.</div>}
          {status === 'error' && <div className="text-sm text-rose-400">Failed to send. Check server logs.</div>}
        </div>
      </form>
      <div className="mt-4 text-sm text-slate-400">Contact: David Richardson • 615-475-3884 • Brodr83@gmail.com</div>
    </section>
  )
}
