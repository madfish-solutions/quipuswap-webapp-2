import { ContractAbstraction, Wallet } from '@taquito/taquito';

import { BigNumber } from 'bignumber.js';

export const getRemoveLiquidityParamsTokenToken = (
  contract: ContractAbstraction<Wallet>,
  amountA: BigNumber,
  amountB: BigNumber,
  shares: BigNumber,
  transactionDeadline: string,
  id: BigNumber
) => {
  return contract.methodsObject
    .divest({
      pair_id: id,
      min_token_a_out: amountA,
      min_token_b_out: amountB,
      shares,
      deadline: transactionDeadline
    })
    .toTransferParams();
};
