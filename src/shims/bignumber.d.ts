/* eslint-disable @typescript-eslint/no-require-imports,@typescript-eslint/no-empty-interface,import/no-default-export */
// bignumber.js 10 types end in a function overload. TypeScript 4.6 then treats BigNumber as a
// value, so `x: BigNumber` and `BigNumber.Value` fail. This shim restores the class type.
// Runtime still loads node_modules/bignumber.js (one copy). Do not add this path to tsconfig.paths.json.
import Real = require('../../node_modules/bignumber.js/dist/bignumber.cjs');

declare class BigNumber {
  constructor(n: BigNumber.Value, base?: number);
  static config(object?: Real.Config): Real.Config;
  static isBigNumber(value: unknown): value is BigNumber;
  static maximum(...n: BigNumber.Value[]): BigNumber;
  static minimum(...n: BigNumber.Value[]): BigNumber;
  static max(...n: BigNumber.Value[]): BigNumber;
  static min(...n: BigNumber.Value[]): BigNumber;
  static sum(...n: BigNumber.Value[]): BigNumber;
  static ROUND_UP: Real.RoundingMode;
  static ROUND_DOWN: Real.RoundingMode;
  static ROUND_CEIL: Real.RoundingMode;
  static ROUND_FLOOR: Real.RoundingMode;
  static ROUND_HALF_UP: Real.RoundingMode;
  static ROUND_HALF_DOWN: Real.RoundingMode;
  static ROUND_HALF_EVEN: Real.RoundingMode;
  static ROUND_HALF_CEIL: Real.RoundingMode;
  static ROUND_HALF_FLOOR: Real.RoundingMode;
}

interface BigNumber extends Real {}

declare namespace BigNumber {
  type Value = Real.Value;
  type RoundingMode = Real.RoundingMode;
  type Instance = Real.Instance;
  type Config = Real.Config;
  type ModuloMode = Real.ModuloMode;
  type Format = Real.Format;
}

export { BigNumber };
export default BigNumber;
