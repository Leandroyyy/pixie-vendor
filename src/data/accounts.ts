// ---------------------------------------------------------------------------
// Mock PDV accounts — mirrors the PDVs created in the owner's panel
// ---------------------------------------------------------------------------

import type { PdvAccount } from "../types";

export const PDV_ACCOUNTS: Record<string, PdvAccount> = {
  "482913": { name: "Caixa Balcão", prefix: "CXB" },
  "119274": { name: "Loja Shopping Sul", prefix: "LSS" },
};
