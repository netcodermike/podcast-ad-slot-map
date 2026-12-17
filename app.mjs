import { readFileSync } from 'node:fs'

export function analyze({duration, ad_seconds, minimum_gap, breaks}) {
  if (![duration,ad_seconds,minimum_gap].every(Number.isSafeInteger) ||
      duration < 1 || ad_seconds < 1 || minimum_gap < 0 || !Array.isArray(breaks)) throw Error('Invalid duration, gap or candidate list');
  const limit = ad_seconds + minimum_gap;
  const points = breaks.map(item => {
    if (!Array.isArray(item) || item.length !== 2 || !item.every(Number.isSafeInteger) ||
        item[0] < 0 || item[0] + ad_seconds > duration || item[1] < 0) throw Error('Invalid candidate start or priority');
    return item;
  }).sort((a,b) => a[0]-b[0]);
  if (new Set(points.map(([start])=>start)).size !== points.length) throw Error('Candidate starts must be unique');
  const best = [{score:0,breaks:[]}];
  for (const [i,[start, priority]] of points.entries()) {
    let low = 0, high = i;
    while (low < high) {
      const mid = Math.floor((low+high)/2);
      if (points[mid][0] <= start-limit) low=mid+1;
      else high=mid;
    }
    const include = best[low].score + priority;
    if (!Number.isSafeInteger(include)) throw Error("Total priority exceeds the safe integer range");
    best.push(include > best[i].score ? {score:include,breaks:[...best[low].breaks,start]} : best[i]);
  }
  const selected = best.at(-1);
  return {...selected, adSeconds: selected.breaks.length * ad_seconds};
}

try {
  if (process.argv.length !== 3) throw new Error('Usage: node app.mjs input.json')
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8').replace(/^\uFEFF/, '')))))
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
