/**
 * Convertir un octet binaire en decimal Example: 11000000 => 192
 * @param binary
 * @returns
 */
export const decimal = (binary: string): number => parseInt(binary, 2);