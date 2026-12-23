const byId=id=>document.getElementById(id);
const letter=byId('letter');
byId('open').onclick=()=>{letter.showModal();letter.scrollTop=0};
byId('close').onclick=()=>letter.close();
letter.addEventListener('click',e=>{
  if(e.target===letter) letter.close();
});
const sound=byId('sound'), piano=byId('piano');
sound.onclick=async()=>{
  if(piano.paused){
    piano.volume=.55;
    try{await piano.play()}catch{byId('caption').textContent='Повторить'}
  }else piano.pause();
};
function soundState(){
  sound.setAttribute('aria-pressed',String(!piano.paused));
  byId('caption').textContent=piano.paused?'Музыка':'Пауза';
}
piano.onplaying=piano.onpause=soundState;
function tick(){
  const now=new Date();
  for(const [id,offset] of [['spb',3],['krs',7]]){
    const time=new Date(now.getTime()+offset*3600000).toISOString().slice(11,16);
    byId(id).textContent=time;
    byId(id).dateTime=time;
  }
  setTimeout(tick,60000-now.getTime()%60000+10);
}
tick();
const sky=document.querySelector('.sky');
function add(type,x,y,size,delay){
  const n=document.createElement('i');
  n.className=type;
  n.style.cssText='left:'+x+'%;top:'+y+'%;--size:'+size+'px;animation-delay:-'+delay+'s';
  sky.append(n);
}
[[6,36,17],[16,18,11],[39,16,19],[48,29,10],[54,41,20],[56,25,11],[62,21,6],[43,67,13],[25,8,7],[78,10,9],[87,48,13],[8,60,8],[92,28,12],[29,55,6]].forEach(([x,y,s],i)=>add('spark',x,y,s,i*1.63));
[19,39,66,79,99,106].forEach((x,i)=>add('petal',x,-5,0,i*3.79));
