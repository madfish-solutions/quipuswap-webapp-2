import { FoundDex } from '@quipuswap/sdk';
import { TezosToolkit } from '@taquito/taquito';

import { LP_TOKEN_DECIMALS, SECONDS_IN_MINUTE } from '@config/constants';
import { decreaseByPercentage, getBlockchainTimestamp, toAtomic } from '@shared/helpers';
import { Token } from '@shared/types';
import BigNumber from 'bignumber.js';

import { getOrderedTokensAmounts } from '../../helpers';

export const removeLiquidityTokenToToken = async (
  tezos: TezosToolkit,
  dex: FoundDex,
  id: BigNumber,
  lpTokenInput: string,
  tokenAOutput: string,
  tokenBOutput: string,
  tokenA: Token,
  tokenB: Token,
  transactionDuration: BigNumber,
  slippagePercentage: BigNumber
) => {
  const transactionDurationInSeconds = transactionDuration
    .multipliedBy(SECONDS_IN_MINUTE)
    .integerValue(BigNumber.ROUND_DOWN)
    .toNumber();
  const transactionDeadline = (await getBlockchainTimestamp(tezos, transactionDurationInSeconds)).toString();

  const lpTokenBN = new BigNumber(lpTokenInput);
  const tokenAOutputBN = new BigNumber(tokenAOutput);
  const tokenBOutputBN = new BigNumber(tokenBOutput);

  // TODO: atomicLPTokenShares - is Shares neccessary?
  const atomicLPTokenShares = toAtomic(lpTokenBN, LP_TOKEN_DECIMALS).integerValue(BigNumber.ROUND_UP);
  const atomicTokenAOutput = toAtomic(tokenAOutputBN, tokenA);
  const atomicTokenBOutput = toAtomic(tokenBOutputBN, tokenB);

  const withSlippageA = decreaseByPercentage(atomicTokenAOutput, slippagePercentage).integerValue(BigNumber.ROUND_DOWN);
  const withSlippageB = decreaseByPercentage(atomicTokenBOutput, slippagePercentage).integerValue(BigNumber.ROUND_DOWN);

  const { orderedAmountA, orderedAmountB } = getOrderedTokensAmounts(tokenA, tokenB, withSlippageA, withSlippageB);

  return dex.contract.methodsObject
    .divest({
      pair_id: id,
      min_token_a_out: orderedAmountA,
      min_token_b_out: orderedAmountB,
      shares: atomicLPTokenShares,
      deadline: transactionDeadline
    })
    .send();
};
