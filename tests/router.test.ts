import { describe, expect, it } from 'vitest'
import { hrefFor, parseHash } from '../src/core/router'

describe('parseHash', () => {
  it.each([
    ['', { name: 'apps' }],
    ['#', { name: 'apps' }],
    ['#/', { name: 'apps' }],
    ['#/today', { name: 'home' }],
    ['#/calendar', { name: 'calendar' }],
    ['#/stats', { name: 'stats' }],
    ['#/archive', { name: 'archive' }],
    ['#/archive/', { name: 'archive' }],
    ['#/t/2026-10-29-even-rolls', { name: 'teaser', slug: '2026-10-29-even-rolls' }],
    ['#/nowhere', { name: 'apps' }],
  ])('%s', (hash, route) => {
    expect(parseHash(hash)).toEqual(route)
  })

  it('round-trips every screen with hrefFor', () => {
    for (const name of ['apps', 'home', 'calendar', 'archive', 'stats'] as const) {
      expect(parseHash(hrefFor({ name }))).toEqual({ name })
    }
  })

  it('round-trips a teaser with hrefFor', () => {
    const route = { name: 'teaser', slug: '2026-10-29-even-rolls' } as const
    expect(parseHash(hrefFor(route))).toEqual(route)
  })
})
