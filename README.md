# Practice Clock

Two dependency-free JavaScript functions for timed practice in browsers and Node.js.
Use them to scale a short drill and keep track of a limited pause allowance.
All time inputs are whole seconds. No content, accounts, storage or network access required.

Copy clock.mjs into your project and import it from an ES module.

```js
import { duration, remaining } from './clock.mjs'

// Five items from a 20-item, 10-minute activity with 50% extra time.
const budget = duration(600, { total: 20, count: 5, multiplier: 1.5 }) // 225
// 80 seconds elapsed, including 35 paused. Only 30 are exempt.
remaining(budget, 80, 35, 30) // { seconds: 175, pauseLeft: 0 }
```

Duration rounds up to a whole second after scaling. Omit options for a full
session at standard speed. Supply cumulative elapsed and paused times from
the same starting point, including any ongoing pause. The caller manages
the clock and should stop the session at zero. Invalid inputs throw RangeError.

Run `node --test clock.test.mjs` with Node.js 20 or newer.
Contributions are welcome. Include a synthetic test case for timing changes.

MIT licensed.
