
export default function Home(){
  return (
    <main>
      <section style={{position:'relative',minHeight:'72vh',display:'flex',alignItems:'center'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:'url(https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600&auto=format&fit=crop)',backgroundSize:'cover',backgroundPosition:'center'}}/>
        <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,rgba(15,42,68,.55),rgba(15,42,68,.55))'}}/>
        <div style={{position:'relative',zIndex:2,color:'#fff',maxWidth:1200,margin:'0 auto',padding:'6rem 1rem 3rem'}}>
          <div style={{display:'inline-flex',gap:8,alignItems:'center',background:'#10273f',padding:'.35rem .7rem',borderRadius:12,fontWeight:800}}>🔥 Intro Offer • $20 off first box</div>
          <h1 style={{fontSize:'clamp(2.2rem,4vw,3.2rem)',lineHeight:1.1,margin:'10px 0'}}>Fuel for Every Ascent — Mountain Prep Co.</h1>
          <p style={{opacity:.95,maxWidth:760}}>Chef-crafted, macro-optimized meals with 40g+ protein. Local sourcing in Boise. Ready in minutes—never frozen.</p>
          <div style={{marginTop:12}}>
            <a href="/plans" style={{background:'#F4C542',padding:'.9rem 1.25rem',borderRadius:14,fontWeight:800}}>Start Your Plan</a>
            <a href="/menu" style={{marginLeft:12,border:'2px solid #F4C542',color:'#F4C542',padding:'.8rem 1.2rem',borderRadius:14,fontWeight:800}}>See This Week's Menu</a>
          </div>
          <div style={{marginTop:10,opacity:.9}}>Order cutoff in: 02:14:36</div>
        </div>
      </section>

      <section style={{padding:'3rem 0'}}>
        <div style={{maxWidth:1200,margin:'0 auto',padding:'0 1rem',display:'grid',gap:'1.25rem',gridTemplateColumns:'repeat(3,minmax(0,1fr))'}}>
          {[
            {img:'https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=800&auto=format&fit=crop',title:'Pick your plan',text:'10, 15, or 20 meals/week • Delivery or pickup'},
            {img:'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=800&auto=format&fit=crop',title:'Choose your meals',text:'High-protein entrées + add-ons'},
            {img:'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop',title:'We prep & deliver',text:'Prepared Sat • Delivered Sun (chilled)'},
          ].map((c,i)=> (
            <div key={i} style={{border:'1px solid #eee',borderRadius:16,overflow:'hidden',background:'#fff',boxShadow:'0 2px 10px rgba(0,0,0,.03)'}}>
              <img src={c.img} alt={c.title} style={{width:'100%',height:180,objectFit:'cover'}}/>
              <div style={{padding:'1rem'}}>
                <strong>{c.title}</strong>
                <p style={{opacity:.8}}>{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
