export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-800 bg-black/60">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-slate-400">
        <div>© {new Date().getFullYear()} D.A.I.R — Direct A.I. Receptionist</div>
        <div className="flex gap-4 mt-3 md:mt-0">
          <a>Privacy</a>
          <a>Terms</a>
          <a>Careers</a>
        </div>
      </div>
    </footer>
  )
}
