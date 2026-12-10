import { Typed } from '@shared/decorators';
import type { Nullable } from '@shared/types';
import BigNumber from 'bignumber.js';

export class ThreeRouteHopDto {
  @Typed()
  dexId: BigNumber;

  @Typed()
  code: BigNumber;

  @Typed()
  tokenInAmount: BigNumber;

  @Typed()
  tradingBalanceAmount: BigNumber;

  @Typed({ type: String, nullable: true })
  params: Nullable<string>;
}
