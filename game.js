'use strict';
// Turn on each listing only after an signed-out device can download it.
const releases = [
  ['ios', false, 'https://apps.apple.com/app/id6849569650','App Store'],
  ['android', false, 'https://play.google.com/store/apps/details?id=com.codebuckyllc.huecat','Google Play']
];
for(const [id,live,url,label] of releases){
  if(!live) continue;
  const link=document.createElement('a');
  link.href=url;
  link.textContent=label+' ↗';
  document.getElementById(id).replaceWith(link);
}
const promptLine=document.getElementById('prompt'),dots=document.getElementById('dots'),next=document.getElementById('next');
const shades=[['#f17849','#f38d40','#eb6254'],['#228685','#28877b','#248b99'],['#8875cc','#9572cb','#817eda'],['#d88798','#e28d8b','#dc7e9f']];
let round=0;
function play(){
  const palette=shades[round++%shades.length];
  document.documentElement.style.setProperty('--color',palette[0]);
  promptLine.textContent='Which dot matches the circle?';
  dots.replaceChildren();
  next.hidden=true;
  const correct=Math.floor(Math.random()*3);
  for(let i=0;i<3;i++){
    const button=document.createElement('button');
    button.setAttribute('aria-label',['Left','Middle','Right'][i]+' paint dot');
    button.style.setProperty('--dot',palette[(i-correct+3)%3]);
    button.onclick=()=>{
      for(const dot of dots.children) dot.disabled=true;
      dots.children[correct].setAttribute('aria-pressed','true');
      promptLine.textContent=i===correct?'Spot on!':'Close! The ring shows the match.';
      next.hidden=false;
      next.focus({preventScroll:true});
    };
    dots.append(button);
  }
}
next.onclick=()=>{play();dots.firstChild.focus({preventScroll:true})};
play();
