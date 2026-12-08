import { Nullable, Token } from '@shared/types';
import { BigNumber } from 'bignumber.js';

export interface StakeFormProps {
  inputAmount: string;
  handleSubmit: () => void;
  handleInputAmountChange: (value: string) => void;
  disabled: boolean;
  isSubmitting: boolean;
  inputAmountError?: string;
  balance: Nullable<BigNumber>;
  investHref: string;
  tokens: Token[];
}
