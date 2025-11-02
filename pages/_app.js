
import '@/styles/globals.css'
import Link from 'next/link'
import Head from 'next/head'

export default function MyApp({ Component, pageProps }){
  return (
    <>
      <Head>
        <title>Mountain Prep Co. — Fuel for Every Ascent</title>
        <meta name="description" content="Athlete-focused prepared meals. 40g+ protein, delivered weekly."/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
      </Head>
      <nav style={{position:'sticky',top:0,zIndex:50,background:'#fff',borderBottom:'1px solid #eee'}}>
        <div style={{maxWidth:1200,margin:'0 auto',padding:'0 1rem',height:64,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <Link href="/"><img src="/logo.svg" alt="Mountain Prep Co." style={{height:28}}/></Link>
          <div>
            <Link href="/plans" style={{margin:'0 .6rem'}}>Plans</Link>
            <Link href="/menu" style={{margin:'0 .6rem'}}>Menu</Link>
            <Link href="/performance" style={{margin:'0 .6rem'}}>Performance</Link>
            <Link href="/about" style={{margin:'0 .6rem'}}>About</Link>
            <Link href="/contact" style={{margin:'0 .6rem'}}>Contact</Link>
          </div>
          <Link href="/plans" style={{background:'#F4C542',padding:'.7rem 1rem',borderRadius:12,fontWeight:800}}>Start Your Plan</Link>
        </div>
      </nav>
      <Component {...pageProps} />
      <footer style={{background:'#0F2A44',color:'#fff',marginTop:'4rem',padding:'2rem 0'}}>
        <div style={{maxWidth:1200,margin:'0 auto',padding:'0 1rem',display:'grid',gap:'1.25rem',gridTemplateColumns:'repeat(3,minmax(0,1fr))'}}>
          <div><strong>Mountain Prep Co.</strong><br/>Boise-sourced, athlete-grade meals.</div>
          <div>
            <div><a href="/menu" style={{color:'#fff'}}>Menu</a></div>
            <div><a href="/plans" style={{color:'#fff'}}>Plans</a></div>
            <div><a href="/performance" style={{color:'#fff'}}>Performance</a></div>
          </div>
          <div>Order cutoff: Fri 5 PM<br/>Prepared Sat • Delivered Sun (chilled)</div>
        </div>
      </footer>
    </>
  )
}
