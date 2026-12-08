import { Optional } from '@shared/types';
import BigNumber from 'bignumber.js';

export const getDollarEquivalent = (value: Optional<BigNumber.Value>, exchangeRate: Optional<BigNumber.Value>) =>
  value && exchangeRate ? new BigNumber(value).times(new BigNumber(exchangeRate)).toFixed() : null;
