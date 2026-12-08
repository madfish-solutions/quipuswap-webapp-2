import { TezosToolkit } from '@taquito/taquito';

import { sendBatch } from '@blockchain';
import { QUIPUSWAP_REFERRAL_CODE, DEX_TWO_DEFAULT_BAKER_ADDRESS } from '@config/constants';
import { DEX_TWO_CONTRACT_ADDRESS } from '@config/environment';
import { AmountToken } from '@shared/types';
import { BigNumber } from 'bignumber.js';

export const removeDexTwoLiquidityApi = async (
  tezos: TezosToolkit,
  shares: BigNumber,
  tokensAndAmounts: Array<AmountToken>,
  deadline: string,
  accountPkh: string,
  candidate: string,
  itemId: BigNumber
) => {
  if (!candidate) {
    candidate = DEX_TWO_DEFAULT_BAKER_ADDRESS;
  }

  const dexTwoContract = await tezos.wallet.at(DEX_TWO_CONTRACT_ADDRESS);

  const [tokenA, tokenB] = tokensAndAmounts;

  const dexTwoLiquidityParams = dexTwoContract.methodsObject
    .divest_liquidity({
      pair_id: itemId,
      min_token_a_out: tokenA.amount,
      min_token_b_out: tokenB.amount,
      shares,
      liquidity_receiver: accountPkh,
      candidate,
      deadline,
      referral_code: QUIPUSWAP_REFERRAL_CODE
    })
    .toTransferParams();

  return await sendBatch(tezos, [dexTwoLiquidityParams]);
};
