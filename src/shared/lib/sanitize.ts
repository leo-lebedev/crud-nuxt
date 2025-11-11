export function sanitizeInput(input: string, maxLength = 255): string {
  return input.trim().replace(/[<>]/g, '').replace(/['"]/g, '').substring(0, maxLength)
}

export function sanitizeText(input: string, maxLength = 255): string {
  return input.trim().replace(/[<>]/g, '').substring(0, maxLength)
}

export function sanitizeEmail(input: string): string {
  return input.trim().toLowerCase().substring(0, 254)
}

export function sanitizePhone(input: string): string {
  return input.trim().substring(0, 20)
}
