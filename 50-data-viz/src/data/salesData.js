function randomBetween(min, max) {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100
}

function formatDate(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']

export function generateDailySales(days) {
  const data = []
  const start = new Date('2025-01-01')
  for (let i = 0; i < days; i++) {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    const base = 5000 + Math.sin(i / 7) * 1000 + Math.random() * 2000
    data.push({
      date: formatDate(d),
      revenue: randomBetween(base, base + 3000),
      orders: randomBetween(20, 80),
      customers: randomBetween(15, 60),
    })
  }
  return data
}

export function generateMonthlyRevenue(months) {
  const data = []
  for (let i = 0; i < months; i++) {
    const base = 80000 + i * 3000 + Math.random() * 20000
    const expenses = base * randomBetween(0.4, 0.7)
    data.push({
      month: monthNames[i % 12],
      revenue: randomBetween(base, base + 30000),
      expenses: randomBetween(expenses, expenses + 10000),
      profit: 0,
    })
    data[i].profit = data[i].revenue - data[i].expenses
  }
  return data
}

export function generateProductCategories() {
  return [
    { name: 'Electrónicos', value: 35000, growth: 12.5 },
    { name: 'Ropa', value: 22000, growth: 8.3 },
    { name: 'Hogar', value: 18000, growth: -2.1 },
    { name: 'Deportes', value: 15000, growth: 15.7 },
    { name: 'Libros', value: 12000, growth: 5.4 },
    { name: 'Juguetes', value: 9000, growth: 20.1 },
  ]
}

export function generateUserGrowth(months) {
  const data = []
  for (let i = 0; i < months; i++) {
    const total = 1000 + i * 500 + randomBetween(0, 500)
    data.push({
      month: monthNames[i % 12],
      users: total,
      activeUsers: randomBetween(total * 0.4, total * 0.7),
      newUsers: randomBetween(50, 300),
    })
  }
  return data
}

export function generateRegionalData() {
  return [
    { region: 'Norte', sales: 45000, target: 40000, achieved: 112.5 },
    { region: 'Sur', sales: 32000, target: 35000, achieved: 91.4 },
    { region: 'Este', sales: 38000, target: 36000, achieved: 105.6 },
    { region: 'Oeste', sales: 52000, target: 45000, achieved: 115.6 },
    { region: 'Centro', sales: 28000, target: 30000, achieved: 93.3 },
  ]
}
