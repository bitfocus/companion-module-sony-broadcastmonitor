import assert from 'node:assert/strict'
import { once } from 'node:events'
import net from 'node:net'
import { test } from 'node:test'
import { Monitor } from '../src/monitor.js'

// Header, community, group, unit, response, item number and length, as in Sony's Network Control Manual
const answer = (accepted, data) =>
	Buffer.concat([
		Buffer.from([0x03, 0x0b]),
		Buffer.from('SONY'),
		Buffer.from([0, 12, accepted, 0xb0, 0x00, 0, data.length]),
		Buffer.from(data),
	])

test('waits for each answer, and reads values and errors', async (t) => {
	const server = net.createServer().listen(0, '127.0.0.1')
	await once(server, 'listening')
	const values = []
	const refused = Promise.withResolvers()
	const monitor = new Monitor(
		{ host: '127.0.0.1', port: server.address().port, id: 12 },
		{
			onStatus: () => {},
			onLog: (level, message) => level === 'warn' && refused.resolve(message),
			onValue: (item, value) => values.push([item, value]),
		},
	)
	t.after(() => {
		monitor.destroy()
		server.close()
	})

	const [socket] = await once(server, 'connection')
	const received = async () => (await once(socket, 'data'))[0]
	const first = await received()
	assert.equal(first.subarray(0, 13).toString('hex'), '030b534f4e59000c00b000000d')
	assert.equal(first.subarray(13).toString(), 'STATget MODEL')
	monitor.set('POWER', 'ON')

	const model = answer(1, 'STATret MODEL BVM-E251')
	socket.write(model.subarray(0, 9))
	socket.write(model.subarray(9))
	assert.equal((await received()).subarray(13).toString(), 'STATget SIGFORMAT')
	socket.write(answer(1, 'STATret SIGFORMAT 1080/60I'))
	assert.equal((await received()).subarray(13).toString(), 'STATset POWER ON')
	socket.write(answer(0, [0x10, 0x21]))
	assert.match(await refused.promise, /STATset POWER ON: the Monitor ID is wrong/)
	assert.deepEqual(values, [
		['MODEL', 'BVM-E251'],
		['SIGFORMAT', '1080/60I'],
	])
})
