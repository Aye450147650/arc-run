import assert from 'node:assert/strict'
const url = 'ws://127.0.0.1:5174/race'
const response = await fetch('http://127.0.0.1:5174/health')
assert.equal(response.status, 200)
console.log(await response.text())
const clients = new Set()
const started = new Set()
const timer = setTimeout(() => { console.error('Timeout'); process.exit(1) }, 6000)
function join(mode, code) {
  const socket = new WebSocket(url)
  clients.add(socket)
  socket.onopen = () => socket.send(JSON.stringify({
    type: 'join', mode, code, track: 0, car: 0, level: 0, limit: 2
  }))
  socket.onmessage = ({data}) => {
    const msg = JSON.parse(data)
    console.log(mode, msg.type)
    if (mode === 'host' && msg.type === 'waiting') {
      if (clients.size === 1) {
        assert.match(msg.code, /^\d{6}$/)
        join('enter', msg.code)
      } else if (msg.count === 2) {
        socket.send(JSON.stringify({type: 'launch'}))
      }
    }
    if (msg.type === 'start') started.add(socket)
    if (started.size === 2) {
      clearTimeout(timer)
      for (const client of clients) client.close()
    }
  }
}
join('host')
