import { DEFAULT_TOKEN_ID } from '@config/constants';
import { getInvertedValue, isEqual } from '@shared/helpers';
import BigNumber from 'bignumber.js';

export const convertPrice = (actualPrice: BigNumber, activeTokenIndex: number) =>
  isEqual(DEFAULT_TOKEN_ID, activeTokenIndex) ? actualPrice : getInvertedValue(actualPrice);
