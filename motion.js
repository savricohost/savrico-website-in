(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const panel=document.querySelector('.consult')
if(panel){
const stages=[
['Map the machines, software and manual steps behind one production order. Identify where delays begin and choose a measure for the pilot.','Explore machines','machines.html'],
['Connect one work cell to the production system. Test signal quality, order matching and recovery after a network interruption.','View project examples','projects.html'],
['Compare pilot results with the original shift data. Document operator procedures and schedule the next line around planned downtime.','Discuss your rollout','contact.html']]
const buttons=panel.querySelectorAll('button'),nodes=panel.querySelectorAll('g'),copy=panel.querySelector('p'),link=panel.querySelector('a')
buttons.forEach((button,i)=>button.onclick=()=>{
buttons.forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);nodes[j].classList.toggle('active',i===j)})
const [message,title,url]=stages[i]
copy.textContent=message;link.textContent=title+' ↗';link.href=url
if(!reduce.matches){copy.animate([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'none'}],300)
panel.querySelector('.pulse').getAnimations().forEach(a=>{a.currentTime=0;a.play()})}
})
}
if('IntersectionObserver' in window){
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
if(!isIntersecting)return
observer.unobserve(target)
if(reduce.matches)return
target.style.animationDelay=(Array.from(target.parentNode.children).indexOf(target)%3)*65+'ms'
target.classList.add('enter')
if(target.matches('.network'))target.querySelector('.pulse').getAnimations().forEach(a=>{a.currentTime=0;a.play()})
}),{threshold:.06})
document.querySelectorAll('.gallery a,article,.network,.study aside').forEach(el=>observer.observe(el))
}
})()
