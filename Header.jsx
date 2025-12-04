import Image from 'next/image'

export default function Header() {
  return (
    <header className="border-b border-slate-800 bg-black/60 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="DAIR Logo" width={48} height={48} />
          <div>
            <div className="font-bold text-lg">D.A.I.R</div>
            <div className="text-xs text-slate-400">Direct A.I. Receptionist</div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
          <a href="#features" className="hover:text-white">Platform</a>
          <a href="#docs" className="hover:text-white">APIs & SDKs</a>
          <a href="#case-studies" className="hover:text-white">Case Studies</a>
          <a href="#contact" className="px-4 py-2 bg-daiBlue-600 text-white rounded-md">Request a Demo</a>
        </nav>
      </div>
    </header>
  )
}
