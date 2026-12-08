import { Undefined } from '@shared/types';
import { BigNumber } from 'bignumber.js';

import { checker } from '../model-builder/mapper/checker';

export const bigNumberMapper = (arg: unknown, optional: Undefined<boolean>, nullable: Undefined<boolean>) => {
  if (checker(arg, optional, nullable)) {
    return arg;
  }

  let result: BigNumber;

  try {
    result = new BigNumber(arg as BigNumber.Value);
  } catch {
    return new BigNumber(Number.MAX_SAFE_INTEGER);
  }

  if (!result.isFinite()) {
    return new BigNumber(Number.MAX_SAFE_INTEGER);
  }

  return result;
};
