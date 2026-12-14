/**
 * An original, generative instrumental score in Raag Yaman, synthesized live
 * with the Web Audio API: a tanpura drone, santoor-like hammered strings and a
 * breathy bansuri. No audio file is needed, so there is nothing to license and
 * nothing extra to download.
 */

const TONIC = 146.83 // Sa = D3
// Yaman: Sa Re Ga Ma(tivra) Pa Dha Ni — just-intonation ratios.
const RATIOS = [1, 9 / 8, 5 / 4, 45 / 32, 3 / 2, 5 / 3, 15 / 8]

/** Degree index → frequency. 0 = Sa (middle), 7 = upper Sa, -1 = lower Ni. */
function freq(index: number, base = TONIC * 2) {
  const octave = Math.floor(index / 7)
  const degree = ((index % 7) + 7) % 7
  return base * RATIOS[degree] * Math.pow(2, octave)
}

type Phrase = Array<[number, number]> // [degree, beats]

const PHRASES: Phrase[] = [
  [[-1, 1], [1, 1], [2, 2], [1, 1], [0, 3]],
  [[-1, 1], [1, 1], [2, 1], [3, 1], [4, 3]],
  [[2, 1], [3, 1], [5, 1], [6, 1], [7, 4]],
  [[7, 1], [6, 1], [5, 1], [4, 2], [3, 1], [2, 3]],
  [[4, 1], [3, 1], [2, 1], [1, 1], [2, 1], [1, 1], [0, 4]],
  [[3, 1], [5, 1], [6, 2], [5, 1], [4, 3]],
  [[5, 1], [4, 1], [3, 1], [2, 2], [1, 1], [-1, 1], [0, 4]],
  [[2, 1], [2, 1], [3, 1], [4, 2], [3, 1], [2, 1], [1, 1], [0, 3]],
  [[6, 1], [8, 1], [7, 2], [6, 1], [5, 1], [4, 3]],
  [[-2, 1], [-1, 1], [1, 1], [2, 3], [1, 1], [-1, 1], [0, 4]],
]

const FLUTE_LINES: Phrase[] = [
  [[2, 4], [4, 6]],
  [[7, 5], [6, 3], [5, 5]],
  [[4, 4], [3, 2], [2, 6]],
  [[0, 3], [2, 3], [4, 6]],
  [[6, 4], [7, 7]],
  [[5, 3], [4, 3], [2, 7]],
]

export class RagaScore {
  private ctx: AudioContext
  private master: GainNode
  private dry: GainNode
  private wet: GainNode
  private noise: AudioBuffer
  private timer: ReturnType<typeof setInterval> | null = null
  private nextDrone = 0
  private droneStep = 0
  private nextPhrase = 0
  private nextFlute = 0
  private phraseCount = 0
  private lastPhrase = -1
  private beat = 0.4
  private volume: number

