import type { ParameterSchema } from '@taquito/michelson-encoder';
import { ContractAbstraction, DEFAULT_SMART_CONTRACT_METHOD_NAME } from '@taquito/taquito';

type ContractLike = {
  address: string;
  parameterSchema: ParameterSchema;
  contractMethodFactory: {
    provider: { transfer: (params: unknown) => { send: () => Promise<unknown> } | Promise<unknown> };
  };
  methods?: Record<string, (...args: unknown[]) => LegacyContractMethod>;
};

class LegacyContractMethod {
  constructor(
    private provider: ContractLike['contractMethodFactory']['provider'],
    private address: string,
    private parameterSchema: ParameterSchema,
    private name: string,
    private args: unknown[],
    private isMultipleEntrypoint = true,
    private isAnonymous = false
  ) {}

  async send(params: Record<string, unknown> = {}) {
    const transferParams = this.toTransferParams(params);

    if (this.provider && 'pkh' in this.provider) {
      return (this.provider.transfer(transferParams) as { send: () => Promise<unknown> }).send();
    }

    return this.provider.transfer(transferParams);
  }

  toTransferParams({
    fee,
    gasLimit,
    storageLimit,
    source,
    amount = 0,
    mutez = false
  }: {
    fee?: number;
    gasLimit?: number;
    storageLimit?: number;
    source?: string;
    amount?: number;
    mutez?: boolean;
  } = {}) {
    return {
      to: this.address,
      amount,
      fee,
      mutez,
      source,
      gasLimit,
      storageLimit,
      parameter: {
        entrypoint: this.isMultipleEntrypoint ? this.name : DEFAULT_SMART_CONTRACT_METHOD_NAME,
        value: this.isAnonymous
          ? this.parameterSchema.Encode(this.name, ...this.args)
          : this.parameterSchema.Encode(...this.args)
      }
    };
  }
}

const attachLegacyMethods = (contract: ContractLike, entrypoints: Record<string, unknown>) => {
  const { parameterSchema, contractMethodFactory, address } = contract;
  contract.methods = {};

  const define = (name: string, schema: ParameterSchema, isMultipleEntrypoint: boolean, isAnonymous: boolean) => {
    contract.methods![name] = (...args: unknown[]) =>
      new LegacyContractMethod(
        contractMethodFactory.provider,
        address,
        schema,
        name,
        args,
        isMultipleEntrypoint,
        isAnonymous
      );
  };

  const SchemaCtor = parameterSchema.constructor as new (val: unknown) => ParameterSchema;

  if (parameterSchema.isMultipleEntryPoint) {
    Object.keys(entrypoints).forEach(name => {
      define(name, new SchemaCtor(entrypoints[name]), true, false);
    });

    const generatedSchema = parameterSchema.generateSchema() as { schema?: unknown };
    const schemaKeys =
      generatedSchema.schema && typeof generatedSchema.schema === 'object' ? Object.keys(generatedSchema.schema) : [];

    schemaKeys
      .filter(key => Object.keys(entrypoints).indexOf(key) === -1)
      .forEach(name => define(name, parameterSchema, false, true));

    return;
  }

  define(DEFAULT_SMART_CONTRACT_METHOD_NAME, parameterSchema, false, false);
};

const contractPrototype = ContractAbstraction.prototype as unknown as {
  _initializeMethods: (
    currentContract: ContractLike,
    entrypoints: Record<string, unknown>,
    rpc: unknown,
    readProvider: unknown
  ) => void;
};

const originalInitializeMethods = contractPrototype._initializeMethods;

contractPrototype._initializeMethods = function (currentContract, entrypoints, rpc, readProvider) {
  originalInitializeMethods.call(this, currentContract, entrypoints, rpc, readProvider);
  attachLegacyMethods(this as unknown as ContractLike, entrypoints);
};
