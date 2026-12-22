const $=id=>document.getElementById(id)
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const ink='#090f1c', gold='#eab974', edge='#986039', blue='#75defc'
const paint=f=>f.startsWith('@')?'url(#'+f.slice(1)+')':f
function shape(tag,attrs,f,s='none',w=2){
 return `<${tag} ${attrs} fill="${paint(f)}" stroke="${paint(s)}" stroke-width="${w}"/>`
}
const box=(x,y,w,h,f,s,r=0,b)=>shape('rect',`x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"`,f,s,b)
const disk=(x,y,r,f,s,w)=>shape('circle',`cx="${x}" cy="${y}" r="${r}"`,f,s,w)
const path=(d,f='none',s,w)=>shape('path','d="'+d+'"',f,s,w)
const group=(x,y,body,a=0,k=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${body}</g>`
const ring=(n,r,body)=>repeat(n,i=>group(0,0,group(0,-r,body),360*i/n))
const svg=(view,body)=>`<svg viewBox="${view}" aria-hidden="true">${body}</svg>`
const star=path('M0 -12L3 -3L10 0L3 3L0 12L-3 3L-10 0L-3 -3Z','#fff6ca')
const symbols=[
 path('M10 -18A21 21 0 1 0 19 12Q-12 14 10 -18',gold),
 path('M0 -23L6 -7L23 -6L10 5L14 22L0 12L-14 22L-10 5L-23 -6L-6 -7Z',gold),
 path('M-16 3L25 -23L2 16Z',gold)+disk(-9,10,11,gold)+path('M-20 -1L11 -21M6 19L24 -6','none',gold),
 ring(12,18,path('M-3 3L0 -6L3 3Z',gold))+disk(0,0,12,gold)]
const gear=ring(12,19,box(-4,-6,8,11,gold))+disk(0,0,19,gold)+disk(0,0,10,ink)
const crank=path('M-20 15H-8V-14H16','none',gold,7)+box(10,-20,15,12,edge,gold,4)
const icons=[disk(-10,-10,10,'none',gold,5)+path('M-4 -4L18 18l5 -5M11 11l6 -6','none',gold,5),crank,gear,
 box(-16,-21,32,42,gold,edge,3)+repeat(4,i=>box(-11,i*8-13,22,2,edge)),disk(0,0,21,ink,gold)+star]
function gradient(id,colors,rad=false,h=false){
 const tag=rad?'radialGradient':'linearGradient'
 return `<${tag} id="${id}" x2="${+h}" y2="${+!h}">`+colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')+`</${tag}>`
}
const defs='<defs>'+
 gradient('wall',['#10172d','#315067','#18243a'])+gradient('oak',['#30192a','#995438','#553034','#261725'],false,true)+
 gradient('metal',['#fff2aa','#df9d4c','#794126','#c98945','#48232a'])+
 gradient('steel',['#405b70','#192a42','#0b1224'])+gradient('sky',['#080e33','#214887','#4baed1','#f4b09c'])+
 gradient('floor',['#201828','#794336','#311c2d'])+gradient('sunrise',['#526daa','#bb91bd','#ffac81','#ffea9a','#de8568'])+
 gradient('warm',['#fff5a6','#ff9a3288','#fd6a1700'],true)+gradient('cool',['#d7ffffcc','#69dfff55','#67dfff00'],true)+
 gradient('shade',['#04081900','#03051500','#020319aa'],true)+
 '<clipPath id="arch"><path d="M240 455V205A155 155 0 0 1 550 205V455Z"/></clipPath></defs>'
const comet=path('M0 0L143 -69L7 5Z','#bcffff99')+path('M0 0L103 -46L3 3Z','#fff')+disk(0,0,33,'@cool')+disk(0,0,5,'white')
const sky=box(230,40,330,430,'@sky')+repeat(115,i=>`<g class="spark" style="animation-delay:-${i%19/5}s">`+group(242+i*137%309,55+i*i*47%310,i%11?disk(0,0,i%3*.5+.5,'#e4ffff'):star,0,.7)+'</g>')+
 disk(338,176,136,'@cool')+disk(338,176,41,'#e1ffff')+repeat(8,i=>disk(318+i*17%38,154+i*11%42,i%7+3,'#abddee66'))+group(435,238,comet)+
 repeat(23,i=>group(230+i*15,345+i*31%54,path('M-18 100V0L0 -28L18 0V100',i%2?'#284670':'#152c50')+box(-3,5,5,10,gold)))+
 repeat(9,i=>group(240+i*39,400-i*17%40,path('M-25 90V0L0 -31L25 0V90M9 -8V-32H16V-5',ink)+box(-9,5,6,12,gold)))
const chart=box(0,0,200,148,'@oak',ink,3,6)+box(8,8,184,132,'#102940',gold)+
 '<text x="100" y="36" text-anchor="middle" font-size="13" letter-spacing="3" fill="#ffdb91">ATLAS IV</text>'+
 disk(100,83,50,'none','#36536b',1)+path('M16 83H184M100 40V130','none','#577381',1)+
 [3,1,4,2].map((n,i)=>group(37+42*i,81,disk(0,0,19,'#142239',gold,1)+repeat(n,j=>group(...[[[-8,-6],[8,-6],[0,8]],[[0,0]],[[-7,-7],[7,-7],[7,7],[-7,7]],[[-7,6],[7,-6]]][i][j],star,0,.58))+
 `<text y="39" text-anchor="middle" font-size="10" fill="#ecd399">${['I','II','III','IV'][i]}</text>`)).join('')
const clockFace=group(643,181,disk(0,0,74,'@oak',ink,6)+disk(0,0,65,'@metal',gold)+disk(0,0,57,'#f2ce91',edge,4)+
 ring(60,52,box(-.6,-2,1.2,5,edge))+ring(12,45,box(-2,-5,4,11,ink))+disk(0,0,32,'none',edge,1)+path('M-45 -10L0 0L-4 -32','none',ink,5)+disk(0,0,6,gold,ink))
const shelves=box(0,91,209,490,'@oak',ink,6)+box(19,108,169,449,ink)+
 repeat(6,j=>group(20,176+j*73,repeat(12,i=>{
 const h=39+(i*17+j*11)%26
 return group(i*14,0,box(0,-h,13,h,['#934437','#225666','#bc7b43','#493653','#357278'][(i*3+j)%5],ink,2,1)+box(1,-h+5,11,2,gold)+box(2,-8,9,2,edge)+box(3,-h+12,2,h-25,'#fff3'),i===10?-8:0)
 })+box(-17,0,208,9,'@metal',ink)))+box(-5,82,224,20,'@metal',ink,4)
const telescope=group(336,385,[-27,4,28].map(a=>group(0,0,box(-7,0,14,222,'@oak',ink,4,3)+box(-9,155,18,14,'@metal',ink),a)).join('')+
 disk(0,0,26,'@metal',ink,4)+disk(0,0,13,ink,gold)+
 group(4,-30,box(-126,-9,240,18,'@metal',ink,4)+box(-83,-17,162,34,'@steel',ink,3)+box(-21,-25,137,50,'@metal',ink,5,4)+
 repeat(4,i=>box(i*40-12,-27,10,54,'@metal',ink,2))+box(109,-33,23,66,'@metal',ink,5,4)+box(128,-29,9,58,blue,ink,5)+box(-135,-15,17,30,'@metal',ink),-25))
const lamp=group(527,430,box(-5,-90,10,90,'@metal',ink)+box(-28,-7,56,10,'@metal',ink,6)+disk(0,-64,48,'@warm')+disk(0,-65,12,'#fffbd0')+
 path('M-47 -68Q-44 -110 0 -108Q44 -110 47 -68Z','#167364',gold,4)+path('M-31 -80Q-27 -96 0 -100','none','#76e7bc',4)+disk(0,-114,6,gold))
function desk(open){
 return group(461,435,[10,274].map(x=>box(x,32,26,141,'@oak',ink,5,4)+box(x-4,129,34,10,'@metal',ink)).join('')+
 box(2,4,306,87,'@oak',ink,4,5)+box(-10,-4,330,19,'@metal',ink,5,4)+
 box(45,22,220,61,ink,edge)+(open?path('M51 34H259L272 75H38Z','#48252a',gold,3)+
 path('M51 34L64 42L57 75H38ZM259 34L246 42L253 75H272Z','@oak',edge)+
 group(79,50,box(0,0,103,34,'#cca370',edge),-4)+
 group(125,42,box(0,0,97,34,'#ffe1aa',edge)+repeat(3,i=>box(10,7+i*7,61-i*9,2,'#ad7551')),6):'')+
 group(155,open?46:0,group(-155,0,box(51,25,208,53,'@oak',gold,4)+box(62,32,186,39,'none',edge,2)+disk(155,51,14,'@metal',ink)+path('M151 59L155 46L159 59',ink)+disk(155,48,5,ink)),0,open?1.13:1)+
 group(130,-22,box(-24,0,118,24,'#f8dcaa',edge),-5)+group(238,-19,path('M0 0Q-4 -51 43 -73Q39 -31 0 0','#e1bd90',edge)+path('M-5 9L31 -58','none',ink)+box(-16,-5,28,20,ink,gold,5)))
}
const bolts=(w,h)=>[0,w].map(x=>[0,h].map(y=>disk(x,y,4,'@metal',ink,1)).join('')).join('')
function vault(open){
 return group(803,406,box(0,0,165,191,'@steel',ink,11,7)+box(14,14,137,164,ink,edge,7)+
 (open?box(18,18,129,154,'@cool')+
 path('M34 115H131L147 134H18Z','#516277',ink)+box(18,134,129,10,'@steel',edge)+
 box(43,58,80,72,'#642e44',gold,12)+box(48,63,70,61,'#913e51','#b76862',10)+
 group(83,94,ring(12,19,box(-4,-6,8,11,'#32172a'))+disk(0,0,19,'#32172a')+disk(0,0,9,'#913e51'),0,1.1):'')+
 `<g class="${open?'swung':''}" style="transform-origin:12px 0;transform:scaleX(${open?-.32:1})">`+
 box(12,11,141,168,'@steel',ink,7,5)+group(24,23,bolts(115,143))+disk(82,94,82,'@cool')+
 group(48,68,disk(0,0,26,'@metal',ink,3)+disk(0,0,22,ink)+ring(24,19,box(-1,-2,2,5,gold))+
 disk(0,0,13,'@steel',gold)+path('M0 -12V-4','none','white',3))+
 group(48,123,disk(0,8,14,'@metal',ink)+box(-5,-12,10,24,'@metal',ink,4)+box(-21,-17,42,12,'@metal',ink,5))+
 group(38,12,box(47,39,73,108,ink,gold,7)+box(56,49,55,15,blue)+repeat(12,i=>box(57+i%3*19,72+Math.floor(i/3)*17,14,12,'#1e4963',blue,2,1)),0,.86)+'</g>')
}
const plant=group(112,548,repeat(13,i=>group(0,0,path('M0 0Q-49 -90 8 -132Q39 -65 0 0',i%2?'#175051':'#28736a',ink)+path('M0 0L6 -111','none','#79ac85'),i*13-78,1-i%4*.12))+
 path('M-46 0H46L32 85H-32Z','@oak',ink,4)+box(-54,-6,108,20,'@metal',ink,4)+path('M-38 51H38','none',edge,6))
const lantern=group(909,116,
 repeat(7,i=>box(i%2?-2:-5,-118+i*10,i%2?4:10,15,'none',edge,5,3))+
 disk(0,0,107,'@warm')+disk(0,-43,9,'none',gold,4)+
 path('M-24 -25Q-20 -39 0 -39Q20 -39 24 -25Z','@metal',ink,3)+
 path('M-23 -23H23L19 31H-19Z','#ffac45',ink,4)+
 path('M-14 -23H14L11 31H-11Z','#ffdf79',edge,3)+disk(0,10,40,'@warm')+
 path('M0 25Q-16 22 -6 4Q-5 11 -3 10Q3 1 0 -11Q20 16 0 25','#ff8628')+
 path('M0 24Q-8 21 2 6Q10 21 0 24','#fffde3')+box(-10,23,20,8,'@metal',ink,3)+
 box(-28,-28,56,9,'@metal',ink,4)+box(-25,30,50,11,'@metal',ink,4)+box(-18,41,36,6,'@metal',ink,3))
const dawn=box(0,0,246,500,'@sunrise')+disk(111,288,108,'@warm')+disk(111,288,38,'#fff7bf')+
 repeat(10,i=>group(i*24,327-i*17%33,box(0,0,24,100,'#ae6877')+path('M0 0L12 -13L24 0Z','#965b72')))+
 repeat(7,i=>group(i*35,354-i*29%46,box(0,0,35,106,'#554568')+
 path('M0 0L17 -19L35 0Z','#393556')+box(24,-19,5,17,'#393556')+
 repeat(3,j=>box(5+j*10,9,4,9,'#ffca83'))))+
 box(0,393,246,107,'#413749')+
 repeat(6,i=>group(0,393+i*i*3,box(0,0,246,3+i*6,'#a47870','#513e53')+
 box(0,0,246,2,'#ffd499')+box(60+i*47%115,1,2,2+i*6,'#604759')))+
 path('M0 348L74 394L15 500H0ZM246 348L172 394L231 500H246Z','@steel','#ffce91',4)+
 path('M0 500H235L305 700H-482Z','#ffffae88')
function portal(s){
 const open=s.win
 return group(991,100,box(-17,-17,280,530,'@oak',ink,18,6)+box(-6,-6,258,511,open?'@sunrise':ink,gold,12)+
 (open?dawn:'')+
 `<g class="${open?'opened':''}" style="transform-origin:246px 0;transform:scaleX(${open?.13:1})">`+
 box(0,0,246,500,'@steel',ink,8)+repeat(7,i=>box(12+i*32,14,30,473,'@oak',ink,3))+
 [32,426].map(y=>box(0,y,246,41,'@steel',ink,3,4)+repeat(7,i=>disk(17+i*35,y+19,6,'@metal',ink))).join('')+
 disk(123,224,116,'@steel',ink,6)+disk(123,224,105,'none',edge,4)+group(123,224,ring(32,98,disk(0,0,3,gold)))+
 group(123,224,ring(16,82,path('M-7 2L0 -13L7 2Z',edge)))+
 s.dials.map((v,i)=>group(64+i*59,204,disk(0,0,29,'@metal',ink,3)+disk(0,0,23,ink)+group(0,0,symbols[v],0,.76))).join('')+
 group(90,265,disk(0,0,25,ink,gold)+(s.handle?crank:box(-9,-9,18,18,edge)))+
 group(156,265,disk(0,0,25,ink,gold)+(s.gear?gear:disk(0,0,15,'none',edge,6)))+
 `<g class="${open?'fall':''}">`+[-1,1].map(a=>group(123,369,repeat(16,i=>box(-142+17*i,-8,26,i%2?12:19,'none',ink,9,9)+box(-142+17*i,-8,26,i%2?12:19,'none','#80909d',9,4)),a*17)).join('')+
 '</g></g>'+box(46,76,154,42,'@steel',ink,20)+[s.drawer,s.safe,s.win].map((on,i)=>group(75+i*48,97,disk(0,0,14,ink,gold)+disk(0,0,9,on?'#60ffd0':'#ff814f')+disk(-3,-3,3,'white'))).join(''))
}
function scene(s){
 return svg('0 0 1280 800',defs+box(0,0,1280,800,'@wall')+
 repeat(13,j=>repeat(9,i=>box(i*168-j%2*84,j*39,166,38,'none','#10243644',6)))+
 repeat(23,i=>box(i*58,404,58,175,'@oak',ink)+box(i*58+7,418,44,145,'#1f2434',edge,3))+
 box(0,396,1280,13,'@metal',ink)+box(0,571,1280,230,'@floor')+
 repeat(25,i=>path(`M${i*55} 571L${i*106-610} 800`,'none','#160e21',3))+
 [596,636,695,779].map(y=>box(0,y,1280,4,ink)).join('')+
 path('M240 455V205A155 155 0 0 1 550 205V455Z',ink,'@oak',39)+
 '<g clip-path="url(#arch)">'+sky+'</g>'+
 path('M240 455V205A155 155 0 0 1 550 205V455M395 51V455M240 209H550M240 340H550','none','#10182c',10)+
 path('M233 449V205A162 162 0 0 1 557 205V449','none',gold,3)+box(212,446,363,18,'@metal',ink)+
 path('M245 214H543L910 650L315 600Z','#87eaff17')+
 shelves+clockFace+group(744,212,chart)+lantern+
 path('M389 566H813L1002 713H158Z','#70263a',ink,7)+path('M398 577H805L966 702H199Z','none','#cd8557',6)+
 repeat(12,i=>group(318+48*i,648,path('M-20 0L0 -15L20 0L0 15Z','#223049',gold)+disk(0,0,4,gold)))+
 (s.key?path('M199 714L335 628L379 691Z','#e2ad74',ink,3):path('M158 713Q248 708 290 670Q274 706 311 715Z','@metal',ink,3))+
 portal(s)+vault(s.safe)+telescope+desk(s.drawer)+lamp+plant+
 `<g class="pulse" opacity="${s.bright?.95:.58}">`+disk(527,371,s.bright?430:217,'@warm')+'</g>'+
 box(0,0,1280,800,'@shade')+repeat(45,i=>`<g class="dust" style="animation-delay:-${i%9}s">`+disk(i*263%1247,90+i*117%530,1.6,'#ffe59e99')+'</g>'))
}
const spots=[
 ['Rug',193,634,734,77],['Plant',12,434,198,200],['Desk drawer',508,458,213,80],['Star chart',743,211,202,151],
 ['Clock',568,105,150,150],['Bookshelf',4,101,203,323],['Telescope',205,287,253,133],['Lamp',476,314,97,122],
 ['Safe',803,406,165,191],['Door',987,93,255,516],['Window',244,72,298,211]]
const names=['Brass Key','Crank Handle','Moon Gear','Note','Star Chart']
const signs=['Moon','Star','Comet','Sun']
const note='First the moon wakes, then the star, last the comet flees. The chart on the wall keeps the safe’s number — count what is circled.'
const hints=[
 ['Look for something out of place on the floor.','Lift the curled corner of the rug.','Take the key under the rug to the desk drawer.'],
 ['Look above the safe.','Count stars inside each circle from left to right.','Enter 3142 on the safe keypad.'],
 ['The drawer note tells you the order.','Fit both parts and start with the moon.','Set Moon, Star, Comet and turn the crank.']]
let s,modal,started,seconds,muted=false,audio,previous,selected,code
const shot=new URLSearchParams(location.search).get('shot')
function sound(kind='click'){
 if(muted||!audio)return
 const tones={click:[650],pickup:[523,784,1047],unlock:[148,80],beep:[900],error:[77,70],win:[98,131,392,523,659,784,1047]}
 tones[kind].forEach((hz,i)=>{
  const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.14
  o.type=hz<160?'sawtooth':'sine'
  o.frequency.value=hz
  if(kind==='win'&&i===0)o.frequency.exponentialRampToValueAtTime(230,t+.5)
  g.gain.setValueAtTime(.055,t)
  g.gain.exponentialRampToValueAtTime(.0001,t+({click:.07,beep:.15,win:.85}[kind]||.35))
  o.connect(g).connect(audio.destination)
  o.start(t);o.stop(t+1)
 })
}
function gesture(){audio??=new AudioContext();if(audio.state==='suspended')audio.resume()}
document.addEventListener('click',()=>{gesture();sound()},true)
const say=t=>$('message').textContent=t
function tick(){
 if(started&&!s.win)seconds=Math.floor((Date.now()-started)/1000)
 document.querySelector('time').textContent=[Math.floor(seconds/60),seconds%60].map(x=>String(x).padStart(2,'0')).join(':')
}
setInterval(tick,500)
function inventory(){
 $('items').innerHTML=names.map((name,i)=>{
 const owned=[s.key,s.drawer,s.safe,s.drawer,s.chart][i],used=[s.drawer,s.handle,s.gear][i]
 return owned?`<button data-item="${i}" class="${used?'used ':''}${selected===i?'selected':''}">${svg('-30 -30 60 60',icons[i])}${name}</button>`:'<span>◇</span>'
 }).join('')
}
function render(){
 const focus=document.activeElement.dataset.spot
 $('room').innerHTML=scene(s)+spots.map(([name,x,y,w,h],i)=>`<button class="spot" aria-label="${name}" data-spot="${i}" style="left:${x/12.8}%;top:${y/8}%;width:${w/12.8}%;height:${h/8}%"></button>`).join('')
 $('locks').innerHTML=[s.drawer,s.safe,s.win].map((v,i)=>`<b class="${v?'done':''}">${v?'✓':'◇'} Lock ${'I'.repeat(i+1)}</b>`).join('')
 inventory()
 if(focus)document.querySelector(`[data-spot="${focus}"]`).focus()
}
function reset(mode){
 const win=mode==='win',door=win||mode==='door',drawer=door||mode==='keypad'
 s={win,key:drawer,drawer,safe:door,handle:door,gear:door,chart:door,dials:door?[0,1,win?2:3]:[3,3,3],hints:+win,levels:[0,0,0]}
 seconds=win?277:door?208:drawer?92:0
 started=selected=previous=null
 code=drawer?'31':''
 document.body.classList.toggle('still',!!mode)
 tick();render();closePanel()
 say(win?'The last lock yields. Dawn breaks over the city.':
 door?'The Moon Gear hums in your hand. One lock remains.':
 drawer?'The drawer yielded a crank and a note. The safe wants four numbers.':
 'Midnight strikes. Three locks stand between you and the dawn.')
 if(mode!=='room')panel(mode||'intro')
}
function closePanel(){
 modal=''
 $('layer').innerHTML=''
 $('room').inert=$('items').inert=$('tools').inert=false
 if(previous)document.querySelector(previous)?.focus()
 previous=null
}
function panel(type){
 const locked=['intro','win'].includes(type)
 if(!modal){
 const {spot,item}=document.activeElement.dataset
 previous=spot?'[data-spot="'+spot+'"]':item?'[data-item="'+item+'"]':null
 }
 modal=type
 $('room').inert=$('items').inert=true
 $('tools').inert=locked
 let title,body,tag='Observatory archives'
 switch(type){
 case 'intro':
 tag='The last lock'
 title='Midnight Observatory'
 body='<p>The clockmaker has locked you inside his tower at midnight. Free the three locks before the comet slips beneath the horizon.</p><button class="action" id="start">Start</button><small>Click to inspect · Tab + Enter to interact · H for hints</small>'
 break
 case 'win':
 title='You escaped'
 tag='The last lock · III / III'
 body=`<p>The chains fall. As the comet fades, the first light of morning finds you on the tower steps.</p><h3>${document.querySelector('time').textContent} &nbsp; · &nbsp; ${s.hints} hint${s.hints===1?'':'s'}</h3><button class="action" id="again">Play Again</button>`
 break
 case 'note':title='The clockmaker’s note';body='<p>'+note+'</p>';break
 case 'chart':title='Star chart';body=svg('0 0 200 148',chart);break
 case 'book':title='A sailor’s verse';body='<p>Moon awake, the tide is high.<br>Star alight, a watchful eye.<br>Comet fly, the night is done.<br>Leave no trace beneath the sun.</p>';break
 case 'scope':title='The wanderer';body=svg('240 60 310 240',sky)+'<p>Once every eighty winters, the wanderer returns to wind the heavens.</p>';break
 case 'keypad':
 tag='Lock II · Iron safe';title='Enter code'
 body='<div id="display"></div><div class="pad">'+[1,2,3,4,5,6,7,8,9,'Clear',0,'Enter'].map(n=>`<button data-key="${n}">${n}</button>`).join('')+'</div>';break
 case 'door':
 tag='Lock III · Tower gate';title='Celestial lock'
 body='<div class="row">'+repeat(3,i=>`<button data-dial="${i}"></button>`)+'</div><div class="row"><button id="handle"></button><button id="gear"></button></div><button class="action" id="turn">Turn the crank</button>'
 }
 $('layer').className=type
 $('layer').innerHTML=`<article role="dialog" aria-label="${title}"><small>✦ &nbsp; ${tag} &nbsp; ✦</small><h1>${title}</h1>${body}${locked?'':'<button aria-label="Close" id="close">×</button>'}</article>`
 update()
 $('layer').querySelector('button').focus()
}
function update(){
 if(modal==='keypad')$('display').textContent=repeat(4,i=>i<code.length?'●':'○')
 if(modal==='door'){
 document.querySelectorAll('[data-dial]').forEach((b,i)=>{
 const v=s.dials[i]
 b.innerHTML=svg('-42 -42 84 84',disk(0,0,38,'@metal',ink)+disk(0,0,31,ink,gold)+symbols[v])+signs[v]
 })
 for(const k of ['handle','gear']){
 $(k).innerHTML=svg('-30 -30 60 60',s[k]?(k==='gear'?gear:crank):disk(0,0,21,ink,edge,4))+(k==='gear'?'Gear':'Crank')+(s[k]?' fitted':' socket')
 }
 }
}
function inspect(i){
 switch(i){
 case 0:
 if(s.key)return say('Only a dusty outline remains beneath the rug.')
 s.key=true;sound('pickup');render();return say('A Brass Key was tucked under the curled corner.')
 case 1:return say('A night-blooming fern. Its leaves lean toward the moon.')
 case 2:
 if(!s.key)return say('The drawer is locked. A little brass keyhole gleams.')
 if(!s.drawer){
 s.drawer=true;sound('unlock');render();say('Lock I released. You found a Crank Handle and a Note.')
 }
 return panel('note')
 case 3:s.chart=true;inventory();say('You sketch the four circles in your notebook.');return panel('chart')
 case 4:return say('The hands stopped at 11:47. Thirteen minutes before midnight.')
 case 5:return panel('book')
 case 6:return panel('scope')
 case 7:s.bright=!s.bright;render();return say(s.bright?'The wick flares golden.':'The lamp settles to a low flame.')
 case 8:
 if(s.safe)return say('The safe is empty. You took the Moon Gear.')
 code='';say('Four digits. The little lights are waiting.');return panel('keypad')
 case 9:say('Click the dials to rotate them. Fit both parts into their sockets.');return panel('door')
 case 10:return say('The comet is drifting west. The timer tracks your elapsed time.')
 }
}
function error(t){
 sound('error');say(t)
 document.querySelector('article').animate([0,-9,9,-6,6,0].map(x=>({marginLeft:x+'px'})),260)
}
function keypad(k){
 sound('beep')
 if(k==='Clear')code=''
 else if(k==='Backspace')code=code.slice(0,-1)
 else if(k==='Enter'){
 if(code==='3142'){
 s.safe=true;sound('unlock');render();closePanel();return say('Lock II released. You take the Moon Gear from the safe.')
 }
 code='';error('Access denied. Count the stars within each circle.')
 }else if(code.length<4)code+=k
 update()
}
function hint(){
 if(['intro','win'].includes(modal))return
 const i=!s.drawer?0:!s.safe?1:2
 s.hints++
 say(hints[i][Math.min(2,s.levels[i]++)])
}
function mute(){
 muted=!muted;$('mute').textContent=muted?'Sound · M':'Mute · M'
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const {spot,item,key,dial}=b.dataset
 if(spot)return inspect(+spot)
 if(item){
 selected=+item;inventory();document.querySelector('[data-item="'+item+'"]').focus()
 say(['A tiny brass key for a drawer.','A handle for the door crank.','A toothed wheel for the door.','The clockmaker’s instructions.','A sketch of the circled stars.'][selected])
 if(selected>=3)panel(selected===3?'note':'chart')
 return
 }
 if(key)return keypad(key)
 if(dial){s.dials[dial]=(s.dials[dial]+1)%4;render();return update()}
 switch(b.id){
 case 'start':started=Date.now();return closePanel()
 case 'again':case 'reset':return reset('')
 case 'mute':return mute()
 case 'hint':return hint()
 case 'close':return closePanel()
 case 'handle':case 'gear':
 if(!(b.id==='handle'?s.drawer:s.safe))return error(b.id==='handle'?'Find the crank in the desk.':'Find the gear in the safe.')
 s[b.id]=true;sound('unlock');render();update();return say('The part clicks into place.')
 case 'turn':
 if(!s.handle||!s.gear)return error('Fit the crank and gear first.')
 if(s.dials.join('')!=='012'){sound('unlock');return error('The chains hold. Recall the order in the note.')}
 tick();s.win=true;sound('win');render();closePanel();say('The last lock yields. Dawn breaks over the city.')
 return panel('win')
 }
})
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 gesture()
 const k=e.key
 if(k==='Escape'&&!['intro','win'].includes(modal))closePanel()
 if(k.toLowerCase()==='h')hint()
 if(k.toLowerCase()==='m')mute()
 if(modal==='keypad'&&(/^\d$/.test(k)||k==='Backspace'||(k==='Enter'&&e.target===document.body))){
 e.preventDefault();keypad(k)
 if(/^\d$/.test(k))document.querySelector('[data-key=Enter]')?.focus()
 }
})
reset(['room','keypad','door','win'].includes(shot)?shot:'')
