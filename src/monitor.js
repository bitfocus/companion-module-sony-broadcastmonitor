import { InstanceStatus, TCPHelper } from '@companion-module/base'

// Monitors close connections that are quiet for about 30 seconds
const KEEP_ALIVE = 10_000
const ANSWER_TIMEOUT = 1000

const HEADER_LENGTH = 13
const ACCEPTED = 1

const ERRORS = {
	'0101': 'the item number is not supported',
	'0102': 'the request is not supported',
	'0103': 'the data is too long',
	'0104': 'the data is invalid',
	'0111': 'the data is too short',
	'0180': 'not possible now, for example because the monitor is asleep',
	'0201': 'the community name is not SONY',
	1020: 'another device is operating the monitor',
	1021: 'the Monitor ID is wrong',
}

/** Uses Sony's Simple Display Control Protocol (SDCP) */
export class Monitor {
	#tcp
	#events
	#id
	#received = Buffer.alloc(0)
	#queue = []
	#current
	#answerTimer
	#keepAlive

	/**
	 * @param {{ host: string, port: number, id: number }} options
	 * @param {{ onStatus: Function, onLog: Function, onValue: Function }} events
	 */
	constructor({ host, port, id }, events) {
		this.#id = id
		this.#events = events
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the monitor')
			return
		}
		events.onStatus(InstanceStatus.Connecting)
		this.#tcp = new TCPHelper(host, port)
		this.#tcp.on('status_change', (status, message) => events.onStatus(status, message))
		this.#tcp.on('error', (err) => {
			this.#reset()
			events.onStatus(InstanceStatus.ConnectionFailure, err.message)
		})
		this.#tcp.on('end', () => this.#reset())
		this.#tcp.on('connect', () => {
			this.#reset()
			this.requestStatus('MODEL')
			this.requestStatus('SIGFORMAT')
			this.#keepAlive = setInterval(() => this.requestStatus('SIGFORMAT'), KEEP_ALIVE)
		})
		this.#tcp.on('data', (data) => this.#receive(data))
	}

	destroy() {
		this.#reset()
		this.#tcp?.destroy()
	}

	set(item, value) {
		this.#send(`STATset ${item} ${value}`)
	}

	pressButton(button) {
		this.#send(`INFObutton ${button}`)
	}

	requestStatus(item) {
		this.#send(`STATget ${item}`)
	}

	/** The monitor wants each request answered before the next one is sent */
	#send(command) {
		if (!this.#tcp?.isConnected) {
			this.#events.onLog('warn', `Not connected, so this was not sent: ${command}`)
			return
		}
		this.#queue.push(command)
		this.#sendNext()
	}

	#sendNext() {
		if (this.#current || !this.#queue.length) return
		this.#current = this.#queue.shift()
		this.#answerTimer = setTimeout(() => {
			this.#events.onLog('debug', `No answer to ${this.#current}`)
			this.#answered()
		}, ANSWER_TIMEOUT)
		const length = Buffer.byteLength(this.#current)
		const header = [0x03, 0x0b, ...Buffer.from('SONY'), 0, this.#id, 0, 0xb0, 0x00, length >> 8, length & 255]
		this.#tcp
			.sendAsync(Buffer.concat([Buffer.from(header), Buffer.from(this.#current)]))
			.catch((err) => this.#events.onLog('warn', `Command failed: ${err.message}`))
	}

	#answered() {
		clearTimeout(this.#answerTimer)
		this.#current = undefined
		this.#sendNext()
	}

	#receive(chunk) {
		this.#received = Buffer.concat([this.#received, chunk])
		while (this.#received.length >= HEADER_LENGTH) {
			const end = HEADER_LENGTH + this.#received.readUInt16BE(11)
			if (this.#received.length < end) return
			const accepted = this.#received[8] === ACCEPTED
			const data = this.#received.subarray(HEADER_LENGTH, end)
			this.#received = this.#received.subarray(end)
			if (accepted) this.#handleAnswer(data.toString())
			else this.#handleError(data.toString('hex'))
			this.#answered()
		}
	}

	#handleAnswer(text) {
		const match = /^STATret (\S+) (.*)$/.exec(text)
		if (match) this.#events.onValue(match[1], match[2].trim())
	}

	#handleError(code) {
		// Status requests are also sent as a keep-alive, and a monitor that is asleep refuses them every time
		const level = this.#current?.startsWith('STATget') ? 'debug' : 'warn'
		this.#events.onLog(level, `The monitor refused ${this.#current ?? 'a request'}: ${ERRORS[code] ?? `error ${code}`}`)
	}

	#reset() {
		clearInterval(this.#keepAlive)
		clearTimeout(this.#answerTimer)
		this.#received = Buffer.alloc(0)
		this.#queue = []
		this.#current = undefined
	}
}
