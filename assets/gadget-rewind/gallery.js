(() => {
  const dialog = document.getElementById('gr-view')
  if (!dialog || typeof dialog.showModal !== 'function') return
  const image = dialog.querySelector('img')
  const links = [...document.querySelectorAll('[data-shot]')]
  const count = dialog.querySelector('[aria-live]')
  let index = 0
  function show(number) {
    index = (number + links.length) % links.length
    const link = links[index]
    image.alt = link.querySelector('img').alt
    image.src = link.href
    count.textContent = (index + 1) + ' / ' + links.length
    if (!dialog.open) dialog.showModal()
  }
  links.forEach((link, i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    show(i)
  }))
  dialog.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(index + Number(button.dataset.step)))
  })
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close())
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') show(index + 1)
    if (event.key === 'ArrowLeft') show(index - 1)
  })
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close()
  })
})()
