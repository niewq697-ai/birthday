const birthdayConfig = {
  celebrant: '高妹儿', age: '27',
  birthdayDate: '2026-12-08T19:00:00+08:00', dateDot: '2026 · 12 · 08',
  dateCn: '2026年12月8日 · 星期二 · 19:00', calendarDay: '08', calendarYear: '2026', season: '冬',
  venue: '小湘汇（晚报大道店）', venueShort: '小湘汇（晚报大道店）',
  navigationUrl: 'https://uri.amap.com/search?keyword=%E5%B0%8F%E6%B9%98%E6%B1%87%EF%BC%88%E6%99%9A%E6%8A%A5%E5%A4%A7%E9%81%93%E5%BA%97%EF%BC%89&src=stardew-birthday&callnative=1',
  schedule: [
    { label: '抵达鹈鹕镇', time: '19:00', description: '在小湘汇（晚报大道店）集合，领取今日任务' },
    { label: '点亮生日蜡烛', time: '待确认', description: '唱生日歌，见证寿星许下新愿望' },
    { label: '星之果实宴会', time: '待确认', description: '分享蛋糕、游戏和当日限定菜单' },
    { label: '保存快乐存档', time: '待确认', description: '拍下全员合影，完成特别委托' },
  ],
}

const values = { ...birthdayConfig }
document.querySelectorAll('[data-content]').forEach((el) => {
  const key = el.dataset.content
  if (key in values && key !== 'schedule') el.textContent = values[key]
  if (key === 'navigationLink') el.href = birthdayConfig.navigationUrl
})

const target = new Date(birthdayConfig.birthdayDate)
document.querySelector('#days-count').textContent = Math.max(0, Math.ceil((target - Date.now()) / 86400000))

const grid = document.querySelector('#calendar-grid')
const year = target.getFullYear(), month = target.getMonth(), eventDay = target.getDate()
const offset = (new Date(year, month, 1).getDay() + 6) % 7
const total = new Date(year, month + 1, 0).getDate()
for (let i = 0; i < offset; i += 1) grid.append(document.createElement('i'))
for (let day = 1; day <= total; day += 1) {
  const cell = document.createElement(day === eventDay ? 'button' : 'span')
  cell.textContent = day
  if (day === eventDay) { cell.className = 'birthday-day'; cell.setAttribute('aria-label', `生日派对，${day}日`); cell.innerHTML += '<b>★</b>' }
  grid.append(cell)
}

const questList = document.querySelector('[data-content="schedule"]')
birthdayConfig.schedule.forEach((item, index) => {
  const row = document.createElement('button')
  row.type = 'button'; row.className = 'quest-row'
  row.innerHTML = `<i></i><span><b>${item.label}<small>${item.time}</small></b><em>${item.description}</em></span>`
  row.addEventListener('click', () => { row.classList.toggle('done'); updateQuest() })
  questList.append(row)
})
function updateQuest() {
  const done = document.querySelectorAll('.quest-row.done').length
  document.querySelector('#quest-count').textContent = `${done} / ${birthdayConfig.schedule.length}`
  document.querySelector('#quest-progress').style.width = `${done / birthdayConfig.schedule.length * 100}%`
}

let gifted = false
document.querySelectorAll('[data-gift]').forEach((button) => button.addEventListener('click', () => {
  gifted = true
  document.querySelectorAll('[data-gift]').forEach((item) => item.classList.remove('selected'))
  button.classList.add('selected')
  document.querySelector('#heart-meter').textContent = '♥ ♥ ♥ ♥ ♥'
  document.querySelector('#gift-reaction').textContent = `“哇！${button.dataset.gift}，这是我最喜欢的！” 友情 +640`
}))

document.querySelectorAll('[data-scroll]').forEach((button) => button.addEventListener('click', () => document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' })))
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const reveal = document.querySelectorAll('.reveal')
if (!reduced && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) } }), { threshold: .12 })
  reveal.forEach((el) => observer.observe(el))
} else reveal.forEach((el) => el.classList.add('visible'))

const music = document.querySelector('#birthday-music'), musicButton = document.querySelector('#music-toggle')
music.volume = .22
musicButton.addEventListener('click', async () => {
  if (music.paused) { try { await music.play(); musicButton.classList.add('playing'); musicButton.setAttribute('aria-pressed', 'true') } catch {} }
  else { music.pause(); musicButton.classList.remove('playing'); musicButton.setAttribute('aria-pressed', 'false') }
})

