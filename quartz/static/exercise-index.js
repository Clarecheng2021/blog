function updateIndex() {
  const nav = document.querySelector(".ex-side")
  if (!nav) return
  const questions = [...nav.querySelectorAll(".ex-question")]
  const current = questions.filter(link => link.pathname === location.pathname)
  const selected = current.find(link => link.hash === location.hash)
  for (const link of questions) link.removeAttribute("aria-current")
  if (selected) selected.setAttribute("aria-current", "location")
  const chapter = (selected || current[0])?.closest("details")
  if (chapter) chapter.open = true
  if (selected && nav.clientHeight < nav.scrollHeight) {
    const delta = selected.getBoundingClientRect().top - nav.getBoundingClientRect().top
    if (delta < 0 || delta > nav.clientHeight - 44) nav.scrollTop += delta - nav.clientHeight / 2
  }
}

function closeIndex() {
  const toggle = document.getElementById("ex-toggle")
  if (toggle) toggle.checked = false
}

document.addEventListener("click", event => {
  if (!event.target.closest(".ex-side") || event.target.closest(".ex-side a")) closeIndex()
}, true)
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeIndex()
})
window.addEventListener("hashchange", updateIndex)
document.addEventListener("nav", updateIndex)
updateIndex()
