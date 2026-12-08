import { createRegisterGlobalConstantOperation, createTransferTicketOperation, WalletProvider } from '@taquito/taquito';
import { TempleWallet, NotConnectedTempleWalletError, TempleDAppPermission } from '@temple-wallet/dapp';

function assertConnected(perm: TempleDAppPermission): asserts perm {
  if (!perm) {
    throw new NotConnectedTempleWalletError();
  }
}

type TempleOperation = Record<string, unknown>;

type TempleParamFormatter = {
  formatParameters: (params: TempleOperation) => TempleOperation;
  removeDefaultParams: (source: TempleOperation, operation: TempleOperation) => TempleOperation;
};

const unsupportedTempleOperation = async () =>
  Promise.reject(new Error('Temple Wallet does not support this operation'));

export class TempleWalletWithPK extends TempleWallet implements WalletProvider {
  async getPK() {
    assertConnected(this.permission);

    return this.permission.publicKey;
  }

  private async mapWalletOperation(
    params: () => Promise<TempleOperation>,
    createOperation: (params: TempleOperation) => Promise<TempleOperation>
  ) {
    const walletParams = await params();
    const formatter = this as unknown as TempleParamFormatter;
    const operation = await createOperation(formatter.formatParameters(walletParams));

    return formatter.removeDefaultParams(walletParams, operation);
  }

  mapTransferTicketParamsToWalletParams = async (params: () => Promise<TempleOperation>) =>
    this.mapWalletOperation(
      params,
      createTransferTicketOperation as unknown as (formatted: TempleOperation) => Promise<TempleOperation>
    );

  mapRegisterGlobalConstantParamsToWalletParams = async (params: () => Promise<TempleOperation>) =>
    this.mapWalletOperation(
      params,
      createRegisterGlobalConstantOperation as unknown as (formatted: TempleOperation) => Promise<TempleOperation>
    );

  mapStakeParamsToWalletParams = unsupportedTempleOperation;

  mapUnstakeParamsToWalletParams = unsupportedTempleOperation;

  mapFinalizeUnstakeParamsToWalletParams = unsupportedTempleOperation;
}
