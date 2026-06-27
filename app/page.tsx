import Link from 'next/link';
import Nav from '@/components/Nav';
import Card from '@/components/Card';
import { games, clips } from '@/lib/demo';

export default function Home(){
  return <><Nav/><main className="mx-auto max-w-7xl px-5 py-12">
    <section className="grid gap-8 lg:grid-cols-[1fr_1.2fr] items-center">
      <div>
        <p className="mb-4 text-sm font-bold tracking-[.35em] text-red-500">PREMIUM GAMING SOCIAL PLATFORM</p>
        <h1 className="text-5xl font-black leading-tight md:text-7xl">Your Game.<br/><span className="redtext">Your Legacy.</span></h1>
        <p className="mt-6 max-w-xl text-lg text-white/70">Gamebook lets gamers create one verified profile for every game: ranks, highlights, career history, clips, teams, and socials.</p>
        <div className="mt-8 flex flex-wrap gap-4"><Link href="/register" className="redbtn rounded-2xl px-8 py-4 font-black">Create Gamebook</Link><Link href="/profile/rzk1" className="rounded-2xl border border-white/10 px-8 py-4 font-bold">View Demo Profile</Link></div>
      </div>
      <Card className="p-5 animate-float">
        <div className="rounded-3xl border border-red-500/30 bg-black/40 p-6">
          <div className="flex items-center gap-4"><div className="h-24 w-24 rounded-full bg-gradient-to-br from-red-600 to-black border border-red-500 shadow-redglow"/><div><h2 className="text-3xl font-black">RZK1 <span className="text-red-500">✓</span></h2><p className="text-white/60">@rzk1official · Philippines</p><p className="mt-2 text-white/80">I don't play for rank. I play for legacy.</p></div></div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3"><div><b>15.8K</b><p className="text-sm text-white/50">Followers</p></div><div><b>125</b><p className="text-sm text-white/50">Following</p></div><div><b>Verified</b><p className="text-sm text-white/50">Gamer</p></div></div>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">{games.slice(0,3).map(g=><div key={g.name} className="rounded-2xl border border-white/10 bg-white/[.04] p-4"><div className="mb-3 grid h-12 w-12 place-items-center rounded-xl bg-red-600/20 text-xl font-black text-red-500">{g.icon}</div><b>{g.name}</b><p className="text-sm text-white/60">{g.rank}</p><p className="text-xs text-white/40">{g.meta}</p></div>)}</div>
      </Card>
    </section>
    <section className="mt-16 grid gap-5 md:grid-cols-3">{['Showcase every game','Upload highlights','Apply for verified badge'].map((x,i)=><Card key={x} className="p-6"><div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-red-600/20 text-red-500 font-black">0{i+1}</div><h3 className="text-xl font-black">{x}</h3><p className="mt-2 text-white/60">Build your gamer identity with black/red premium street vibes.</p></Card>)}</section>
    <section className="mt-16"><h2 className="mb-5 text-2xl font-black">Trending Highlights</h2><div className="grid gap-4 md:grid-cols-5">{clips.map(c=><Card key={c.title} className="overflow-hidden"><div className="grid aspect-video place-items-center bg-gradient-to-br from-red-900/70 to-black"><span className="rounded-full bg-white/10 px-3 py-2">▶ {c.time}</span></div><div className="p-4"><b className="text-sm">{c.title}</b><p className="text-xs text-white/50">{c.game}</p></div></Card>)}</div></section>
  </main></>;
}
