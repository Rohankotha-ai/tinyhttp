import { describe, expect, it } from 'vitest'
import * as cookie from '../../packages/cookie-signature/src'

describe('.sign(val, secret)', () => {
  it('should sign the cookie', () => {
    let val = cookie.sign('hello', 'tobiiscool')
    expect(val).toBe('hello.DGDUkGlIkCzPz+C0B064FNgHdEjox7ch8tOBGslZ5QI')

    val = cookie.sign('hello', 'luna')
    expect(val).not.toBe('hello.DGDUkGlIkCzPz+C0B064FNgHdEjox7ch8tOBGslZ5QI')
  })
  it('should sign an empty string', () => {
    const val = cookie.sign('', 'secret')
    expect(val).toContain('.')
    expect(val.startsWith('.')).toBe(true)
  })
  it('should produce different signatures for different values', () => {
    const val1 = cookie.sign('foo', 'secret')
    const val2 = cookie.sign('bar', 'secret')
    expect(val1).not.toBe(val2)
  })
})

describe('.unsign(val, secret)', () => {
  it('should unsign the cookie', () => {
    const val = cookie.sign('hello', 'tobiiscool')
    expect(cookie.unsign(val, 'tobiiscool')).toBe('hello')
    expect(cookie.unsign(val, 'luna')).toBe(false)
  })
  it('should return false for tampered value', () => {
    const val = cookie.sign('hello', 'secret')
    const tampered = val.replace('hello', 'world')
    expect(cookie.unsign(tampered, 'secret')).toBe(false)
  })
  it('should unsign an empty string value', () => {
    const val = cookie.sign('', 'secret')
    expect(cookie.unsign(val, 'secret')).toBe('')
  })
})
