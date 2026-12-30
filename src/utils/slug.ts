import type { FieldHook } from 'payload'

export function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function formatSlug(fallbackField: string): FieldHook {
  return ({ data, value }) => {
    if (typeof value === 'string' && value.trim().length > 0) {
      return slugify(value)
    }

    const fallbackValue = data?.[fallbackField]
    if (typeof fallbackValue === 'string' && fallbackValue.trim().length > 0) {
      return slugify(fallbackValue)
    }

    return value
  }
}
