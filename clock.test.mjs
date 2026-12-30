import test from 'node:test'
import assert from 'node:assert/strict'
import { duration, remaining } from './clock.mjs'

test('standard, extended and custom time', () => {
  assert.equal(duration(600), 600)
  assert.equal(duration(600, {multiplier: 1.5}), 900)
  assert.equal(duration(100, {multiplier: 1.1}), 110)
})
test('short sets round up once', () => {
  assert.equal(duration(100, {count: 1, total: 3, multiplier: 2}), 67)
})
test('pause bank and expiry', () => {
  assert.deepEqual(remaining(90, 30, 10, 15), {seconds: 70, pauseLeft: 5})
  assert.deepEqual(remaining(90, 30, 20, 15), {seconds: 75, pauseLeft: 0})
  assert.equal(remaining(90, 120).seconds, 0) // expiry
})
test('reject inconsistent input', () => {
  for (const opts of [{count: 2}, {total: 0}, {multiplier: Infinity}, {count: -1}])
    assert.throws(() => duration(100, opts), RangeError)
  assert.throws(() => remaining(100, 10, 20), RangeError)
})
