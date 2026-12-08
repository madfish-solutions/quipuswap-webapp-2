import { Typed } from '@shared/decorators';
import BigNumber from 'bignumber.js';

export class YouvesStakeDto {
  @Typed()
  id: BigNumber;

  @Typed()
  stake: BigNumber;

  @Typed()
  disc_factor: BigNumber;

  @Typed()
  age_timestamp: string;
}
