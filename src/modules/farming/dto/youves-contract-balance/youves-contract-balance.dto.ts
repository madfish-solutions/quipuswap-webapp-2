import { Typed } from '@shared/decorators';
import BigNumber from 'bignumber.js';

export class YouvesContractBalanceDto {
  @Typed({ type: BigNumber })
  balance: BigNumber;
}
