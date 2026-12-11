export function parse(value = '') {
  if (value.startsWith('=')) {
    try {
      const result = eval(value.slice(1))
      return typeof result === 'undefined' ? value : result
    } catch (e) {
      console.warn('Skipping parse error: ', e.message)
    }
  }
  return value
}
