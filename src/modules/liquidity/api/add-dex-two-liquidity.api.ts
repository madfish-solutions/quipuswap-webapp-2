import { TezosToolkit } from '@taquito/taquito';

import { withApproveApiForManyTokens } from '@blockchain';
import { QUIPUSWAP_REFERRAL_CODE, DEX_TWO_DEFAULT_BAKER_ADDRESS } from '@config/constants';
import { DEX_TWO_CONTRACT_ADDRESS } from '@config/environment';
import { isGreaterThanZero } from '@shared/helpers';
import { AmountToken } from '@shared/types';
import { BigNumber } from 'bignumber.js';

import { getTezValue } from '../helpers/get-tez-value';

export const addDexTwoLiquidityApi = async (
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

  const tezValue = getTezValue(tokensAndAmounts);

  const [tokenA, tokenB] = tokensAndAmounts;

  const dexTwoLiquidityParams = dexTwoContract.methodsObject
    .invest_liquidity({
      pair_id: itemId,
      token_a_in: tokenA.amount,
      token_b_in: tokenB.amount,
      shares,
      shares_receiver: accountPkh,
      candidate,
      deadline,
      referral_code: QUIPUSWAP_REFERRAL_CODE
    })
    .toTransferParams({ mutez: true, amount: tezValue.toNumber() });

  const cleanedTokensAmount = tokensAndAmounts.filter(({ amount }) => isGreaterThanZero(amount));

  return await withApproveApiForManyTokens(tezos, DEX_TWO_CONTRACT_ADDRESS, cleanedTokensAmount, accountPkh, [
    dexTwoLiquidityParams
  ]);
};
