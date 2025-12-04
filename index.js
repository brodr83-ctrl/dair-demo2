import Head from 'next/head'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Pricing from '../components/Pricing'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>D.A.I.R — Direct A.I. Receptionist</title>
        <meta name="description" content="AI receptionist platform: scheduling, FAQs, triage, human handoff. Developer-first APIs and enterprise features." />
      </Head>

      <Header />
      <main className="bg-gradient-to-b from-black to-slate-900 text-white">
        <Hero />
        <section className="max-w-7xl mx-auto px-6 py-12">
          <Features />
        </section>
        <section className="max-w-7xl mx-auto px-6 py-12">
          <Pricing />
        </section>

        <section className="max-w-7xl mx-auto px-6 py-12">
          <Contact />
        </section>
      </main>
      <Footer />
    </>
  )
}
