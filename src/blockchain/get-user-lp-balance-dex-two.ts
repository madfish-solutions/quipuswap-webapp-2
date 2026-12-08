import { ContractAbstraction, ContractProvider } from '@taquito/taquito';

import { BigMap, LedgerKey, Nullable } from '@shared/types';
import { BigNumber } from 'bignumber.js';

interface StorageDexTwo {
  storage: { ledger: BigMap<LedgerKey, BigNumber> };
}

export const getUserLpBalanceDexTwo = async (
  contractInstance: ContractAbstraction<ContractProvider>,
  accountPkh: string,
  tokenId: BigNumber
): Promise<Nullable<BigNumber>> => {
  const storage = await contractInstance.storage<StorageDexTwo>();

  return (await storage.storage.ledger.get([accountPkh, tokenId])) ?? null;
};
