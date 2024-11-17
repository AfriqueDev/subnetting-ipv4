"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ipToDecimal = void 0;
const decimal_js_1 = require("./decimal.js");
/**
 *Fonctin qui convertir une adresse ip au format binaire en decimal Example: 11000000.10101000.00000000.00000001 => 192.168.0.1
 * @param masqueBynary
 * @returns
 */
const ipToDecimal = (masqueBynary) => {
    const REGEX = /^((0|1){8}[\.]){2}(0|1){8}[\.](0|1){8}$/;
    if (REGEX.test(masqueBynary)) {
        return masqueBynary
            .split(".")
            .map((octet) => (0, decimal_js_1.decimal)(octet))
            .join(".");
    }
    else
        return false;
};
exports.ipToDecimal = ipToDecimal;
