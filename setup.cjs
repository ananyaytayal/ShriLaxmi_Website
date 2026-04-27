const fs = require('fs');
const path = require('path');

const files = {
'src/index.css': `@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');
:root{--navy:#0d1f35;--navy-mid:#1a3a5c;--steel:#2a5f8f;--steel-light:#4a8ab5;--accent:#5ba3d9;--accent-bright:#7ec8f0;--white:#ffffff;--off-white:#e8f0f7;--text-muted:#8fb3cc;--gold:#c9a84c;}
*{margin:0;padding:0;box-sizing:border-box;}html{scroll-behavior:smooth;}
body{font-family:'Inter',sans-serif;background:var(--navy);color:var(--white);overflow-x:hidden;}
h1,h2,h3,h4{font-family:'Rajdhani',sans-serif;letter-spacing:0.02em;}
a{text-decoration:none;color:inherit;}
.section-title{font-size:clamp(2rem,5vw,3.5rem);font-weight:700;color:var(--white);margin-bottom:0.5rem;}
.section-subtitle{color:var(--text-muted);font-size:1rem;margin-bottom:3rem;font-weight:300;}
.accent-line{width:60px;height:3px;background:linear-gradient(90deg,var(--accent),var(--accent-bright));margin-bottom:1.5rem;border-radius:2px;}
.btn-primary{display:inline-flex;align-items:center;gap:0.5rem;background:linear-gradient(135deg,var(--steel),var(--accent));color:white;padding:0.85rem 2rem;border-radius:4px;font-family:'Rajdhani',sans-serif;font-size:1.1rem;font-weight:600;letter-spacing:0.05em;border:none;cursor:pointer;transition:all 0.3s ease;text-transform:uppercase;}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 25px rgba(90,163,217,0.4);}
.btn-outline{display:inline-flex;align-items:center;gap:0.5rem;background:transparent;color:var(--accent-bright);padding:0.85rem 2rem;border-radius:4px;font-family:'Rajdhani',sans-serif;font-size:1.1rem;font-weight:600;letter-spacing:0.05em;border:1.5px solid var(--accent);cursor:pointer;transition:all 0.3s ease;text-transform:uppercase;}
.btn-outline:hover{background:rgba(90,163,217,0.1);transform:translateY(-2px);}
section{padding:5rem 0;}.container{max-width:1200px;margin:0 auto;padding:0 2rem;}
::-webkit-scrollbar{width:6px;}::-webkit-scrollbar-track{background:var(--navy);}::-webkit-scrollbar-thumb{background:var(--steel);border-radius:3px;}
.whatsapp-float{position:fixed;bottom:2rem;right:2rem;z-index:9999;background:#25D366;width:54px;height:54px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(37,211,102,0.4);transition:transform 0.3s ease;}
.whatsapp-float:hover{transform:scale(1.1);}.whatsapp-float svg{width:28px;height:28px;fill:white;}
@keyframes fadeUp{from{opacity:0;transform:translateY(30px);}to{opacity:1;transform:translateY(0);}}.fade-up{animation:fadeUp 0.7s ease forwards;}`,

'src/main.jsx': `import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)`,

'src/components/Navbar.jsx': `import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'
const navLinks=[{path:'/',label:'Home'},{path:'/about',label:'About'},{path:'/machines',label:'Machines'},{path:'/products',label:'Products'},{path:'/industries',label:'Industries'},{path:'/contact',label:'Contact'}]
export default function Navbar(){
const [scrolled,setScrolled]=useState(false)
const [menuOpen,setMenuOpen]=useState(false)
const location=useLocation()
useEffect(()=>{const onScroll=()=>setScrolled(window.scrollY>50);window.addEventListener('scroll',onScroll);return()=>window.removeEventListener('scroll',onScroll)},[])
useEffect(()=>{setMenuOpen(false)},[location])
return(<nav className={\`navbar \${scrolled?'scrolled':''}\`}><div className="nav-container"><Link to="/" className="nav-logo"><div className="logo-icon">SLE</div><div className="logo-text"><span className="logo-main">SHRI LAXMI</span><span className="logo-sub">ENTERPRISES</span></div></Link><ul className={\`nav-links \${menuOpen?'open':''}\`}>{navLinks.map(l=>(<li key={l.path}><Link to={l.path} className={location.pathname===l.path?'active':''}>{l.label}</Link></li>))}<li><Link to="/contact" className="nav-rfq-btn">Request Quote</Link></li></ul><button className="hamburger" onClick={()=>setMenuOpen(!menuOpen)}><span/><span/><span/></button></div></nav>)
}`,

'src/components/Navbar.css': `.navbar{position:fixed;top:0;left:0;right:0;z-index:1000;padding:1.2rem 0;transition:all 0.4s ease;}
.navbar.scrolled{background:rgba(13,31,53,0.97);backdrop-filter:blur(12px);padding:0.8rem 0;border-bottom:1px solid rgba(90,163,217,0.15);box-shadow:0 4px 30px rgba(0,0,0,0.4);}
.nav-container{max-width:1200px;margin:0 auto;padding:0 2rem;display:flex;align-items:center;justify-content:space-between;}
.nav-logo{display:flex;align-items:center;gap:0.75rem;text-decoration:none;}
.logo-icon{width:42px;height:42px;background:linear-gradient(135deg,#2a5f8f,#5ba3d9);border-radius:6px;display:flex;align-items:center;justify-content:center;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:0.85rem;color:white;letter-spacing:0.05em;}
.logo-text{display:flex;flex-direction:column;line-height:1.1;}
.logo-main{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:1.05rem;color:#fff;letter-spacing:0.1em;}
.logo-sub{font-family:'Rajdhani',sans-serif;font-weight:400;font-size:0.72rem;color:#5ba3d9;letter-spacing:0.15em;}
.nav-links{display:flex;align-items:center;gap:0.25rem;list-style:none;}
.nav-links a{font-family:'Rajdhani',sans-serif;font-size:0.95rem;font-weight:600;letter-spacing:0.08em;color:#8fb3cc;padding:0.4rem 0.75rem;border-radius:4px;transition:color 0.2s;text-transform:uppercase;}
.nav-links a:hover,.nav-links a.active{color:#fff;}.nav-links a.active{color:#7ec8f0;}
.nav-rfq-btn{background:linear-gradient(135deg,#2a5f8f,#5ba3d9) !important;color:white !important;padding:0.45rem 1.2rem !important;border-radius:4px !important;margin-left:0.5rem;}
.nav-rfq-btn:hover{box-shadow:0 4px 15px rgba(90,163,217,0.4);}
.hamburger{display:none;flex-direction:column;gap:5px;background:none;border:none;cursor:pointer;padding:4px;}
.hamburger span{display:block;width:24px;height:2px;background:#fff;border-radius:2px;transition:all 0.3s;}
@media(max-width:768px){.hamburger{display:flex;}.nav-links{display:none;position:absolute;top:100%;left:0;right:0;background:rgba(13,31,53,0.98);flex-direction:column;padding:1.5rem;gap:0.5rem;border-bottom:1px solid rgba(90,163,217,0.2);}.nav-links.open{display:flex;}.nav-links a{display:block;padding:0.6rem 1rem;font-size:1.1rem;}}`,

'src/components/Footer.jsx': `import { Link } from 'react-router-dom'
import './Footer.css'
export default function Footer(){
return(<footer className="footer"><div className="container footer-grid"><div className="footer-brand"><div className="footer-logo"><div className="footer-logo-icon">SLE</div><div><div className="footer-logo-main">SHRI LAXMI ENTERPRISES</div><div className="footer-logo-sub">Since 1999 · Precision CNC Machining</div></div></div><p className="footer-desc">Faridabad's trusted CNC turning & machining solutions provider. 25+ years of precision, reliability and quality.</p><a href="https://wa.me/918887373451?text=Hello%2C%20I%20would%20like%20to%20discuss%20a%20machining%20requirement%20with%20Shri%20Laxmi%20Enterprises." target="_blank" rel="noreferrer" className="footer-whatsapp">WhatsApp: +91 8887373451</a></div><div className="footer-links"><h4>Quick Links</h4><ul><li><Link to="/">Home</Link></li><li><Link to="/about">About Us</Link></li><li><Link to="/machines">Machine Infrastructure</Link></li><li><Link to="/products">Products</Link></li><li><Link to="/industries">Industries</Link></li><li><Link to="/contact">Contact & RFQ</Link></li></ul></div><div className="footer-contact"><h4>Contact Us</h4><p>📍 E-55, Sanjay Colony, Sec-23, Faridabad</p><p>📞 8887373451 / 8700663842</p><p>✉ shrilaxmienterprises7@gmail.com</p><div className="footer-cert"><div className="cert-badge">ISO Quality Management Certified</div></div></div></div><div className="footer-bottom"><div className="container footer-bottom-inner"><p>© {new Date().getFullYear()} Shri Laxmi Enterprises. All rights reserved.</p><p style={{color:'#4a7fa5'}}>Precision CNC Machining · Faridabad, Haryana</p></div></div></footer>)
}`,

'src/components/Footer.css': `.footer{background:#060f1a;border-top:1px solid rgba(90,163,217,0.15);padding-top:4rem;}
.footer-grid{display:grid;grid-template-columns:2fr 1fr 1.5fr;gap:3rem;padding-bottom:3rem;}
.footer-logo{display:flex;align-items:center;gap:0.75rem;margin-bottom:1rem;}
.footer-logo-icon{width:40px;height:40px;background:linear-gradient(135deg,#2a5f8f,#5ba3d9);border-radius:6px;display:flex;align-items:center;justify-content:center;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:0.8rem;color:white;flex-shrink:0;}
.footer-logo-main{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:0.95rem;color:#fff;letter-spacing:0.08em;}
.footer-logo-sub{font-size:0.72rem;color:#5ba3d9;font-weight:300;}
.footer-desc{color:#5f8aa8;font-size:0.9rem;line-height:1.7;margin-bottom:1.25rem;}
.footer-whatsapp{display:inline-block;background:rgba(37,211,102,0.1);border:1px solid rgba(37,211,102,0.3);color:#25D366;padding:0.5rem 1rem;border-radius:6px;font-size:0.85rem;transition:background 0.2s;}
.footer-whatsapp:hover{background:rgba(37,211,102,0.2);}
.footer-links h4,.footer-contact h4{font-family:'Rajdhani',sans-serif;font-size:1.1rem;font-weight:700;color:#fff;margin-bottom:1.25rem;text-transform:uppercase;letter-spacing:0.1em;}
.footer-links ul{list-style:none;display:flex;flex-direction:column;gap:0.6rem;}
.footer-links ul a{color:#5f8aa8;font-size:0.9rem;transition:color 0.2s;}.footer-links ul a:hover{color:#7ec8f0;}
.footer-contact p{color:#5f8aa8;font-size:0.88rem;margin-bottom:0.6rem;line-height:1.5;}
.cert-badge{margin-top:1.25rem;display:inline-block;background:rgba(201,168,76,0.1);border:1px solid rgba(201,168,76,0.3);color:#c9a84c;padding:0.4rem 0.9rem;border-radius:4px;font-size:0.78rem;font-weight:600;letter-spacing:0.05em;}
.footer-bottom{border-top:1px solid rgba(90,163,217,0.1);padding:1.5rem 0;}
.footer-bottom-inner{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;}
.footer-bottom p{font-size:0.82rem;color:#3d5f7a;}
@media(max-width:768px){.footer-grid{grid-template-columns:1fr;gap:2rem;}.footer-bottom-inner{flex-direction:column;text-align:center;}}`,

'src/components/HeroScene.jsx': `import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float, MeshDistortMaterial } from '@react-three/drei'

function CNCPart({position,rotation,scale=1,color='#2a5f8f',speed=1}){
  const mesh=useRef()
  useFrame((state)=>{mesh.current.rotation.y+=0.005*speed;mesh.current.rotation.x=Math.sin(state.clock.elapsedTime*0.3*speed)*0.1})
  return(<mesh ref={mesh} position={position} rotation={rotation} scale={scale}><cylinderGeometry args={[0.6,0.8,1.4,32]}/><meshStandardMaterial color={color} metalness={0.9} roughness={0.15}/></mesh>)
}

function GearRing({position,radius=1.2,speed=0.5}){
  const group=useRef()
  useFrame(()=>{group.current.rotation.z+=0.003*speed})
  const teeth=12
  return(<group ref={group} position={position}><mesh><torusGeometry args={[radius,0.08,8,48]}/><meshStandardMaterial color="#5ba3d9" metalness={0.95} roughness={0.1}/></mesh>{Array.from({length:teeth}).map((_,i)=>{const angle=(i/teeth)*Math.PI*2;return(<mesh key={i} position={[Math.cos(angle)*radius,Math.sin(angle)*radius,0]}><boxGeometry args={[0.15,0.25,0.08]}/><meshStandardMaterial color="#7ec8f0" metalness={0.9} roughness={0.1}/></mesh>)})}</group>)
}

function FloatingParticles(){
  const count=60
  const positions=new Float32Array(count*3)
  for(let i=0;i<count;i++){positions[i*3]=(Math.random()-0.5)*10;positions[i*3+1]=(Math.random()-0.5)*10;positions[i*3+2]=(Math.random()-0.5)*5}
  const ref=useRef()
  useFrame((state)=>{ref.current.rotation.y=state.clock.elapsedTime*0.02})
  return(<points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]}/></bufferGeometry><pointsMaterial size={0.04} color="#7ec8f0" transparent opacity={0.6}/></points>)
}

function MainSphere(){
  const mesh=useRef()
  useFrame((state)=>{mesh.current.rotation.y=state.clock.elapsedTime*0.08;mesh.current.rotation.x=state.clock.elapsedTime*0.04})
  return(<Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}><mesh ref={mesh} position={[0,0,0]}><icosahedronGeometry args={[1.1,2]}/><MeshDistortMaterial color="#1a3a5c" metalness={0.9} roughness={0.1} distort={0.15} speed={2}/></mesh></Float>)
}

export default function HeroScene(){
  return(<Canvas camera={{position:[0,0,6],fov:50}} style={{background:'transparent'}} gl={{antialias:true,alpha:true}}>
    <ambientLight intensity={0.3}/>
    <directionalLight position={[5,5,5]} intensity={1.2} color="#7ec8f0"/>
    <directionalLight position={[-5,-3,-5]} intensity={0.4} color="#2a5f8f"/>
    <pointLight position={[0,3,2]} intensity={1.5} color="#5ba3d9"/>
    <pointLight position={[3,-2,1]} intensity={0.8} color="#c9a84c"/>
    <FloatingParticles/><MainSphere/>
    <CNCPart position={[-2.5,0.5,-1]} rotation={[0.2,0,0]} scale={0.7} color="#2a5f8f" speed={0.8}/>
    <CNCPart position={[2.5,-0.5,-1]} rotation={[-0.2,0,0]} scale={0.6} color="#1a3a5c" speed={1.2}/>
    <CNCPart position={[0,2.2,-2]} rotation={[0,0.3,0]} scale={0.5} color="#4a8ab5" speed={0.6}/>
    <GearRing position={[-1.8,-1.5,-1]} radius={0.8} speed={0.7}/>
    <GearRing position={[2,1.5,-1.5]} radius={0.6} speed={-0.5}/>
    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI/1.8} minPolarAngle={Math.PI/3}/>
  </Canvas>)
}`,

'src/pages/Home.jsx': `import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import HeroScene from '../components/HeroScene'
import './Home.css'

const stats=[{value:'25+',label:'Years Experience'},{value:'5',label:'CNC Machines'},{value:'4',label:'Industries Served'},{value:'100%',label:'Quality Focus'}]
const machines=[{name:'Daewoo Puma 300',spec:'Dia 400mm | Length 630mm',tag:'Heavy Duty'},{name:'Goodway CNC',spec:'Dia 200mm | Length 250mm',tag:'Precision'},{name:'Hardinge CNC',spec:'Dia 200mm | Length 200mm',tag:'High Accuracy'},{name:'Ace Micromatic',spec:'Dia 150mm | Length 300mm',tag:'Versatile'},{name:'Takisawa CNC',spec:'Dia 200mm | Length 250mm',tag:'Reliable'}]
const products=[{name:'Bearing Caps',icon:'⚙'},{name:'Universal Joint Cross',icon:'🔩'},{name:'Alloy Wheel Center Bush',icon:'⚙'},{name:'Crank Bush Insert',icon:'🔧'},{name:'Valve Child Parts',icon:'⚙'},{name:'Hammer Union Components',icon:'🔩'}]
const industries=[{name:'Automotive',desc:'Precision components for automotive OEMs',icon:'🚗'},{name:'Oil & Gas',desc:'High-strength parts for drilling equipment',icon:'⛽'},{name:'Defence',desc:'Critical components for defence applications',icon:'🛡'},{name:'Industrial Machinery',desc:'Custom machined parts for heavy industry',icon:'🏭'}]
const testimonials=[{text:'Exceptional precision and on-time delivery. Shri Laxmi has been our trusted machining partner for years.',author:'Procurement Manager',company:'Automotive OEM, Faridabad'},{text:'The quality of CNC turned parts is consistently excellent. Zero rejections in our last 50 orders.',author:'Quality Engineer',company:'Oil & Gas Company'},{text:'Reliable, affordable and precise. Best machining shop in the Faridabad industrial belt.',author:'Purchase Head',company:'Industrial Machinery Firm'}]

export default function Home(){
  const sectionRefs=useRef([])
  useEffect(()=>{const observer=new IntersectionObserver((entries)=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:0.1});sectionRefs.current.forEach(r=>r&&observer.observe(r));return()=>observer.disconnect()},[])
  const addRef=(el)=>{if(el&&!sectionRefs.current.includes(el))sectionRefs.current.push(el)}
  return(<div className="home">
    <section className="hero"><div className="hero-canvas"><HeroScene/></div><div className="hero-content container"><div className="hero-badge">Since 1999 · Faridabad, Haryana</div><h1 className="hero-title">Precision CNC<br/><span className="hero-accent">Machining Experts</span></h1><p className="hero-desc">High-precision CNC turning & machining solutions for Automotive,<br/>Oil & Gas, Defence and Industrial applications.</p><div className="hero-ctas"><a href="mailto:shrilaxmienterprises7@gmail.com" className="btn-primary">Request for Quotation (RFQ)</a><a href="https://wa.me/918887373451?text=Hello%2C%20I%20would%20like%20to%20discuss%20a%20machining%20requirement%20with%20Shri%20Laxmi%20Enterprises." target="_blank" rel="noreferrer" className="btn-outline">WhatsApp Us</a></div><div className="hero-phone">📞 +91 8887373451 / 8700663842</div></div><div className="hero-scroll"><div className="scroll-dot"/></div></section>

    <section className="stats-bar" ref={addRef}><div className="container stats-grid">{stats.map((s,i)=>(<div key={i} className="stat-item"><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>))}</div></section>

    <section className="about-preview reveal-section" ref={addRef}><div className="container about-grid"><div><div className="accent-line"/><h2 className="section-title">Built on Trust,<br/>Driven by Precision</h2><p className="about-desc">Shri Laxmi Enterprises has been a cornerstone of Faridabad's industrial ecosystem since 1999. With over 25 years of experience in CNC turning and machining, we deliver components that meet the strictest tolerances demanded by automotive OEMs, oil & gas equipment manufacturers, defence contractors and industrial machinery producers.</p><p className="about-desc">Our fleet of 5 high-precision CNC machines — including the Daewoo Puma 300 with a 400mm swing — ensures we can handle everything from small-batch prototypes to large-volume production runs.</p><Link to="/about" className="btn-outline" style={{marginTop:'1.5rem'}}>Learn More About Us</Link></div><div className="about-visual">{[{icon:'🏭',label:'ISO Quality Management'},{icon:'⚡',label:'Response within 24 hours'},{icon:'🎯',label:'Zero-defect commitment'},{icon:'🚚',label:'On-time delivery guarantee'}].map((c,i)=>(<div key={i} className="about-card"><div className="about-card-icon">{c.icon}</div><div className="about-card-label">{c.label}</div></div>))}</div></div></section>

    <section className="machines-section reveal-section" ref={addRef}><div className="container"><div className="accent-line"/><h2 className="section-title">Machine Infrastructure</h2><p className="section-subtitle">State-of-the-art CNC turning centres for every requirement</p><div className="machines-grid">{machines.map((m,i)=>(<Link to="/machines" key={i} className="machine-card"><div className="machine-tag">{m.tag}</div><div className="machine-icon">⚙</div><h3 className="machine-name">{m.name}</h3><p className="machine-spec">{m.spec}</p><div className="machine-arrow">→</div></Link>))}</div></div></section>

    <section className="products-section reveal-section" ref={addRef}><div className="container"><div className="accent-line"/><h2 className="section-title">Products We Manufacture</h2><p className="section-subtitle">Precision-machined components for critical applications</p><div className="products-grid">{products.map((p,i)=>(<Link to="/products" key={i} className="product-card"><div className="product-icon">{p.icon}</div><div className="product-name">{p.name}</div></Link>))}</div><div style={{textAlign:'center',marginTop:'2rem'}}><Link to="/contact" className="btn-outline">Looking for something else? Contact us →</Link></div></div></section>

    <section className="industries-section reveal-section" ref={addRef}><div className="container"><div className="accent-line"/><h2 className="section-title">Industries We Serve</h2><p className="section-subtitle">Trusted by procurement teams across high-demand sectors</p><div className="industries-grid">{industries.map((ind,i)=>(<Link to="/industries" key={i} className="industry-card"><div className="industry-icon">{ind.icon}</div><h3 className="industry-name">{ind.name}</h3><p className="industry-desc">{ind.desc}</p></Link>))}</div></div></section>

    <section className="testimonials-section reveal-section" ref={addRef}><div className="container"><div className="accent-line"/><h2 className="section-title">What Our Clients Say</h2><div className="testimonials-grid">{testimonials.map((t,i)=>(<div key={i} className="testimonial-card"><div className="testimonial-quote">"</div><p className="testimonial-text">{t.text}</p><div className="testimonial-author"><strong>{t.author}</strong><span>{t.company}</span></div></div>))}</div></div></section>

    <section className="cta-section reveal-section" ref={addRef}><div className="container cta-content"><h2 className="section-title">Ready to Discuss Your<br/><span style={{color:'var(--accent-bright)'}}>Machining Requirements?</span></h2><p className="section-subtitle">Get a response within 24 hours. No commitment required.</p><div className="cta-buttons"><a href="mailto:shrilaxmienterprises7@gmail.com" className="btn-primary" style={{fontSize:'1.15rem',padding:'1rem 2.5rem'}}>Send RFQ Now</a><Link to="/contact" className="btn-outline" style={{fontSize:'1.15rem',padding:'1rem 2.5rem'}}>Schedule Factory Visit</Link></div><p style={{marginTop:'1.5rem',color:'var(--text-muted)',fontSize:'0.9rem'}}>📍 E-55, Sanjay Colony, Sec-23, Faridabad &nbsp;|&nbsp; ✉ shrilaxmienterprises7@gmail.com</p></div></section>
  </div>)
}`,

'src/pages/Home.css': `.hero{position:relative;height:100vh;min-height:700px;display:flex;align-items:center;overflow:hidden;background:radial-gradient(ellipse at 60% 50%,#1a3a5c 0%,#0d1f35 60%,#060f1a 100%);}
.hero-canvas{position:absolute;inset:0;z-index:0;}.hero-content{position:relative;z-index:2;max-width:650px;}
.hero-badge{display:inline-block;background:rgba(90,163,217,0.15);border:1px solid rgba(90,163,217,0.3);color:#7ec8f0;font-size:0.8rem;letter-spacing:0.15em;padding:0.4rem 1rem;border-radius:20px;margin-bottom:1.5rem;text-transform:uppercase;font-weight:500;animation:fadeUp 0.6s ease 0.2s both;}
.hero-title{font-family:'Rajdhani',sans-serif;font-size:clamp(2.8rem,6vw,5rem);font-weight:700;line-height:1.05;margin-bottom:1.25rem;color:#fff;animation:fadeUp 0.6s ease 0.4s both;}
.hero-accent{background:linear-gradient(135deg,#5ba3d9,#7ec8f0,#c9a84c);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.hero-desc{color:#8fb3cc;font-size:1.05rem;line-height:1.7;margin-bottom:2rem;font-weight:300;animation:fadeUp 0.6s ease 0.6s both;}
.hero-ctas{display:flex;gap:1rem;flex-wrap:wrap;animation:fadeUp 0.6s ease 0.8s both;}
.hero-phone{margin-top:1.5rem;color:#5ba3d9;font-size:0.95rem;animation:fadeUp 0.6s ease 1s both;}
.hero-scroll{position:absolute;bottom:2rem;left:50%;transform:translateX(-50%);z-index:2;}
.scroll-dot{width:8px;height:8px;background:var(--accent);border-radius:50%;animation:scrollBounce 1.5s ease-in-out infinite;}
@keyframes scrollBounce{0%,100%{transform:translateY(0);opacity:1;}50%{transform:translateY(10px);opacity:0.4;}}
.stats-bar{background:rgba(26,58,92,0.6);border-top:1px solid rgba(90,163,217,0.2);border-bottom:1px solid rgba(90,163,217,0.2);padding:2.5rem 0;}
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:2rem;text-align:center;}
.stat-value{font-family:'Rajdhani',sans-serif;font-size:2.8rem;font-weight:700;color:#7ec8f0;line-height:1;margin-bottom:0.25rem;}
.stat-label{font-size:0.85rem;color:#8fb3cc;text-transform:uppercase;letter-spacing:0.1em;font-weight:500;}
.reveal-section{opacity:0;transform:translateY(40px);transition:opacity 0.7s ease,transform 0.7s ease;}
.reveal-section.visible{opacity:1;transform:translateY(0);}
.about-preview{background:var(--navy);}.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center;}
.about-desc{color:#8fb3cc;font-size:1rem;line-height:1.8;margin-bottom:1rem;font-weight:300;}
.about-visual{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
.about-card{background:rgba(26,58,92,0.5);border:1px solid rgba(90,163,217,0.2);border-radius:10px;padding:1.5rem 1rem;text-align:center;transition:border-color 0.3s,transform 0.3s;}
.about-card:hover{border-color:rgba(90,163,217,0.5);transform:translateY(-4px);}
.about-card-icon{font-size:2rem;margin-bottom:0.75rem;}.about-card-label{font-size:0.85rem;color:#8fb3cc;font-weight:500;line-height:1.4;}
.machines-section{background:linear-gradient(180deg,#060f1a 0%,#0d1f35 100%);}
.machines-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1.25rem;}
.machine-card{background:rgba(26,58,92,0.4);border:1px solid rgba(90,163,217,0.15);border-radius:10px;padding:1.75rem 1.25rem;text-decoration:none;color:inherit;transition:all 0.3s;position:relative;overflow:hidden;}
.machine-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#5ba3d9,transparent);opacity:0;transition:opacity 0.3s;}
.machine-card:hover{border-color:rgba(90,163,217,0.4);transform:translateY(-5px);background:rgba(26,58,92,0.7);}
.machine-card:hover::before{opacity:1;}
.machine-tag{font-size:0.7rem;color:#5ba3d9;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.75rem;font-weight:600;}
.machine-icon{font-size:2rem;margin-bottom:0.75rem;display:block;}
.machine-name{font-family:'Rajdhani',sans-serif;font-size:1.2rem;font-weight:700;color:#fff;margin-bottom:0.4rem;}
.machine-spec{font-size:0.8rem;color:#5ba3d9;font-weight:300;}
.machine-arrow{position:absolute;bottom:1rem;right:1.25rem;color:#5ba3d9;font-size:1.1rem;opacity:0;transition:opacity 0.3s;}
.machine-card:hover .machine-arrow{opacity:1;}
.products-section{background:var(--navy);}
.products-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:1rem;}
.product-card{background:rgba(26,58,92,0.35);border:1px solid rgba(90,163,217,0.15);border-radius:10px;padding:2rem 1rem;text-align:center;text-decoration:none;color:inherit;transition:all 0.3s;}
.product-card:hover{border-color:rgba(201,168,76,0.4);background:rgba(26,58,92,0.6);transform:translateY(-4px);}
.product-icon{font-size:2.2rem;margin-bottom:0.75rem;}
.product-name{font-family:'Rajdhani',sans-serif;font-size:1rem;font-weight:600;color:#e8f0f7;}
.industries-section{background:linear-gradient(180deg,#060f1a 0%,#0d1f35 100%);}
.industries-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1.5rem;}
.industry-card{background:rgba(26,58,92,0.4);border:1px solid rgba(90,163,217,0.15);border-radius:12px;padding:2.5rem 1.75rem;text-decoration:none;color:inherit;transition:all 0.3s;}
.industry-card:hover{border-color:rgba(90,163,217,0.4);transform:translateY(-5px);background:rgba(26,58,92,0.6);}
.industry-icon{font-size:2.5rem;margin-bottom:1rem;display:block;}
.industry-name{font-family:'Rajdhani',sans-serif;font-size:1.4rem;font-weight:700;margin-bottom:0.5rem;color:#fff;}
.industry-desc{font-size:0.9rem;color:#8fb3cc;line-height:1.6;font-weight:300;}
.testimonials-section{background:var(--navy);}
.testimonials-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.5rem;}
.testimonial-card{background:rgba(26,58,92,0.4);border:1px solid rgba(90,163,217,0.15);border-radius:12px;padding:2rem;}
.testimonial-quote{font-size:4rem;line-height:0.5;color:rgba(90,163,217,0.3);font-family:Georgia,serif;margin-bottom:1rem;}
.testimonial-text{color:#8fb3cc;font-size:0.95rem;line-height:1.75;margin-bottom:1.5rem;font-weight:300;font-style:italic;}
.testimonial-author{display:flex;flex-direction:column;gap:0.2rem;}
.testimonial-author strong{color:#fff;font-size:0.95rem;}.testimonial-author span{color:#5ba3d9;font-size:0.8rem;}
.cta-section{background:radial-gradient(ellipse at center,#1a3a5c 0%,#0d1f35 70%);border-top:1px solid rgba(90,163,217,0.2);text-align:center;}
.cta-content{max-width:700px;margin:0 auto;}
.cta-buttons{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;margin-top:1.5rem;}
@media(max-width:768px){.stats-grid{grid-template-columns:repeat(2,1fr);}.about-grid{grid-template-columns:1fr;gap:2rem;}.hero-ctas{flex-direction:column;}.hero-title{font-size:2.8rem;}.cta-buttons{flex-direction:column;align-items:center;}}`,

'src/pages/PageCommon.css': `.page{padding-top:80px;min-height:100vh;}
.page-hero{background:radial-gradient(ellipse at 50% 0%,#1a3a5c 0%,#0d1f35 70%);padding:5rem 0 4rem;border-bottom:1px solid rgba(90,163,217,0.15);text-align:center;}
.hero-badge-small{display:inline-block;background:rgba(90,163,217,0.12);border:1px solid rgba(90,163,217,0.25);color:#7ec8f0;font-size:0.75rem;letter-spacing:0.18em;padding:0.35rem 1rem;border-radius:20px;margin-bottom:1.25rem;text-transform:uppercase;font-weight:500;}
.page-title{font-family:'Rajdhani',sans-serif;font-size:clamp(2.2rem,5vw,3.8rem);font-weight:700;color:#fff;margin-bottom:0.75rem;}
.page-subtitle{color:#8fb3cc;font-size:1.05rem;font-weight:300;max-width:600px;margin:0 auto;line-height:1.6;}
.page-section{padding:5rem 0;}.body-text{color:#8fb3cc;font-size:1rem;line-height:1.85;margin-bottom:1.25rem;font-weight:300;}
.two-col{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:start;}
.info-cards{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
.info-card{background:rgba(26,58,92,0.5);border:1px solid rgba(90,163,217,0.2);border-radius:10px;padding:1.5rem 1.25rem;transition:border-color 0.3s;}
.info-card:hover{border-color:rgba(90,163,217,0.4);}
.info-card-title{font-size:0.75rem;color:#5ba3d9;text-transform:uppercase;letter-spacing:0.12em;font-weight:600;margin-bottom:0.5rem;}
.info-card-value{font-family:'Rajdhani',sans-serif;font-size:1.1rem;font-weight:700;color:#fff;}
.values-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1.5rem;}
.value-card{background:rgba(26,58,92,0.35);border:1px solid rgba(90,163,217,0.15);border-radius:12px;padding:2rem 1.5rem;transition:all 0.3s;}
.value-card:hover{border-color:rgba(90,163,217,0.35);transform:translateY(-4px);}
.value-icon{font-size:2.2rem;margin-bottom:1rem;}.value-title{font-family:'Rajdhani',sans-serif;font-size:1.2rem;font-weight:700;color:#fff;margin-bottom:0.5rem;}
.value-desc{color:#8fb3cc;font-size:0.9rem;line-height:1.7;font-weight:300;}
.machines-list{display:flex;flex-direction:column;gap:1.5rem;}
.machine-detail-card{background:rgba(26,58,92,0.4);border:1px solid rgba(90,163,217,0.15);border-radius:12px;padding:2rem 2.5rem;display:grid;grid-template-columns:auto 1fr auto;gap:2rem;align-items:center;transition:all 0.3s;}
.machine-detail-card:hover{border-color:rgba(90,163,217,0.35);transform:translateX(6px);}
.machine-num{font-family:'Rajdhani',sans-serif;font-size:2.5rem;font-weight:700;color:rgba(90,163,217,0.2);min-width:48px;}
.machine-detail-name{font-family:'Rajdhani',sans-serif;font-size:1.5rem;font-weight:700;color:#fff;margin-bottom:0.4rem;}
.machine-detail-specs{display:flex;gap:1.5rem;flex-wrap:wrap;}
.spec-item{font-size:0.85rem;color:#5ba3d9;background:rgba(90,163,217,0.1);padding:0.3rem 0.75rem;border-radius:4px;font-weight:500;}
.machine-badge-large{background:linear-gradient(135deg,#2a5f8f,#5ba3d9);color:white;padding:0.5rem 1.2rem;border-radius:6px;font-size:0.8rem;font-family:'Rajdhani',sans-serif;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;white-space:nowrap;}
.products-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1.5rem;}
.product-detail-card{background:rgba(26,58,92,0.4);border:1px solid rgba(90,163,217,0.15);border-radius:12px;padding:2rem;transition:all 0.3s;}
.product-detail-card:hover{border-color:rgba(201,168,76,0.3);transform:translateY(-4px);}
.product-detail-icon{font-size:2.5rem;margin-bottom:1rem;}.product-detail-name{font-family:'Rajdhani',sans-serif;font-size:1.35rem;font-weight:700;color:#fff;margin-bottom:0.5rem;}
.product-detail-desc{color:#8fb3cc;font-size:0.9rem;line-height:1.65;font-weight:300;}
.industries-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.5rem;}
.industry-detail-card{background:rgba(26,58,92,0.4);border:1px solid rgba(90,163,217,0.15);border-radius:12px;padding:2.5rem 2rem;transition:all 0.3s;}
.industry-detail-card:hover{border-color:rgba(90,163,217,0.4);transform:translateY(-5px);}
.industry-detail-icon{font-size:3rem;margin-bottom:1.25rem;display:block;}
.industry-detail-name{font-family:'Rajdhani',sans-serif;font-size:1.6rem;font-weight:700;color:#fff;margin-bottom:0.75rem;}
.industry-detail-desc{color:#8fb3cc;font-size:0.92rem;line-height:1.75;font-weight:300;margin-bottom:1.25rem;}
.industry-tags{display:flex;flex-wrap:wrap;gap:0.5rem;}
.industry-tag{background:rgba(90,163,217,0.1);border:1px solid rgba(90,163,217,0.2);color:#7ec8f0;font-size:0.75rem;padding:0.25rem 0.7rem;border-radius:4px;font-weight:500;}
.contact-grid{display:grid;grid-template-columns:1fr 1.2fr;gap:4rem;}
.contact-info h3{font-family:'Rajdhani',sans-serif;font-size:1.3rem;font-weight:700;color:#fff;margin-bottom:1.5rem;margin-top:2rem;}
.contact-info h3:first-child{margin-top:0;}
.contact-item{display:flex;align-items:flex-start;gap:0.75rem;margin-bottom:1rem;}
.contact-item-icon{font-size:1.1rem;margin-top:2px;flex-shrink:0;}.contact-item-text{color:#8fb3cc;font-size:0.92rem;line-height:1.6;}
.contact-form{background:rgba(26,58,92,0.4);border:1px solid rgba(90,163,217,0.2);border-radius:14px;padding:2.5rem;}
.form-title{font-family:'Rajdhani',sans-serif;font-size:1.5rem;font-weight:700;color:#fff;margin-bottom:0.4rem;}
.form-subtitle{color:#8fb3cc;font-size:0.88rem;margin-bottom:2rem;}
.form-group{margin-bottom:1.25rem;}
.form-group label{display:block;font-size:0.8rem;color:#5ba3d9;letter-spacing:0.1em;text-transform:uppercase;font-weight:600;margin-bottom:0.5rem;}
.form-group input,.form-group textarea,.form-group select{width:100%;background:rgba(13,31,53,0.8);border:1px solid rgba(90,163,217,0.25);border-radius:6px;padding:0.75rem 1rem;color:#fff;font-family:'Inter',sans-serif;font-size:0.92rem;transition:border-color 0.2s;outline:none;}
.form-group input:focus,.form-group textarea:focus,.form-group select:focus{border-color:rgba(90,163,217,0.5);}
.form-group textarea{resize:vertical;min-height:120px;}.form-group select option{background:#0d1f35;}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
.submit-btn{width:100%;background:linear-gradient(135deg,#2a5f8f,#5ba3d9);color:white;border:none;padding:0.9rem;border-radius:6px;font-family:'Rajdhani',sans-serif;font-size:1.1rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;cursor:pointer;transition:all 0.3s;margin-top:0.5rem;}
.submit-btn:hover{box-shadow:0 6px 20px rgba(90,163,217,0.4);transform:translateY(-2px);}
.map-container{margin-top:4rem;border-radius:12px;overflow:hidden;border:1px solid rgba(90,163,217,0.2);height:400px;}
.map-container iframe{width:100%;height:100%;border:none;filter:invert(90%) hue-rotate(180deg);}
@media(max-width:768px){.two-col{grid-template-columns:1fr;gap:2rem;}.contact-grid{grid-template-columns:1fr;gap:2rem;}.machine-detail-card{grid-template-columns:1fr;gap:1rem;}.form-row{grid-template-columns:1fr;}}`,

'src/pages/About.jsx': `import './PageCommon.css'
export default function About(){
  return(<div className="page"><div className="page-hero"><div className="container"><div className="hero-badge-small">Our Story</div><h1 className="page-title">About Shri Laxmi Enterprises</h1><p className="page-subtitle">25+ years of precision machining from the heart of Faridabad's industrial belt</p></div></div><section className="page-section"><div className="container"><div className="two-col"><div><div className="accent-line"/><h2 className="section-title">Since 1999</h2><p className="body-text">Shri Laxmi Enterprises was founded in 1999 in Faridabad, Haryana — one of India's most prominent industrial manufacturing hubs. From the very beginning, our focus has been singular: deliver precision-machined components that our clients can trust, every single time.</p><p className="body-text">Over 25 years, we have grown from a single-machine operation to a fleet of five high-precision CNC turning centres, serving clients across the automotive, oil & gas, defence, and industrial machinery sectors.</p><p className="body-text">Our facility is located at E-55, Sanjay Colony, Sector-23, Faridabad — strategically positioned near major industrial clusters in NCR, enabling fast turnaround and easy logistics for our clients.</p></div><div className="info-cards">{[{title:'Founded',value:'1999'},{title:'Location',value:'Faridabad, Haryana'},{title:'Specialization',value:'CNC Turning & Machining'},{title:'Certification',value:'ISO Quality Management'}].map((item,i)=>(<div key={i} className="info-card"><div className="info-card-title">{item.title}</div><div className="info-card-value">{item.value}</div></div>))}</div></div><div className="values-grid" style={{marginTop:'4rem'}}>{[{icon:'🎯',title:'Precision First',desc:'Every component is machined to the tightest tolerances. We treat precision not as a feature but as a baseline commitment.'},{icon:'🕐',title:'On-Time Delivery',desc:'We understand that production line delays are costly. Our scheduling is built around your deadlines.'},{icon:'💰',title:'Cost-Effective',desc:'World-class precision does not have to come at a premium. Our efficient processes keep costs competitive.'},{icon:'🤝',title:'Long-Term Partnerships',desc:'Most of our clients have been with us for years. We build relationships, not just components.'}].map((v,i)=>(<div key={i} className="value-card"><div className="value-icon">{v.icon}</div><h3 className="value-title">{v.title}</h3><p className="value-desc">{v.desc}</p></div>))}</div></div></section></div>)
}`,

'src/pages/Machines.jsx': `import './PageCommon.css'
const machines=[{name:'Daewoo Puma 300 C',specs:['Dia: 400mm','Length: 630mm','Spindle Nose: ASA A2-11','Spindle Bore: 104mm'],badge:'Heavy Duty',desc:'Our largest and most powerful CNC turning centre. Ideal for large-diameter components used in oil & gas and industrial machinery sectors.'},{name:'Goodway CNC',specs:['Dia: 200mm','Length: 250mm'],badge:'Precision',desc:'High-accuracy turning centre ideal for automotive and precision components requiring tight tolerances.'},{name:'Hardinge CNC',specs:['Dia: 200mm','Length: 200mm'],badge:'High Accuracy',desc:'Known for exceptional rigidity and thermal stability, perfect for high-precision, small-batch production.'},{name:'Ace Micromatic CNC',specs:['Dia: 150mm','Length: 300mm'],badge:'Versatile',desc:'Reliable and versatile turning centre for a wide range of components. A staple of our production floor.'},{name:'Takisawa CNC',specs:['Dia: 200mm','Length: 250mm'],badge:'Reliable',desc:'Dependable Japanese-built CNC lathe with excellent repeatability, suited for medium-volume production runs.'}]
export default function Machines(){
  return(<div className="page"><div className="page-hero"><div className="container"><div className="hero-badge-small">Our Equipment</div><h1 className="page-title">Machine Infrastructure</h1><p className="page-subtitle">A fleet of 5 precision CNC turning centres to handle any requirement</p></div></div><section className="page-section"><div className="container"><div className="accent-line"/><div className="machines-list">{machines.map((m,i)=>(<div key={i} className="machine-detail-card"><div className="machine-num">0{i+1}</div><div><div className="machine-detail-name">{m.name}</div><div className="machine-detail-specs">{m.specs.map((s,j)=>(<span key={j} className="spec-item">{s}</span>))}</div><p style={{color:'#8fb3cc',fontSize:'0.9rem',marginTop:'0.75rem',fontWeight:300,lineHeight:1.6}}>{m.desc}</p></div><div className="machine-badge-large">{m.badge}</div></div>))}</div></div></section></div>)
}`,

'src/pages/Products.jsx': `import { Link } from 'react-router-dom'
import './PageCommon.css'
const products=[{icon:'⚙',name:'Bearing Caps',desc:'Precision-machined bearing caps for automotive and industrial applications. Tight tolerances, consistent quality across large production runs.'},{icon:'🔩',name:'Universal Joint Cross',desc:'CNC turned universal joint crosses for driveline applications. Critical dimensional accuracy for smooth power transmission.'},{icon:'🔧',name:'Alloy Wheel Center Bush',desc:'High-precision center bushes for alloy wheels. Machined to exacting specifications for proper fitment and balance.'},{icon:'⚙',name:'Crank Bush Insert',desc:'Durable crank bush inserts for engines and industrial machinery. Manufactured to OEM specifications.'},{icon:'🔩',name:'Valve Child Parts',desc:'Precision components for valve assemblies used in oil & gas and industrial fluid control systems.'},{icon:'🔧',name:'Hammer Union Components',desc:'High-strength machined components for hammer union assemblies used in oil & gas drilling and wellhead equipment.'}]
export default function Products(){
  return(<div className="page"><div className="page-hero"><div className="container"><div className="hero-badge-small">What We Make</div><h1 className="page-title">Products We Manufacture</h1><p className="page-subtitle">Precision-machined components for critical industrial applications</p></div></div><section className="page-section"><div className="container"><div className="accent-line"/><div className="products-list">{products.map((p,i)=>(<div key={i} className="product-detail-card"><div className="product-detail-icon">{p.icon}</div><div className="product-detail-name">{p.name}</div><p className="product-detail-desc">{p.desc}</p></div>))}</div><div style={{textAlign:'center',marginTop:'3rem',padding:'2.5rem',background:'rgba(26,58,92,0.3)',border:'1px solid rgba(90,163,217,0.2)',borderRadius:'12px'}}><h3 style={{fontFamily:'Rajdhani,sans-serif',fontSize:'1.5rem',color:'#fff',marginBottom:'0.5rem'}}>Looking for something else?</h3><p style={{color:'#8fb3cc',marginBottom:'1.5rem',fontWeight:300}}>We machine a wide range of custom components. Share your drawing or requirement and we will respond within 24 hours.</p><Link to="/contact" className="btn-primary">Contact Us →</Link></div></div></section></div>)
}`,

'src/pages/Industries.jsx': `import './PageCommon.css'
const industries=[{icon:'🚗',name:'Automotive',desc:'We supply precision-machined components to automotive OEMs and Tier-1 & Tier-2 suppliers across the NCR region. Our parts go into engines, drivelines, suspension systems and more.',tags:['Engine Components','Driveline Parts','Suspension','Wheel Systems']},{icon:'⛽',name:'Oil & Gas',desc:'High-strength machined components for drilling equipment, wellhead assemblies and fluid control systems. We understand the critical nature of oil & gas components and the zero-tolerance quality they demand.',tags:['Drilling Equipment','Wellhead Parts','Hammer Unions','Valve Components']},{icon:'🛡',name:'Defence',desc:'Precision components for defence and allied engineering applications. We follow strict quality protocols to meet the dimensional and material requirements of defence-grade components.',tags:['Allied Engineering','Defence Machinery','Precision Parts']},{icon:'🏭',name:'Industrial Machinery',desc:'Custom machined components for heavy industrial machinery manufacturers. From bearing housings to custom inserts, we handle complex turned parts for machinery builders across India.',tags:['Bearing Housings','Custom Inserts','Bushes & Shafts','Flanges']}]
export default function Industries(){
  return(<div className="page"><div className="page-hero"><div className="container"><div className="hero-badge-small">Who We Serve</div><h1 className="page-title">Industries We Serve</h1><p className="page-subtitle">Trusted machining partner across four critical industrial sectors</p></div></div><section className="page-section"><div className="container"><div className="accent-line"/><div className="industries-list">{industries.map((ind,i)=>(<div key={i} className="industry-detail-card"><span className="industry-detail-icon">{ind.icon}</span><div className="industry-detail-name">{ind.name}</div><p className="industry-detail-desc">{ind.desc}</p><div className="industry-tags">{ind.tags.map((t,j)=>(<span key={j} className="industry-tag">{t}</span>))}</div></div>))}</div></div></section></div>)
}`,

'src/pages/Contact.jsx': `import { useState } from 'react'
import './PageCommon.css'
export default function Contact(){
  const [sent,setSent]=useState(false)
  const handleSubmit=(e)=>{e.preventDefault();const form=e.target;const subject=encodeURIComponent('RFQ / Inquiry - Shri Laxmi Enterprises');const body=encodeURIComponent('Name: '+form.name.value+'\\nCompany: '+form.company.value+'\\nPhone: '+form.phone.value+'\\nEmail: '+form.email.value+'\\nRequirement: '+form.requirement.value+'\\nMessage: '+form.message.value);window.open('mailto:shrilaxmienterprises7@gmail.com?subject='+subject+'&body='+body);setSent(true)}
  return(<div className="page"><div className="page-hero"><div className="container"><div className="hero-badge-small">Get In Touch</div><h1 className="page-title">Contact & Request for Quotation</h1><p className="page-subtitle">Send us your requirements and get a response within 24 hours</p></div></div><section className="page-section"><div className="container"><div className="contact-grid"><div className="contact-info"><div className="accent-line"/><h3>Our Address</h3><div className="contact-item"><span className="contact-item-icon">📍</span><span className="contact-item-text">E-55, Sanjay Colony, Sec-23/24,<br/>Opp. Punjab Rolling Mill Chowk,<br/>Next to Hotel Olive, Faridabad</span></div><h3>Phone Numbers</h3><div className="contact-item"><span className="contact-item-icon">📞</span><span className="contact-item-text">+91 8887373451</span></div><div className="contact-item"><span className="contact-item-icon">📞</span><span className="contact-item-text">+91 8700663842</span></div><div className="contact-item"><span className="contact-item-icon">📞</span><span className="contact-item-text">+91 9810105607</span></div><h3>Email</h3><div className="contact-item"><span className="contact-item-icon">✉</span><span className="contact-item-text">shrilaxmienterprises7@gmail.com</span></div><h3>WhatsApp</h3><a href="https://wa.me/918887373451?text=Hello%2C%20I%20would%20like%20to%20discuss%20a%20machining%20requirement%20with%20Shri%20Laxmi%20Enterprises." target="_blank" rel="noreferrer" style={{display:'inline-block',background:'rgba(37,211,102,0.1)',border:'1px solid rgba(37,211,102,0.3)',color:'#25D366',padding:'0.6rem 1.2rem',borderRadius:'6px',fontSize:'0.9rem',marginTop:'0.25rem'}}>Chat on WhatsApp →</a><h3 style={{marginTop:'2rem'}}>Response Time</h3><div style={{background:'rgba(90,163,217,0.08)',border:'1px solid rgba(90,163,217,0.2)',borderRadius:'8px',padding:'1rem 1.25rem'}}><p style={{color:'#7ec8f0',fontFamily:'Rajdhani,sans-serif',fontSize:'1.1rem',fontWeight:700}}>⚡ Within 24 Hours</p><p style={{color:'#8fb3cc',fontSize:'0.85rem',marginTop:'0.25rem'}}>We respond to all RFQs and inquiries within 24 business hours.</p></div></div><div><div className="contact-form"><div className="form-title">Send RFQ / Inquiry</div><div className="form-subtitle">Fill in the details and we will get back to you promptly.</div>{sent?(<div style={{textAlign:'center',padding:'2rem',color:'#7ec8f0'}}><div style={{fontSize:'2.5rem',marginBottom:'1rem'}}>✅</div><p style={{fontFamily:'Rajdhani,sans-serif',fontSize:'1.2rem',fontWeight:700}}>Your email client has opened!</p><p style={{color:'#8fb3cc',fontSize:'0.9rem',marginTop:'0.5rem'}}>Please send the pre-filled email to complete your inquiry.</p></div>):(<form onSubmit={handleSubmit}><div className="form-row"><div className="form-group"><label>Full Name *</label><input name="name" required placeholder="Your name"/></div><div className="form-group"><label>Company Name</label><input name="company" placeholder="Your company"/></div></div><div className="form-row"><div className="form-group"><label>Phone *</label><input name="phone" required placeholder="+91 XXXXXXXXXX"/></div><div className="form-group"><label>Email</label><input name="email" type="email" placeholder="your@email.com"/></div></div><div className="form-group"><label>Requirement Type</label><select name="requirement"><option value="">Select type...</option><option>CNC Turned Components</option><option>Bearing Caps</option><option>Universal Joint Cross</option><option>Alloy Wheel Center Bush</option><option>Crank Bush Insert</option><option>Valve Parts</option><option>Hammer Union Parts</option><option>Custom Requirement</option></select></div><div className="form-group"><label>Details / Message</label><textarea name="message" placeholder="Describe your requirement, quantities, material, tolerance etc."/></div><button type="submit" className="submit-btn">Send Inquiry →</button></form>)}</div></div></div><div className="map-container"><iframe title="Shri Laxmi Enterprises Location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.8!2d77.2987851!3d28.3527922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDIxJzEwLjEiTiA3N8KwMTcnNTUuNiJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin" allowFullScreen loading="lazy"/></div></div></section></div>)
}`
};

Object.entries(files).forEach(([filePath, content]) => {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('✅ Created:', filePath);
});

console.log('\n🎉 All files created! Now run: npm run dev');