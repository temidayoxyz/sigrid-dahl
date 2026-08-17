import { renderHeader, renderFooter, initReveal } from '../main.js'

renderHeader('home')
renderFooter()
initReveal()

// Active link highlighting for the identity nav
const navLinks = document.querySelectorAll('.identity-nav a')
const sections = ['work', 'series', 'about', 'contact']
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'))
        const active = document.querySelector(`.identity-nav a[href="#${entry.target.id}"]`)
        if (active) active.classList.add('active')
      }
    })
  }, { rootMargin: '-30% 0px -60% 0px' })
  sections.forEach(id => {
    const el = document.getElementById(id)
    if (el) obs.observe(el)
  })
}
