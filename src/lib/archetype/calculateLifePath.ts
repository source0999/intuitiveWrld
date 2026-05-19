export function calculateLifePath(date: string) {
  const digits = date.replace(/\D/g, '').split('').map(Number)
  if (digits.length === 0) return null

  let total = digits.reduce((sum, digit) => sum + digit, 0)
  while (total > 9 && total !== 11 && total !== 22 && total !== 33) {
    total = String(total)
      .split('')
      .map(Number)
      .reduce((sum, digit) => sum + digit, 0)
  }

  return total
}

export function getLifePathBreakdown(date: string) {
  const digits = date.replace(/\D/g, '').split('').map(Number)
  if (digits.length === 0) return null

  const firstTotal = digits.reduce((sum, digit) => sum + digit, 0)
  const lifePath = calculateLifePath(date)

  if (!lifePath) return null
  if (firstTotal === lifePath) return `${digits.join(' + ')} = ${lifePath}`

  return `${digits.join(' + ')} = ${firstTotal} -> ${lifePath}`
}
