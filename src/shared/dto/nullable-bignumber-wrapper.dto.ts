import { Typed } from '@shared/decorators';
import type { Nullable } from '@shared/types';
import BigNumber from 'bignumber.js';

export class NullableBigNumberWrapperDto {
  @Typed({ type: BigNumber, nullable: true })
  value: Nullable<BigNumber>;
}
