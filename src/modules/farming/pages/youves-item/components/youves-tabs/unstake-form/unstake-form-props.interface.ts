import { FormEvent } from 'react';

import { Nullable, Token } from '@shared/types';
import { BigNumber } from 'bignumber.js';

export interface UnstakeFormProps {
  inputAmount: string;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
  disabled: boolean;
  isSubmitting: boolean;
  balance: Nullable<BigNumber>;
  tokens: Token[];
}
