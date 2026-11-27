// ---------------------------------------------------------------------------
// helpers — formatação de moeda, tempo e utilitários
// ---------------------------------------------------------------------------

/** Formata um número como moeda BRL */
export const BRL = (n: number): string =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** Converte centavos para BRL formatado */
export const centsToBRL = (cents: number): string => BRL(cents / 100);

/** Retorna a hora atual como HH:MM */
export const nowHM = (): string => timeHM(new Date());

/** Retorna a hora de uma data como HH:MM */
export const timeHM = (date: string | Date): string =>
  new Date(date).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

/** Retorna a data de hoje por extenso, ex: "Quarta-feira, 20 de agosto" */
export const todayLong = (): string =>
  new Date()
    .toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
    })
    .replace(/^\w/, (c) => c.toUpperCase());

/** Normalização do campo "loja" (Fase 1.1 do plano v3). */
export function normalizeSlug(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Nomes fictícios de pagadores para mock */
export const payerNames = [
  "Marina S.",
  "João P.",
  "Fernanda A.",
  "Lucas M.",
  "Beatriz C.",
  "Rafael T.",
  "Camila R.",
  "Diego F.",
  "Aline V.",
  "Pedro H.",
];
