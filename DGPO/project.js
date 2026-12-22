const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]

// Each original JPEG in Figures 2, 6 and 7 contains five adjacent 512 px samples.
const groups = [
  ['composition', 'Compositional generation', [
    'A photo of a sandwich left of a bear',
    'A photo of five cats',
    'A photo of four cakes',
    'A photo of a blue burger on the head of a red dog',
    'A photo of a girl with red dress right of a green cat'
  ]],
  ['text', 'Visual text rendering', [
    'A photo of a coffee shop with sign “OCR Test”',
    'A photo of a book with title “Diffusion RL”',
    'A photo of a cat holds a sign “DGPO SOTA”',
    'A photo of a worn road sign “Danger”',
    'A vibrant urban alley with a graffiti wall prominently spray-painted “Street Art Rules”'
  ]],
  ['preference', 'Human preference alignment', [
    'A cute baby playing with toys in the snow',
    'A photo of an Asia girl with sunglass',
    'A small cactus with a happy face in the Sahara desert',
    'A photo of a woman on top of a horse',
    'A photo of a monkey making latte'
  ]]
]
const sequences = groups.flatMap(([file,task,prompts]) =>
  prompts.map((prompt,i) => ({file,task,prompt,i})))
const samples = [3,11,7,12,14, 0,1,8,2,4, 10,6,13,5,9].map(i=>sequences[i])
const models = [['sd','SD3.5-M'],['flow','Flow-GRPO'],['dgpo','DGPO (Ours)']]
const mobile = matchMedia('(max-width:760px)')
const dialog = $('dialog')
let size = mobile.matches ? 3 : 5
let page = 0
let current = 0

function frame(sample, model, button = false) {
  const item = document.createElement(button ? 'button' : 'div')
  item.className = 'frame'
  const image = new Image()
  image.src = 'assets/' + sample.file + '-' + model + '.jpg'
  image.style.objectPosition = (sample.i * 25) + '% 50%'
  image.alt = sample.prompt
  item.append(image)
  if(button) {
    item.setAttribute('aria-label','Compare models for “' + sample.prompt + '”')
    item.setAttribute('aria-haspopup','dialog')
    item.onclick = () => {
      showPair(samples.indexOf(sample))
      dialog.showModal()
    }
  }
  return item
}
function changePage(n) {
  const count = samples.length / size
  page = (n + count) % count
  const items = samples.slice(page*size, (page+1)*size)
  $('#samples').replaceChildren(...items.map(s=>frame(s,'dgpo',true)))
  all('#pages button').forEach((b,i)=>b.setAttribute('aria-pressed',i===page))
}
function setupPages() {
  const start = page * size
  size = mobile.matches ? 3 : 5
  $('#pages').replaceChildren()
  for(let i=0; i<samples.length/size; i++) {
    const b = document.createElement('button')
    b.setAttribute('aria-label','Show sample group ' + (i+1))
    b.onclick = () => changePage(i)
    $('#pages').append(b)
  }
  changePage(Math.floor(start / size))
}
function showPair(n) {
  current = (n+samples.length) % samples.length
  const sample = samples[current]
  $('#taskName').textContent = sample.task
  $('#prompt').textContent = '“' + sample.prompt + '”'
  $('#counter').textContent = (current+1) + ' / ' + samples.length
  $('#compare').replaceChildren(...models.map(([model,title])=>{
    const column = document.createElement('figure')
    const label = document.createElement('figcaption')
    label.textContent = title
    column.append(frame(sample,model),label)
    return column
  }))
}
setupPages()
mobile.addEventListener('change', setupPages)
$('.rail .prev').onclick = ()=>changePage(page-1)
$('.rail .next').onclick = ()=>changePage(page+1)
$('dialog .prev').onclick = ()=>showPair(current-1)
$('dialog .next').onclick = ()=>showPair(current+1)
$('.close').onclick = ()=>dialog.close()
dialog.onclick = event => {
  const r = dialog.getBoundingClientRect()
  if(event.target===dialog && (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom)) dialog.close()
}
dialog.onkeydown = e => {
  if(e.key==='ArrowLeft') showPair(current-1)
  if(e.key==='ArrowRight') showPair(current+1)
}
function swipe(target,move) {
  let point
  target.addEventListener('touchstart',e=>{point=e.touches.length===1 && e.touches[0]},{passive:true})
  target.addEventListener('touchend',e=>{
    if(!point) return
    const dx = point.clientX-e.changedTouches[0].clientX
    const dy = point.clientY-e.changedTouches[0].clientY
    if(Math.abs(dx)>45 && Math.abs(dy)<Math.abs(dx)*0.75) move(Math.sign(dx))
    point=null
  },{passive:true})
}
swipe($('#samples'),d=>changePage(page+d))
swipe($('#compare'),d=>showPair(current+d))

