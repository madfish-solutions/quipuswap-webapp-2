import { FoundDex } from '@quipuswap/sdk';
import { TezosToolkit } from '@taquito/taquito';

import { SECONDS_IN_MINUTE } from '@config/constants';
import { batchOperations } from '@shared/dapp';
import { getBlockchainTimestamp, increaseByPercentage, toAtomic } from '@shared/helpers';
import { Token } from '@shared/types';
import BigNumber from 'bignumber.js';

import { getTokensResetAndUpdateOperators } from '../../helpers';

export const addLiquidityTokenToToken = async (
  tezos: TezosToolkit,
  accountPkh: string,
  dex: FoundDex,
  id: BigNumber,
  tokenAInput: string,
  tokenA: Token,
  tokenB: Token,
  totalSupply: BigNumber,
  tokenAPool: BigNumber,
  tokenBPool: BigNumber,
  transactionDuration: BigNumber,
  slippagePercentage: BigNumber
) => {
  const transactionDurationInSeconds = transactionDuration
    .multipliedBy(SECONDS_IN_MINUTE)
    .integerValue(BigNumber.ROUND_DOWN)
    .toNumber();
  const transactionDeadline = (await getBlockchainTimestamp(tezos, transactionDurationInSeconds)).toString();

  const { address: dexAddress } = dex.contract;

  const tokenAAmount = new BigNumber(tokenAInput);
  const atomicTokenAInputAmount = toAtomic(tokenAAmount, tokenA);

  const shares = atomicTokenAInputAmount.multipliedBy(totalSupply).dividedToIntegerBy(tokenAPool);
  const bTokemAtom = shares.multipliedBy(tokenBPool).dividedBy(totalSupply).integerValue(BigNumber.ROUND_UP);

  const withSlippageA = increaseByPercentage(atomicTokenAInputAmount, slippagePercentage).integerValue(
    BigNumber.ROUND_DOWN
  );
  const withSlippageB = increaseByPercentage(bTokemAtom, slippagePercentage).integerValue(BigNumber.ROUND_DOWN);

  const [tokenAUpdateOperator, tokenBUpdateOperator, tokenAResetOperator, tokenBResetOperator] =
    await getTokensResetAndUpdateOperators(
      tezos,
      tokenA,
      tokenB,
      dexAddress,
      accountPkh,
      atomicTokenAInputAmount,
      bTokemAtom
    );
  const investParams = dex.contract.methodsObject.invest({
    pair_id: id,
    shares,
    token_a_in: withSlippageA,
    token_b_in: withSlippageB,
    deadline: transactionDeadline
  });

  return await (
    await batchOperations(tezos, [
      tokenAResetOperator,
      tokenBResetOperator,
      tokenAUpdateOperator,
      tokenBUpdateOperator,
      investParams
    ])
  ).send();
};
