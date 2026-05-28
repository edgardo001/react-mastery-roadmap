import DOMPurify from 'dompurify'

export function sanitizeInput(input) {
  if (typeof input !== 'string') return ''
  return DOMPurify.sanitize(input, { ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'code', 'pre'] })
}

export function validateEmail(email) {
  if (typeof email !== 'string') return false
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export function preventXSS(input) {
  if (typeof input !== 'string') return ''
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
}

export function generateCSRFToken() {
  const array = new Uint8Array(32)
  crypto.getRandomValues(array)
  return Array.from(array, b => b.toString(16).padStart(2, '0')).join('')
}

export function validateCSRFToken(token, storedToken) {
  if (!token || !storedToken) return false
  if (token.length !== storedToken.length) return false

  let valid = true
  for (let i = 0; i < token.length; i++) {
    valid = valid && token[i] === storedToken[i]
  }
  return valid
}

export function getSecureHeaders() {
  return {
    'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
    'X-Frame-Options': 'DENY',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
    'X-XSS-Protection': '0',
  }
}

export function validateInput(value, rules) {
  const errors = []
  if (rules.required && (!value || value.trim() === '')) {
    errors.push('Este campo es requerido')
  }
  if (rules.minLength && value.length < rules.minLength) {
    errors.push(`Debe tener al menos ${rules.minLength} caracteres`)
  }
  if (rules.maxLength && value.length > rules.maxLength) {
    errors.push(`Debe tener máximo ${rules.maxLength} caracteres`)
  }
  if (rules.pattern && !rules.pattern.test(value)) {
    errors.push(rules.patternMessage || 'Formato inválido')
  }
  if (rules.email && !validateEmail(value)) {
    errors.push('Email inválido')
  }
  return errors
}
