type LogLevel = 'debug' | 'info' | 'success' | 'warn' | 'error' | 'fatal'
type LogData = Record<string, unknown>
type LoggerFn = ((message: string, data?: LogData) => void) & {
  bold: (message: string, data?: LogData) => void
}

type BannerColor = Exclude<keyof typeof COLORS, 'reset' | 'bold'>

const COLORS = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  black: '\x1b[30m',
  red: '\x1b[31m',
  green: '\x1b[92m',
  yellow: '\x1b[93m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[96m',
  white: '\x1b[37m',
  gray: '\x1b[90m',
  brightBlack: '\x1b[90m',
  brightRed: '\x1b[91m',
  brightGreen: '\x1b[92m',
  brightYellow: '\x1b[93m',
  brightBlue: '\x1b[94m',
  brightMagenta: '\x1b[95m',
  brightCyan: '\x1b[96m',
  brightWhite: '\x1b[97m',
  discord: '\x1b[38;2;138;155;255m',
  orange: '\x1b[38;5;208m',
  purple: '\x1b[38;5;93m',
  pink: '\x1b[38;5;213m',
  lime: '\x1b[38;5;118m',
  teal: '\x1b[38;5;37m',
  gold: '\x1b[38;5;220m',
  brown: '\x1b[38;5;130m',
  navy: '\x1b[38;5;17m',
  violet: '\x1b[38;5;135m',
  indigo: '\x1b[38;5;63m',
  turquoise: '\x1b[38;5;45m',
  coral: '\x1b[38;5;203m',
  salmon: '\x1b[38;5;209m',
  beige: '\x1b[38;5;230m',
  maroon: '\x1b[38;5;88m',
  olive: '\x1b[38;5;100m',
  mint: '\x1b[38;5;121m',
  lavender: '\x1b[38;5;183m',
  peach: '\x1b[38;5;216m',
  sky: '\x1b[38;5;117m',
  rose: '\x1b[38;5;204m'
} as const

const LEVEL_STYLES: Record<LogLevel, { icon: string; label: string; color: string }> = {
  debug: { icon: '◆', label: 'DEBUG', color: COLORS.gray },
  info: { icon: '◆', label: 'INFO', color: COLORS.cyan },
  success: { icon: '✔', label: 'OK', color: COLORS.green },
  warn: { icon: '▲', label: 'WARN', color: COLORS.yellow },
  error: { icon: '✖', label: 'ERROR', color: COLORS.red },
  fatal: { icon: '✖', label: 'FATAL', color: COLORS.brightRed }
}

const TYPE_COLORS = {
  string: COLORS.white,
  number: COLORS.blue,
  boolean: COLORS.yellow,
  null: COLORS.magenta,
  key: COLORS.gray
} as const

const INDENT = 18

let lastLineBlank = false

function blank(): void {
  if (lastLineBlank) return
  console.log()
  lastLineBlank = true
}

function write(line: string): void {
  console.log(line)
  lastLineBlank = false
}

