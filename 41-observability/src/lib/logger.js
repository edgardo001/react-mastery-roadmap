const LOG_LEVELS = { DEBUG: 0, INFO: 1, WARN: 2, ERROR: 3 };

const LEVEL_STYLES = {
  DEBUG: 'color: #6c757d; font-weight: bold;',
  INFO: 'color: #0dcaf0; font-weight: bold;',
  WARN: 'color: #ffc107; font-weight: bold;',
  ERROR: 'color: #dc3545; font-weight: bold;',
};

const logBuffer = [];
const MAX_BUFFER = 100;

function formatTimestamp() {
  return new Date().toISOString();
}

function buildEntry(level, message, data, component) {
  return {
    timestamp: formatTimestamp(),
    level,
    message,
    data: data ?? null,
    component: component ?? 'App',
  };
}

function consoleOutput(entry) {
  const style = LEVEL_STYLES[entry.level] ?? '';
  const prefix = `[${entry.timestamp}] [${entry.level}] [${entry.component}]`;
  if (entry.data) {
    console.log(`%c${prefix} ${entry.message}`, style, entry.data);
  } else {
    console.log(`%c${prefix} ${entry.message}`, style);
  }
}

function push(entry) {
  logBuffer.push(entry);
  if (logBuffer.length > MAX_BUFFER) {
    logBuffer.shift();
  }
}

export const logger = {
  debug(message, data, component) {
    const entry = buildEntry('DEBUG', message, data, component);
    consoleOutput(entry);
    push(entry);
  },
  info(message, data, component) {
    const entry = buildEntry('INFO', message, data, component);
    consoleOutput(entry);
    push(entry);
  },
  warn(message, data, component) {
    const entry = buildEntry('WARN', message, data, component);
    consoleOutput(entry);
    push(entry);
  },
  error(message, data, component) {
    const entry = buildEntry('ERROR', message, data, component);
    consoleOutput(entry);
    push(entry);
  },
};

export function getLogs() {
  return [...logBuffer];
}

export function clearLogs() {
  logBuffer.length = 0;
}
