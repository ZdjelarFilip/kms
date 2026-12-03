// Builds an .ics calendar file for one event and lets the browser download it.
// Times are local Maribor time (TZID=Europe/Ljubljana). DTEND only when the organiser published an end time.

const pad = (n) => String(n).padStart(2, '0')

function stamp(date = new Date()) {
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}00Z`
}

function escape(text) {
  return String(text).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
}

/** @param {{id:string,title:string,date:string,time?:string,end?:string,place:string,text?:string,price?:string}} event */
export function toIcs(event) {
  const day = event.date.replace(/-/g, '')
  const m = /^(\d{1,2})[.:](\d{2})$/.exec(event.time || '')
  const start = m ? `DTSTART;TZID=Europe/Ljubljana:${day}T${pad(m[1])}${m[2]}00` : `DTSTART;VALUE=DATE:${day}`
  const e = m && /^(\d{1,2})[.:](\d{2})$/.exec(event.end || '')
  const end = e ? `DTEND;TZID=Europe/Ljubljana:${day}T${pad(e[1])}${e[2]}00` : null
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KMS//Prototip spletne strani//SL',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.id}-${day}@kms-prenova.pages.dev`,
    `DTSTAMP:${stamp()}`,
    start,
    ...(end ? [end] : []),
    `SUMMARY:${escape(event.title)}`,
    `LOCATION:${escape(event.place + ', Maribor')}`,
    `DESCRIPTION:${escape([event.text, event.price, 'Klub mariborskih študentov'].filter(Boolean).join(' '))}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return lines.join('\r\n') + '\r\n'
}

export function downloadIcs(event) {
  const blob = new Blob([toIcs(event)], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `kms-${event.id}.ics`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