  constructor(volume = 0.6) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctx) throw new Error('Web Audio is not supported')
    this.volume = volume
    this.ctx = new Ctx()
    this.master = this.ctx.createGain()
    this.master.gain.value = 0
    this.master.connect(this.ctx.destination)

    // Gentle warmth: roll off the harsh top end.
    const tone = this.ctx.createBiquadFilter()
    tone.type = 'lowpass'
    tone.frequency.value = 6200
    tone.connect(this.master)

    this.dry = this.ctx.createGain()
    this.dry.gain.value = 0.78
    this.dry.connect(tone)

    const reverb = this.ctx.createConvolver()
    reverb.buffer = this.impulse(3.8)
    this.wet = this.ctx.createGain()
    this.wet.gain.value = 0.42
    this.wet.connect(reverb)
    reverb.connect(tone)

    this.noise = this.ctx.createBuffer(1, this.ctx.sampleRate * 2, this.ctx.sampleRate)
    const data = this.noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }

  get running() {
    return this.timer !== null
  }

  async start() {
    // On iOS, let Web Audio play even when the ringer switch is silent.
    const nav = navigator as unknown as { audioSession?: { type: string } }
    if (nav.audioSession) {
      try {
        nav.audioSession.type = 'playback'
      } catch {
        /* not supported */
      }
    }
    await this.ctx.resume()
    const now = this.ctx.currentTime
    this.master.gain.cancelScheduledValues(now)
    this.master.gain.setValueAtTime(this.master.gain.value, now)
    this.master.gain.linearRampToValueAtTime(this.volume, now + 3)
    if (this.timer) return
    this.nextDrone = now + 0.05
    this.nextFlute = now + 1.2
    this.nextPhrase = now + (this.phraseCount === 0 ? 7 : 1.5)
    this.timer = setInterval(() => this.schedule(), 120)
    this.schedule()
  }

  async stop() {
    if (this.timer) clearInterval(this.timer)
    this.timer = null
    const now = this.ctx.currentTime
    this.master.gain.cancelScheduledValues(now)
    this.master.gain.setValueAtTime(this.master.gain.value, now)
    this.master.gain.linearRampToValueAtTime(0, now + 0.7)
    await new Promise((r) => setTimeout(r, 750))
    if (!this.timer) await this.ctx.suspend()
  }

  private schedule() {
    const horizon = this.ctx.currentTime + 0.6

    // Tanpura cycle: Pa · Sa' · Sa' · Sa
    while (this.nextDrone < horizon) {
      const pattern = [TONIC * 0.75, TONIC, TONIC, TONIC * 0.5]
      this.tanpura(pattern[this.droneStep % 4], this.nextDrone)
      this.droneStep++
      this.nextDrone += 1.05
    }

    while (this.nextPhrase < horizon) {
      let pick = Math.floor(Math.random() * PHRASES.length)
      if (pick === this.lastPhrase) pick = (pick + 3) % PHRASES.length
      this.lastPhrase = pick
      // Every few phrases, return home to Sa.
      const phrase = this.phraseCount % 4 === 3 ? PHRASES[pick % 2 === 0 ? 4 : 6] : PHRASES[pick]
      let t = this.nextPhrase
      for (const [deg, beats] of phrase) {
        const dur = beats * this.beat
        this.santoor(freq(deg), t, beats >= 3 ? dur : 0)
        t += dur
      }
      this.phraseCount++
      const breath = this.phraseCount % 4 === 0 ? 3.2 : 0.8 + Math.random() * 0.8
      this.nextPhrase = t + breath
    }

    while (this.nextFlute < horizon) {
      const line = FLUTE_LINES[Math.floor(Math.random() * FLUTE_LINES.length)]
      let t = this.nextFlute
      for (const [deg, beats] of line) {
        const dur = beats * this.beat
        this.bansuri(freq(deg), t, dur)
        t += dur
      }
      this.nextFlute = t + 5 + Math.random() * 6
    }
  }

  private out(node: AudioNode) {
    node.connect(this.dry)
    node.connect(this.wet)
  }

  private tanpura(f: number, t: number) {
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.05, t + 0.04)
    g.gain.exponentialRampToValueAtTime(0.0008, t + 4.2)
    const lp = this.ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.setValueAtTime(2600, t)
    lp.frequency.exponentialRampToValueAtTime(700, t + 3)
    lp.Q.value = 2.5
    lp.connect(g)
    this.out(g)
    for (const detune of [-4, 4]) {
      const o = this.ctx.createOscillator()
      o.type = 'sawtooth'
      o.frequency.value = f
      o.detune.value = detune
      o.connect(lp)
      o.start(t)
      o.stop(t + 4.3)
    }
  }

  private santoor(f: number, t: number, sustain: number) {
    this.strike(f, t, 0.11)
    // Santoor players roll long notes with soft repeated strikes.
    if (sustain > 0) {
      const step = 0.13
      let k = 1
      for (let s = t + step * 2; s < t + sustain - 0.1; s += step) {
        this.strike(f, s, 0.045 * Math.max(0.35, 1 - k * 0.06))
        k++
      }
    }
  }

  private strike(f: number, t: number, level: number) {
    const partials = [
      [1, 1, 2.4],
      [2.0, 0.42, 1.4],
      [3.01, 0.2, 0.9],
      [4.18, 0.09, 0.6],
      [5.43, 0.05, 0.35],
    ]
    const g = this.ctx.createGain()
    g.gain.value = level
    this.out(g)
    for (const detune of [0, 5]) {
      for (const [mult, amp, decay] of partials) {
        const o = this.ctx.createOscillator()
        const pg = this.ctx.createGain()
        o.type = 'sine'
        o.frequency.value = f * mult
        o.detune.value = detune
        pg.gain.setValueAtTime(0, t)
        pg.gain.linearRampToValueAtTime(amp * (detune ? 0.6 : 1), t + 0.004)
        pg.gain.exponentialRampToValueAtTime(0.0001, t + decay)
        o.connect(pg)
        pg.connect(g)
        o.start(t)
        o.stop(t + decay + 0.05)
      }
    }
  }

  private bansuri(f: number, t: number, dur: number) {
    const end = t + dur
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.07, t + 0.35)
    g.gain.setValueAtTime(0.07, end - 0.5)
    g.gain.linearRampToValueAtTime(0, end + 0.2)
    this.out(g)

    const o = this.ctx.createOscillator()
    o.type = 'sine'
    o.frequency.value = f
    // Meend: a gentle glide into the note.
    o.frequency.setValueAtTime(f * 0.985, t)
    o.frequency.exponentialRampToValueAtTime(f, t + 0.28)

    const o2 = this.ctx.createOscillator()
    o2.type = 'triangle'
    o2.frequency.value = f * 2
    const o2g = this.ctx.createGain()
    o2g.gain.value = 0.12

    const lfo = this.ctx.createOscillator()
    lfo.frequency.value = 5.2
    const lfoGain = this.ctx.createGain()
    lfoGain.gain.setValueAtTime(0, t)
    lfoGain.gain.linearRampToValueAtTime(f * 0.006, t + Math.min(1.2, dur * 0.6))
    lfo.connect(lfoGain)
    lfoGain.connect(o.frequency)

    const breath = this.ctx.createBufferSource()
    breath.buffer = this.noise
    breath.loop = true
    const bp = this.ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = f * 2
    bp.Q.value = 1.2
    const bg = this.ctx.createGain()
    bg.gain.value = 0.05

    o.connect(g)
    o2.connect(o2g)
    o2g.connect(g)
    breath.connect(bp)
    bp.connect(bg)
    bg.connect(g)

    for (const node of [o, o2, lfo, breath]) {
      node.start(t)
      node.stop(end + 0.3)
    }
  }

  private impulse(seconds: number) {
    const rate = this.ctx.sampleRate
    const length = Math.floor(rate * seconds)
    const buffer = this.ctx.createBuffer(2, length, rate)
    for (let c = 0; c < 2; c++) {
      const data = buffer.getChannelData(c)
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.6)
      }
    }
    return buffer
  }
}
