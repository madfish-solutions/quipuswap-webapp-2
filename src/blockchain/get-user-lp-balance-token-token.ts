import { ContractAbstraction, ContractProvider } from '@taquito/taquito';

import { BigMap, LedgerKey, Nullable } from '@shared/types';
import { BigNumber } from 'bignumber.js';

interface StorageTokenToken {
  storage: { ledger: BigMap<LedgerKey, { balance: BigNumber }> };
}

export const getUserLpBalanceTokenToken = async (
  contractInstance: ContractAbstraction<ContractProvider>,
  accountPkh: string,
  tokenId: BigNumber
): Promise<Nullable<BigNumber>> => {
  const storage = await contractInstance.storage<StorageTokenToken>();
  const balance = await storage.storage.ledger.get([accountPkh, tokenId]);

  return balance?.balance ?? null;
};
