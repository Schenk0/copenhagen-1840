import painting from '../../../research/views/1749-Ulfeldts.jpg'

// Keep both works whole. The painter and the photographer stood in
// different places, so a wipe between them would suggest a false alignment.
export function comparePictures(dialog:HTMLDialogElement){
  const desk=dialog.querySelector<HTMLElement>('#old-square')!
  const view=desk.querySelector('img')!
  const title=desk.querySelector('h2')!
  const compare=desk.querySelector('button')!
  const earlier=desk.querySelector<HTMLElement>('#painter')!
  const later=desk.querySelector<HTMLElement>('#photographer')!
  const faber=document.querySelector<HTMLImageElement>('#faber img')!
  function show(plate:boolean){
    earlier.hidden=plate
    later.hidden=!plate
    title.textContent=plate?'Ulfeldts Plads, summer 1840':'Ulfeldts Plads, 1749'
    view.src=plate?faber.src:painting
    view.alt=plate?faber.alt:'Rach and Eegberg’s view across the open square, with a handful of sellers around the pillar.'
    compare.textContent=plate?'Return to 1749':'Compare with 1840'
  }
  compare.onclick=()=>show(!earlier.hidden)
  dialog.addEventListener('keydown',e=>{
    if(desk.hidden||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.code!=='KeyC')return
    e.preventDefault()
    compare.click()
  })
  return (open:boolean)=>{
    desk.hidden=!open
    if(open){
      dialog.dataset.edition='picture'
      dialog.setAttribute('aria-labelledby',title.id)
      show(false)
    }
  }
}
