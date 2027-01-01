/**
 * Unit tests for src/utils/utils.ts
 */
import { jest } from '@jest/globals'
import * as core from '../__fixtures__/core.js'

jest.unstable_mockModule('@actions/core', () => core)

const { retrySuccessWithExponentialBackoff } =
  await import('../src/utils/utils.js')

describe('utils.ts', () => {
  it('Retries until the result is accepted', async () => {
    const func = jest
      .fn<() => Promise<string>>()
      .mockResolvedValueOnce('pending')
      .mockResolvedValueOnce('done')

    const result = await retrySuccessWithExponentialBackoff(
      func,
      1,
      100,
      5,
      (value) => value === 'pending'
    )

    expect(result).toBe('done')
    expect(func).toHaveBeenCalledTimes(2)
  })

  it('Returns the last result once retries are exhausted', async () => {
    const func = jest.fn(async () => 'pending')

    const result = await retrySuccessWithExponentialBackoff(
      func,
      1,
      100,
      3,
      () => true
    )

    expect(result).toBe('pending')
    expect(func).toHaveBeenCalledTimes(3)
  })
})
