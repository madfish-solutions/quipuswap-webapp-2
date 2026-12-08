import { PERCENTAGE_100 } from '@config/constants';
import { BigNumber } from 'bignumber.js';

export const getPercentageFromNumber = (amount: BigNumber, percent: BigNumber) =>
  amount.dividedBy(PERCENTAGE_100).multipliedBy(percent);
