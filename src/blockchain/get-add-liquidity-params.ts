import { ContractAbstraction, Wallet } from '@taquito/taquito';

import { DUMMY_BAKER } from '@config/bakers';
import { LiquidityTokenInfo } from '@modules/liquidity/interfaces';
import { isTezosToken } from '@shared/helpers';
import { BigNumber } from 'bignumber.js';

export const getAddLiquidityParams = async (
  accountPkh: string,
  dexTwoContract: ContractAbstraction<Wallet>,
  dexTwoId: BigNumber,
  amounts: { amountA: BigNumber; amountB: BigNumber; shares: BigNumber },
  deadline: string,
  tokensInfo: Array<LiquidityTokenInfo>
) => {
  const addLiqParams = dexTwoContract.methodsObject.invest_liquidity({
    pair_id: dexTwoId,
    token_a_in: amounts.amountA,
    token_b_in: amounts.amountB,
    shares: amounts.shares,
    shares_receiver: accountPkh,
    candidate: DUMMY_BAKER,
    deadline,
    referral_code: null
  });

  const params = tokensInfo.some(({ token }) => isTezosToken(token))
    ? {
        mutez: true,
        amount: amounts.amountB.toNumber()
      }
    : undefined;

  return addLiqParams.toTransferParams(params);
};
