/** Return whole seconds, rounding up once after scaling. */
export function duration(seconds, { multiplier = 1, total = 1, count = total } = {}) {
  if (![seconds, total, count].every(n => Number.isSafeInteger(n) && n > 0)
      || count > total || !Number.isFinite(multiplier) || multiplier <= 0)
    throw new RangeError('Expected positive seconds, valid item counts and a positive multiplier')
  const scaled = seconds * (count / total) * multiplier
  const nearest = Math.round(scaled)
  const result = nearest > 0 && Math.abs(scaled - nearest) <= scaled * Number.EPSILON * 2
    ? nearest : Math.ceil(scaled)
  if (!Number.isSafeInteger(result) || result < 1) throw new RangeError('Invalid duration')
  return result
}

/** elapsed includes pauses. Excess pause time counts against the section. */
export function remaining(budget, elapsed, paused = 0, allowance = 0) {
  if (![budget, elapsed, paused, allowance].every(n => Number.isSafeInteger(n) && n >= 0)
      || paused > elapsed) throw new RangeError('Invalid clock values')
  const used = Math.min(paused, allowance)
  return { seconds: Math.max(0, budget - (elapsed - used)), pauseLeft: allowance - used }
}
