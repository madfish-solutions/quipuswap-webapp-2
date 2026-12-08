import { ContractMethodObject, TezosToolkit, Wallet } from '@taquito/taquito';

import { Standard, Token } from '@shared/types';
import { BigNumber } from 'bignumber.js';

export const allowContractSpendYourTokens = async (
  tezos: TezosToolkit,
  token: Token,
  spender: string,
  amount: BigNumber.Value,
  owner: string
): Promise<ContractMethodObject<Wallet>> => {
  const tokenContract = await tezos.wallet.at(token.contractAddress);

  if (token.type === Standard.Fa12) {
    return tokenContract.methodsObject.approve({ spender, value: amount });
  }

  return tokenContract.methodsObject.update_operators([
    {
      add_operator: {
        owner,
        operator: spender,
        token_id: token.fa2TokenId
      }
    }
  ]);
};