function time(): string {
  return new Date().toLocaleTimeString('es-ES', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

function wrap(text: string, max: number): string[] {
  const lines: string[] = []

  for (const rawLine of text.split('\n')) {
    let line = ''

    for (const word of rawLine.split(' ')) {
      if (line && line.length + 1 + word.length <= max) {
        line += ` ${word}`
        continue
      }

      if (line) lines.push(line)

      if (word.length <= max) {
        line = word
        continue
      }

      let rest = word

      while (rest.length > max) {
        lines.push(rest.slice(0, max))
        rest = rest.slice(max)
      }

      line = rest
    }

    lines.push(line)
  }

  return lines
}

function printKeyValue(key: string, value: unknown, indent: number): void {
  const width = process.stdout.columns ?? 80
  const keyText = TYPE_COLORS.key + key + ':' + COLORS.reset + ' '
  const keyWidth = key.length + 2
  const max = Math.max(1, width - indent - keyWidth)

  if (typeof value === 'string') {
    const lines = wrap(value, max)

    write(' '.repeat(indent) + keyText + TYPE_COLORS.string + lines[0] + COLORS.reset)

    for (let i = 1; i < lines.length; i++) {
      write(' '.repeat(indent + keyWidth) + TYPE_COLORS.string + lines[i] + COLORS.reset)
    }

    return
  }

  if (typeof value === 'number') {
    write(' '.repeat(indent) + keyText + TYPE_COLORS.number + value + COLORS.reset)
    return
  }

  if (typeof value === 'boolean') {
    write(' '.repeat(indent) + keyText + TYPE_COLORS.boolean + value + COLORS.reset)
    return
  }

  if (value === null) {
    write(' '.repeat(indent) + keyText + TYPE_COLORS.null + 'null' + COLORS.reset)
    return
  }

  if (typeof value === 'object') {
    write(' '.repeat(indent) + keyText)
    for (const [k, v] of Object.entries(value as LogData)) {
      printKeyValue(k, v, indent + INDENT)
    }
    return
  }

  const text = String(value)
  const lines = wrap(text, max)

  write(' '.repeat(indent) + keyText + TYPE_COLORS.string + lines[0] + COLORS.reset)

  for (let i = 1; i < lines.length; i++) {
    write(' '.repeat(indent + keyWidth) + TYPE_COLORS.string + lines[i] + COLORS.reset)
  }
}

function printData(data: LogData): void {
  for (const [key, value] of Object.entries(data)) {
    printKeyValue(key, value, INDENT)
  }
}

function rgb(r: number, g: number, b: number): string {
  return `\x1b[38;2;${r};${g};${b}m`
}

function gradient(text: string, from: [number, number, number], to: [number, number, number]): string {
  const chars = [...text]
  const steps = Math.max(1, chars.length - 1)

  return (
    chars
      .map((char, index) => {
        const t = index / steps
        const r = Math.round(from[0] + (to[0] - from[0]) * t)
        const g = Math.round(from[1] + (to[1] - from[1]) * t)
        const b = Math.round(from[2] + (to[2] - from[2]) * t)
        return rgb(r, g, b) + char
      })
      .join('') + COLORS.reset
  )
}

const BANNER_ART = [
  '██╗██╗   ██╗██╗   ██╗',
  '██║██║   ██║╚██╗ ██╔╝',
  '██║██║   ██║ ╚████╔╝',
  '██║╚██╗ ██╔╝  ╚██╔╝',
  '██║ ╚████╔╝    ██║',
  '╚═╝  ╚═══╝     ╚═╝'
]

const BANNER_FROM: [number, number, number] = [88, 101, 242]
const BANNER_TO: [number, number, number] = [235, 100, 220]

export function logBanner(title: string, _color?: BannerColor): void {
  const artWidth = Math.max(...BANNER_ART.map((row) => [...row].length))
  const width = Math.max(artWidth, 44)
  const rule = gradient('─'.repeat(width), BANNER_FROM, BANNER_TO)
  const subtitle = `${title} · multipurpose Discord bot`

  blank()
  console.log(rule)
  for (const rawRow of BANNER_ART) {
    const row = rawRow.padEnd(artWidth, ' ')
    const pad = Math.max(0, Math.floor((width - [...row].length) / 2))
    console.log(' '.repeat(pad) + gradient(row, BANNER_FROM, BANNER_TO))
  }
  console.log(rule)
  console.log(
    ' '.repeat(Math.max(0, Math.floor((width - subtitle.length) / 2))) +
      COLORS.gray +
      subtitle +
      COLORS.reset
  )
  lastLineBlank = false
  blank()
}

function createLogger(level: LogLevel): LoggerFn {
  const styleInfo = LEVEL_STYLES[level]
  const color = styleInfo.color

  const base = (message: string, data?: LogData, bold = false): void => {
    if (!message) return

    const spaced = level === 'error' || level === 'fatal'
    if (spaced) blank()

    const now = time()
    const label = styleInfo.label.padEnd(5)
    const prefix =
      COLORS.gray +
      '[' +
      now +
      ']' +
      COLORS.reset +
      ' ' +
      color +
      styleInfo.icon +
      ' ' +
      label +
      COLORS.reset +
      ' '
    const indent = ' '.repeat(now.length + 3 + 2 + label.length + 1)
    const width = process.stdout.columns ?? 80
    const max = Math.max(20, width - indent.length)

    let first = true

    wrap(message, max).forEach((line) => {
      if (!line) {
        blank()
        return
      }

      write((first ? prefix : indent) + COLORS.brightWhite + (bold ? COLORS.bold : '') + line + COLORS.reset)
      first = false
    })

    if (data && Object.keys(data).length) {
      printData(data)
    }

    if (spaced) blank()
  }

  const fn = ((message: string, data?: LogData) => base(message, data, false)) as LoggerFn
  fn.bold = (message: string, data?: LogData) => base(message, data, true)

  return fn
}

const logger: Record<LogLevel, LoggerFn> = {
  debug: createLogger('debug'),
  info: createLogger('info'),
  success: createLogger('success'),
  warn: createLogger('warn'),
  error: createLogger('error'),
  fatal: createLogger('fatal')
}

export default logger