// Table 2. Models in each row are SD3.5-M, Flow-GRPO and DGPO.
const tasks = [
  ['GenEval','Nearly 30× faster training on GenEval',
    [[.63,.95,.97],[5.39,5.25,5.31],[4.07,4.01,4.03],[.87,1.03,1.08],[22.34,22.37,22.41],[3.33,3.51,3.60]]],
  ['OCR accuracy','About 19× faster training for text rendering',
    [[.59,.92,.96],[5.39,5.32,5.37],[4.07,4.06,4.09],[.87,.95,1.02],[22.34,22.44,22.52],[3.33,3.42,3.48]]],
  ['PickScore','About 17× faster training for preference alignment',
    [[21.72,23.31,23.89],[5.39,5.92,6.08],[4.07,4.22,4.40],[.87,1.28,1.32],[22.34,23.53,23.91],[3.33,3.66,3.74]]]
]
function showTask(index) {
  const [target,finding,values] = tasks[index]
  const labels = [target,'Aesthetic','DeQA','ImageReward','PickScore (OOD)','UnifiedReward']
  all('#tasks button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
  $('#finding').textContent = finding + ' vs. Flow-GRPO'
  $('tbody').innerHTML = values.map((row,i)=>'<tr><th scope="row">'+labels[i]+'</th>'+
    row.map(x=>'<td>'+x.toFixed(2)+'</td>').join('')+'</tr>').join('')
}
all('#tasks button').forEach((b,i)=>b.onclick=()=>showTask(i))
showTask(0)

let resetCopy
$('#copyBib').onclick = async () => {
  const label = $('#copyBib span')
  try {
    await navigator.clipboard.writeText($('code').textContent)
    label.textContent = 'Copied!'
  } catch {
    const range = document.createRange()
    range.selectNodeContents($('code'))
    const selection = getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    label.textContent = document.execCommand('copy') ? 'Copied!' : 'Selected for copying'
  }
  clearTimeout(resetCopy)
  resetCopy = setTimeout(()=>label.textContent='Copy BibTeX',2000)
}
const links = all('.navlinks a')
function track() {
  const last = window.scrollY+innerHeight>=document.documentElement.scrollHeight-3
  const active = last ? links.at(-1) : links.filter(link=>$(link.hash).getBoundingClientRect().top<120).at(-1)
  for(const link of links) {
    if(link===active) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  }
}
addEventListener('scroll',track,{passive:true})
track()

// Method illustrations.
for(let i=0; i<10; i++) {
  const y = 6+i*7
  $('#paths').innerHTML += '<path d="M6 '+y+' C55 '+(95-y)+' 91 '+(y-26)+' 150 '+(28+i*2)+'" opacity="'+(.4+i*.06)+'"/>'
  $('#curves').innerHTML += '<path d="M6 '+(60+i)+' C85 '+(60+i)+' 74 '+(6+i)+' 154 '+(6+i)+'" opacity=".6" transform="translate('+(i-5)*1.7+' 0)"/>'
}

// Draw a still field of noise and converging trajectories on both margins.
function drawFlow() {
  const canvas = $('#flow')
  const w = canvas.clientWidth, h = canvas.clientHeight
  const dpr = Math.min(2,window.devicePixelRatio||1)
  canvas.width = w*dpr
  canvas.height = h*dpr
  const ctx = canvas.getContext('2d')
  ctx.scale(dpr,dpr)
  let seed = 138
  const random = () => (seed = seed * 16807 % 2147483647)/2147483647
  for(const right of [false,true]) {
    ctx.save()
    if(right) {ctx.translate(w,0); ctx.scale(-1,1)}
    const end = w*(w<760 ? .16 : .31)
    const grad = ctx.createLinearGradient(0,0,end,0)
    grad.addColorStop(0,'#ec581f')
    grad.addColorStop(.48,'#f28846')
    grad.addColorStop(1,'#ffb25b00')
    ctx.strokeStyle=grad
    ctx.fillStyle=grad
    ctx.lineWidth=.86
    ctx.globalAlpha=w<760 ? .13 : .46
    for(let i=0; i<61; i++) {
      const f=i/60
      ctx.beginPath()
      ctx.moveTo(-5,h*(right?.24+.48*f:.27+.47*f))
      if(!right) ctx.bezierCurveTo(end*.26,h*(1.08-.18*f),end*.52,h*(.52+.46*f),end,h*(.93-.27*f))
      else ctx.bezierCurveTo(end*.32,h*(.2+.82*f),end*.51,h*(1.17-.51*f),end,h*(.52+.23*f))
      ctx.stroke()
    }
    for(let i=0;i<1950;i++) {
      const x=random(),y=(random()+random()+random())/3
      ctx.globalAlpha = random()*(w<760 ? .22 : .72)*(x>.4 && y<.48 ? .18 : 1)
      ctx.beginPath()
      ctx.arc(x*end,h*(.05+y*1.05+.13*x),.3+random()**3*1.25,0,Math.PI*2)
      ctx.fill()
    }
    ctx.restore()
  }
}
new ResizeObserver(drawFlow).observe($('.intro'))
