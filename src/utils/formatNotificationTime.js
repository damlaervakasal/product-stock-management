export function formatNotificationTime(iso) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) {
    return { time: '—', day: '—', date: '—' }
  }

  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const startOfTarget = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  const diffDays = Math.round(
    (startOfToday.getTime() - startOfTarget.getTime()) / 86400000,
  )

  const time = d.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  })

  let day
  if (diffDays === 0) day = 'Today'
  else if (diffDays === 1) day = 'Yesterday'
  else day = d.toLocaleDateString(undefined, { weekday: 'long' })

  const date = d.toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return { time, day, date }
}
