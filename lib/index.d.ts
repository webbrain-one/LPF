export interface LPF {
  smoothing: number;
  buffer: number[];
  init(values: number[]): number[];
  next(nextValue: number): number;
  smoothArray(values: number[]): number[];
}

declare const lpf: LPF;
export default lpf;
