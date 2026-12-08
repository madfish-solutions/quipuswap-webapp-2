import { EMPTY_POOL_AMOUNT } from '@config/constants';
import { isNull } from '@shared/helpers';
import { Nullable } from '@shared/types';
import BigNumber from 'bignumber.js';

export const checkIsPoolEmpty = (tokenPool: Nullable<BigNumber>) =>
  isNull(tokenPool) || tokenPool.eq(EMPTY_POOL_AMOUNT);
