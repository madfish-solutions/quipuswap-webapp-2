import { ContractMethodObject, TezosToolkit, Wallet } from '@taquito/taquito';

export const batchOperations = async (tezos: TezosToolkit, operations: Array<ContractMethodObject<Wallet>>) =>
  operations.reduce((batch, operation) => batch.withContractCall(operation), tezos.wallet.batch());
