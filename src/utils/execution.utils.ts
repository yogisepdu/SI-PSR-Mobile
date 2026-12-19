// src/utils/execution.utils.ts

export function formatNumber(
  value: number | string | null | undefined,
): string {
  const numberValue = Number(value ?? 0);

  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 2,
  }).format(Number.isFinite(numberValue) ? numberValue : 0);
}

export function formatCurrency(
  value: number | string | null | undefined,
): string {
  const numberValue = Number(value ?? 0);

  return `Rp ${new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
  }).format(Number.isFinite(numberValue) ? numberValue : 0)}`;
}

export function parseVolume(value: string): number {
  const normalized = value.trim().replace(",", ".");
  const result = Number(normalized);

  return Number.isFinite(result) ? result : 0;
}

/**
 * Mendukung beberapa bentuk response:
 * response.data.data
 * response.data
 * response langsung
 */
export function unwrapResponse<T>(response: any): T {
  if (response?.data?.data !== undefined) {
    return response.data.data as T;
  }

  if (response?.data !== undefined) {
    return response.data as T;
  }

  return response as T;
}
