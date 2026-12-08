/* eslint-disable @typescript-eslint/no-require-imports,@typescript-eslint/no-var-requires */
// This must be parsed as JavaScript. See the .cjs exception in craco.config.js.
const BigNumber = require('../../node_modules/bignumber.js/dist/bignumber.cjs');

const BIGNUMBER_ERROR = '[BigNumber Error]';

// bignumber.js 10 throws on invalid input. Taquito still does `new BigNumber(value)` and then
// checks `isNaN()`, including `new BigNumber(gas || '')` in packData. Invalid values become NaN.
function TolerantBigNumber(value, base) {
  if (!(this instanceof TolerantBigNumber)) {
    return new TolerantBigNumber(value, base);
  }

  try {
    const created = base == null ? new BigNumber(value) : new BigNumber(value, base);
    this.s = created.s;
    this.e = created.e;
    this.c = created.c;
  } catch (error) {
    if (!(error instanceof Error) || error.message.indexOf(BIGNUMBER_ERROR) !== 0) {
      throw error;
    }

    const notANumber = new BigNumber(NaN);
    this.s = notANumber.s;
    this.e = notANumber.e;
    this.c = notANumber.c;
  }
}

TolerantBigNumber.prototype = BigNumber.prototype;
Object.setPrototypeOf(TolerantBigNumber, BigNumber);
TolerantBigNumber.BigNumber = TolerantBigNumber;
TolerantBigNumber.default = TolerantBigNumber;

module.exports = TolerantBigNumber;
