"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.decimal = void 0;
/**
 * Convertir un octet binaire en decimal Example: 11000000 => 192
 * @param binary
 * @returns
 */
const decimal = (binary) => parseInt(binary, 2);
exports.decimal = decimal;
