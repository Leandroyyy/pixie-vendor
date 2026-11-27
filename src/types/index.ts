// ---------------------------------------------------------------------------
// Shared types for the Pixie Vendor PDV app (Connected to Seller API)
// ---------------------------------------------------------------------------

export interface Readiness {
  ready: boolean;
  missingKeys: boolean;
  missingCertificate: boolean;
  inactiveAccount: boolean;
}

export interface PdvAccount {
  id: string;
  name: string;
}

export interface AccountConfig {
  id: string;
  businessName: string;
  slug: string;
}

export interface Session {
  accessToken: string;
  refreshToken: string;
}

export interface Receipt {
  id: string;
  amountCents: number;
  status: string;
  createdAt: string;
  payerName?: string;
}
