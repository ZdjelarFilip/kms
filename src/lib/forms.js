// Sends form data to a hosted form backend (Formspree-compatible: POST JSON, 2xx = ok).
// Set VITE_FORM_ENDPOINT in .env.production, e.g. https://formspree.io/f/abcdwxyz
// Without an endpoint the forms run in demo mode: they validate and confirm, but send nothing.

export const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || ''
export const FORMS_LIVE = Boolean(FORM_ENDPOINT)

const SUBJECTS = {
  newsletter: 'KMŠ spletna stran – nova prijava na novice',
  ideja: 'KMŠ spletna stran – nova ideja',
}

/**
 * @param {'newsletter'|'ideja'} type
 * @param {Record<string, unknown>} data   form fields
 * @param {string} [honeypot]               value of the hidden spam-trap field
 */
export async function submitForm(type, data, honeypot = '') {
  // Bots fill every field, people never see this one. Pretend success, send nothing.
  if (honeypot) return { ok: true }

  if (!FORMS_LIVE) {
    await new Promise((r) => setTimeout(r, 400))
    return { ok: true, demo: true }
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ obrazec: type, _subject: SUBJECTS[type], ...data }),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return { ok: true }
  } finally {
    clearTimeout(timer)
  }
}
