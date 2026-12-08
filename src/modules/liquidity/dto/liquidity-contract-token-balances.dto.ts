import { Typed } from '@shared/decorators';
import BigNumber from 'bignumber.js';

export class LiquidityContractTokenBalancesDto {
  @Typed()
  tokenXBalance: BigNumber;

  @Typed()
  tokenYBalance: BigNumber;
}
