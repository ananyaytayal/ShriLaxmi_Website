import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'
const navLinks=[{path:'/',label:'Home'},{path:'/about',label:'About'},{path:'/machines',label:'Machines'},{path:'/products',label:'Products'},{path:'/industries',label:'Industries'},{path:'/contact',label:'Contact'}]
export default function Navbar(){
const [scrolled,setScrolled]=useState(false)
const [menuOpen,setMenuOpen]=useState(false)
const location=useLocation()
useEffect(()=>{const onScroll=()=>setScrolled(window.scrollY>50);window.addEventListener('scroll',onScroll);return()=>window.removeEventListener('scroll',onScroll)},[])
useEffect(()=>{setMenuOpen(false)},[location])
return(<nav className={`navbar ${scrolled?'scrolled':''}`}><div className="nav-container"><Link to="/" className="nav-logo"><div className="logo-icon">SLE</div><div className="logo-text"><span className="logo-main">SHRI LAXMI</span><span className="logo-sub">ENTERPRISES</span></div></Link><ul className={`nav-links ${menuOpen?'open':''}`}>{navLinks.map(l=>(<li key={l.path}><Link to={l.path} className={location.pathname===l.path?'active':''}>{l.label}</Link></li>))}<li><Link to="/contact" className="nav-rfq-btn">Request Quote</Link></li></ul><button className="hamburger" onClick={()=>setMenuOpen(!menuOpen)}><span/><span/><span/></button></div></nav>)
}