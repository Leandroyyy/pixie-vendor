// ---------------------------------------------------------------------------
// Shared types for the Pixie Vendor PDV app
// ---------------------------------------------------------------------------

export interface PdvAccount {
  name: string;
  prefix: string;
}

export interface Receipt {
  id: number;
  payer: string;
  amountCents: number;
  time: string;
}

