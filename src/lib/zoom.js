// v-zoom: a photo that opens large in the photo viewer (PhotoViewer.vue).
// Photos inside the same [data-gallery] element are browsed together with the arrows.
// The photo becomes a button: focusable, Enter or Space opens it, and its alt text names it.
import { reactive } from 'vue'

export const viewer = reactive({ items: [], index: 0, open: false })

function openFrom(el) {
  const gallery = el.closest('[data-gallery]')
  const imgs = gallery ? [...gallery.querySelectorAll('img.zoomable')] : [el]
  // `src` is the full-size original; the srcset variants are sized for the page, not for the viewer.
  viewer.items = imgs.map((i) => ({ src: i.src, alt: i.alt, w: i.naturalWidth || i.width, h: i.naturalHeight || i.height }))
  viewer.index = Math.max(0, imgs.indexOf(el))
  viewer.open = true
}

export const zoom = {
  mounted(el) {
    el.classList.add('zoomable')
    el.setAttribute('tabindex', '0')
    el.setAttribute('role', 'button')
    el.setAttribute('aria-label', el.alt ? `Povečaj fotografijo: ${el.alt}` : 'Povečaj fotografijo')
    el._zoomClick = () => openFrom(el)
    el._zoomKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        openFrom(el)
      }
    }
    el.addEventListener('click', el._zoomClick)
    el.addEventListener('keydown', el._zoomKey)
  },
  beforeUnmount(el) {
    el.removeEventListener('click', el._zoomClick)
    el.removeEventListener('keydown', el._zoomKey)
  },
}
