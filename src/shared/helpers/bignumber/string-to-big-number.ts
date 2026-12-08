import { INFINITY_SIGN } from '@config/constants';
import BigNumber from 'bignumber.js';

export const stringToBigNumber = (value: string): BigNumber =>
  new BigNumber(value.replaceAll(',', '.').replace(INFINITY_SIGN, Infinity.toString()));
