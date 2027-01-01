import assert from 'node:assert/strict'
const url = 'ws://127.0.0.1:5174/race'
const response = await fetch('http://127.0.0.1:5174/health')
assert.equal(response.status, 200)
console.log(await response.text())
const clients = new Set()
const fullRace = process.argv.includes('--finish')
const completed = new Set()
const durations = {host: 48, enter: 49}
const length = 6224 // track 0
function drive(socket, delay, duration) {
  const start = performance.now() + delay * 1000
  const tick = () => {
    if (socket.readyState !== WebSocket.OPEN) return
    const time = Math.min(duration, (performance.now() - start) / 1000)
    if (time >= 0) {
      const type = time === duration ? 'finish' : 'state'
      socket.send(JSON.stringify({type, time, s: length * time / duration,
        x: 0, v: length * 3.6 / duration}))
      if (type === 'finish') return
    }
    setTimeout(tick, 250)
  }
  tick()
}
const timer = setTimeout(() => { console.error('Timeout'); process.exit(1) }, fullRace ? 70000 : 6000)
function join(mode, code) {
  const socket = new WebSocket(url)
  clients.add(socket)
  socket.onopen = () => socket.send(JSON.stringify({
    type: 'join', mode, code, track: 0, car: 0, level: 0, limit: 2
  }))
  socket.onmessage = ({data}) => {
    const msg = JSON.parse(data)
    if (msg.type === 'state') return
    console.log(mode, msg.type)
    assert.notEqual(msg.type, 'offline', msg.reason)
    if (mode === 'host' && msg.type === 'waiting') {
      if (clients.size === 1) {
        assert.match(msg.code, /^\d{6}$/)
        join('enter', msg.code)
      } else if (msg.count === 2) {
        socket.send(JSON.stringify({type: 'launch'}))
      }
    }
    if (msg.type === 'start') {
      assert.equal(msg.track, 0)
      assert.equal(msg.roster.length, 2)
      if (fullRace) drive(socket, msg.delay, durations[mode])
      else completed.add(socket)
    }
    if (fullRace && msg.type === 'result') {
      assert.equal(msg.time, durations[mode])
      assert.equal(msg.rank, mode === 'host' ? 1 : 2)
      console.log(mode, msg.time, msg.rank)
      completed.add(socket)
    }
    if (completed.size === 2) {
      clearTimeout(timer)
      for (const client of clients) client.close()
    }
  }
}
join('host')
