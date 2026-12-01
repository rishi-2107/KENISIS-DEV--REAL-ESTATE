const loader = document.querySelector('.loader');
window.addEventListener('load', () => setTimeout(() => loader.classList.add('done'), 650));

// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
function closeMenu(){menuToggle.classList.remove('active');mobileNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}
menuToggle.addEventListener('click',()=>{const open=!mobileNav.classList.contains('open');menuToggle.classList.toggle('active',open);mobileNav.classList.toggle('open',open);menuToggle.setAttribute('aria-expanded',String(open));});
mobileNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));

// Scroll reveal
const revealObserver = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

// Animated statistics
const counterObserver = new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target;const target=Number(el.dataset.count);const duration=1500;const start=performance.now();function tick(now){const progress=Math.min((now-start)/duration,1);const eased=1-Math.pow(1-progress,4);el.textContent=Math.floor(target*eased).toLocaleString('en-IN');if(progress<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);counterObserver.unobserve(el);}),{threshold:.7});
document.querySelectorAll('.counter').forEach(el=>counterObserver.observe(el));

// Property category filtering
const filterButtons=document.querySelectorAll('.filter');
const propertyCards=document.querySelectorAll('.property-card');
filterButtons.forEach(button=>button.addEventListener('click',()=>{filterButtons.forEach(b=>b.classList.remove('active'));button.classList.add('active');const filter=button.dataset.filter;propertyCards.forEach(card=>{const show=filter==='all'||card.dataset.category===filter;card.classList.toggle('hidden',!show);});}));

// Custom cursor and magnetic micro-interactions (desktop only)
const dot=document.querySelector('.cursor-dot'),ring=document.querySelector('.cursor-ring');
if(window.matchMedia('(hover:hover) and (pointer:fine)').matches){
 let mx=0,my=0,rx=0,ry=0;
 window.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px';});
 function follow(){rx+=(mx-rx)*.16;ry+=(my-ry)*.16;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(follow);}follow();
 document.querySelectorAll('a,button').forEach(el=>{el.addEventListener('mouseenter',()=>ring.classList.add('hover'));el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));});
 document.querySelectorAll('.magnetic').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();const x=(e.clientX-r.left-r.width/2)*.12;const y=(e.clientY-r.top-r.height/2)*.12;el.style.transform=`translate(${x}px,${y}px)`;});el.addEventListener('mouseleave',()=>el.style.transform='');});
}

// Demo enquiry form feedback. Replace with a real endpoint before launch.
document.querySelector('.enquiry-form').addEventListener('submit',e=>{e.preventDefault();const note=document.querySelector('.form-note');note.textContent='Thank you! Your enquiry has been captured in this demo. Connect a backend to receive submissions.';note.style.color='#dce9bd';e.target.reset();});

// Header contrast and subtle parallax
const header=document.querySelector('.site-header');
window.addEventListener('scroll',()=>{header.style.background=window.scrollY>60?'rgba(20,43,36,.94)':'transparent';header.style.backdropFilter=window.scrollY>60?'blur(12px)':'none';},{passive:true});
