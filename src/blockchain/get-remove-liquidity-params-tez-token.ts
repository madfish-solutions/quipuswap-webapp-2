import { ContractAbstraction, Wallet } from '@taquito/taquito';

import { BigNumber } from 'bignumber.js';

export const getRemoveLiquidityParamsTezToken = (
  contract: ContractAbstraction<Wallet>,
  amountA: BigNumber,
  amountB: BigNumber,
  shares: BigNumber
) => {
  return contract.methodsObject.divestLiquidity({ min_tez: amountB, min_tokens: amountA, shares }).toTransferParams();
};
