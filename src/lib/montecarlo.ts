/*
  A real Monte Carlo run, computed in the browser on every visit:
  1. simulate a price history as a random walk,
  2. estimate drift and volatility from its log returns,
  3. simulate PATHS futures with those parameters and read off percentiles.
  Nothing here is market data, and the page says so.
*/

export const MAX_HISTORY = 500;
export const HORIZON = 90;
export const PATHS = 200;

export type Run = {
  history: number[];
  paths: Float64Array[];
  p5: number[];
  p50: number[];
  p95: number[];
  mu: number;
  sigma: number;
};

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(r: () => number) {
  const u = Math.max(r(), 1e-12);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
}

const quantile = (sorted: number[], q: number) => sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))];

export function simulate(seed: number): Run {
  const r = rng(seed);
  const history = [100];
  for (let i = 1; i < MAX_HISTORY; i++) history.push(history[i - 1] * Math.exp(0.0006 + 0.016 * gauss(r)));

  const rets = history.slice(1).map((v, i) => Math.log(v / history[i]));
  const mu = rets.reduce((a, b) => a + b, 0) / rets.length;
  const sigma = Math.sqrt(rets.reduce((a, b) => a + (b - mu) ** 2, 0) / (rets.length - 1));

  const last = history[history.length - 1];
  const paths = Array.from({ length: PATHS }, () => {
    const p = new Float64Array(HORIZON + 1);
    p[0] = last;
    for (let s = 1; s <= HORIZON; s++) p[s] = p[s - 1] * Math.exp(mu - (sigma * sigma) / 2 + sigma * gauss(r));
    return p;
  });

  const p5: number[] = [], p50: number[] = [], p95: number[] = [];
  for (let s = 0; s <= HORIZON; s++) {
    const col = paths.map((p) => p[s]).sort((a, b) => a - b);
    p5.push(quantile(col, 0.05));
    p50.push(quantile(col, 0.5));
    p95.push(quantile(col, 0.95));
  }
  return { history, paths, p5, p50, p95, mu, sigma };
}
