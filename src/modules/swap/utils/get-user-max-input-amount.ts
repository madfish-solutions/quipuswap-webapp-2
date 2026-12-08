import { getTokenInputAmountCap } from '@shared/helpers';
import { Optional, Token } from '@shared/types';
import { BigNumber } from 'bignumber.js';

const EMPTY_BALANCE_AMOUNT = 0;

export const getUserMaxInputAmount = (
  inputToken: Token,
  balance: Optional<BigNumber>,
  maxInputAmount: Optional<BigNumber>
) => {
  const inputTokenCap = getTokenInputAmountCap(inputToken);
  const max = BigNumber.minimum(
    BigNumber.maximum(EMPTY_BALANCE_AMOUNT, balance?.minus(inputTokenCap) ?? Infinity),
    maxInputAmount ?? Infinity
  );
  if (!max.isFinite()) {
    return null;
  }

  return max;
};
