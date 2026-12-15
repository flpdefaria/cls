import { onMounted, onBeforeUnmount } from 'vue'

const CARDS = '.lp-hero__person, .lp-areas__grid .cls-card, .lp-profile'
const REVEAL = '.lp-pillar, .lp-areas__grid .cls-card, .lp-about__photo, .lp-profile, .lp-step, .lp-form'

// Entrada ao rolar e luz que acompanha o cursor nos cards (estilos em effects.css).
// O conteúdo só é ocultado aqui, no navegador: sem JavaScript, a página aparece inteira.
export function useCardEffects() {
  let observer
  const controller = new AbortController()

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const { signal } = controller

    observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        observer.unobserve(target)
        target.style.setProperty('--reveal-delay', `${i * 80}ms`)
        target.classList.replace('is-waiting', 'is-revealing')
        target.addEventListener('animationend', (e) => {
          if (e.target === target) target.classList.remove('is-revealing')
        }, { signal })
      })
    }, { threshold: 0.1 })

    for (const el of document.querySelectorAll(REVEAL)) {
      // O que já está visível (ou acima) não pisca
      if (el.getBoundingClientRect().top < window.innerHeight) continue
      el.classList.add('is-waiting')
      observer.observe(el)
    }

    if (!window.matchMedia('(hover: hover)').matches) return
    for (const card of document.querySelectorAll(CARDS)) {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - r.left}px`)
        card.style.setProperty('--my', `${e.clientY - r.top}px`)
      }, { signal, passive: true })
    }
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    controller.abort()
  })
}
