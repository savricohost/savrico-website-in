(()=>{
const page=location.pathname.split('/').pop()
document.querySelectorAll('nav a').forEach(a=>{if(page===a.getAttribute('href'))a.setAttribute('aria-current','page')})
const bar=document.querySelector('.showcase')
if(!bar)return
const slides=[['precision.jpg','Robotic automation','White robotic arm working on an automotive component'],['factory.jpg','Operator interfaces','Engineer at an industrial touchscreen'],['robot.jpg','Welding systems','Welding robot and steel fixtures']]
let n=0
const photo=document.querySelector('.plant')
bar.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
 n=(n+(i?1:2))%3
 const [src,label,alt]=slides[n]
 photo.src=src;photo.alt=alt
 bar.querySelector('strong').textContent='0'+(n+1)+' / 03'
 bar.querySelector('span').textContent=label
 bar.style.setProperty('--pos',100*(n+1)/3+'%')
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)photo.animate([{opacity:.4},{opacity:1}],450)
})
})()
