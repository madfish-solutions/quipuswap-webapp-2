import { Nullable, Optional } from '@shared/types';
import { BigNumber } from 'bignumber.js';

import { isExist } from '../type-checks';

export const multipliedIfPossible = (
  first: Optional<BigNumber.Value>,
  second: Optional<BigNumber.Value>
): Nullable<BigNumber> => {
  if (isExist(first) && isExist(second)) {
    return new BigNumber(first).multipliedBy(second);
  }

  return null;
};
