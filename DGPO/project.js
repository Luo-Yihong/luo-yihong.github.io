const $ = selector => document.querySelector(selector)

// Figure 2 contains five side-by-side 512 px images for each model.
const prompts = [
    'A photo of a sandwich left of a bear',
    'A photo of five cats',
    'A photo of four cakes',
    'A photo of a blue burger on the head of a red dog',
    'A photo of a girl with red dress right of a green cat'
]
const models = [['sd','SD3.5-M'],['flow','Flow-GRPO'],['dgpo','DGPO (ours)']]
const shortLabels = [
  'A sandwich left of a bear','Five cats','Four cakes','A blue burger on a red dog’s head','A girl in red to the right of a green cat'
]
const dialog = $('dialog')
let current = 0
function frame(index,model,zoom) {
  const element = document.createElement(zoom?'button':'div')
  element.className = 'frame'
  const image = new Image()
  image.src='assets/composition-'+model+'.jpg'
  image.style.objectPosition = (index * 25) + '% 50%'
  image.alt=prompts[index]
  if (zoom) {
    image.loading='lazy'
    element.setAttribute('aria-label','Enlarge comparison for '+shortLabels[index])
    element.setAttribute('aria-haspopup','dialog')
    element.onclick=()=>{
      show(index)
      dialog.showModal()
    }
  }
  element.append(image)
  return element
}
function textCell(tag,cls,text) {
  const el=document.createElement(tag)
  el.className=cls
  el.textContent=text
  return el
}
function renderComparisons() {
  const grid=$('#matrix')
  grid.replaceChildren()
  const modelHeader = document.createElement('div')
  modelHeader.className='row-labels'
  for(const [model,name] of models) modelHeader.append(textCell('span',model,name))
  grid.append(modelHeader)
  for(let i=0; i<prompts.length; i++) {
    const col=document.createElement('div')
    col.className='sample'
    col.append(textCell('p','label',shortLabels[i]))
    for(const [model] of models) col.append(frame(i,model,true))
    grid.append(col)
  }
}
renderComparisons()
function show(index) {
  current=(index+prompts.length)%prompts.length
  $('#prompt').textContent='“'+prompts[current]+'”'
  $('#counter').textContent=(current+1)+' / '+prompts.length
  $('#compare').replaceChildren(...models.map(([model,title])=>{
    const figure=document.createElement('figure')
    figure.append(frame(current,model,false),textCell('figcaption',model,title))
    return figure
  }))
}
$('dialog .prev').onclick=()=>show(current-1)
$('dialog .next').onclick=()=>show(current+1)
$('.close').onclick=()=>dialog.close()
dialog.onclick=event=>{
  const r=dialog.getBoundingClientRect()
  if(event.target===dialog && (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom)) dialog.close()
}
dialog.onkeydown=e=>{
  if(e.key==='ArrowLeft') show(current-1)
  if(e.key==='ArrowRight') show(current+1)
}
let point
$('#compare').addEventListener('touchstart',e=>{point=e.touches.length===1 && e.touches[0]},{passive:true})
$('#compare').addEventListener('touchend',e=>{
  if(!point) return
  const dx=point.clientX-e.changedTouches[0].clientX
  const dy=point.clientY-e.changedTouches[0].clientY
  if(Math.abs(dx)>45 && Math.abs(dy)<Math.abs(dx)*.75) show(current+Math.sign(dx))
  point=null
},{passive:true})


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
