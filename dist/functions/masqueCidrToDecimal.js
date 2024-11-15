"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.masqueCidrToDecimal = void 0;
const ipToDecimal_js_1 = require("./ipToDecimal.js");
const masqueCidrToDecimal = (masqueCidr) => {
    const masque = "".padEnd(masqueCidr, "1").padEnd(32, "0").split("");
    let result = Array.from({ length: 4 }, (j, idex) => masque.splice(0, 8))
        .map((o) => o.join(""))
        .join(".");
    return (0, ipToDecimal_js_1.ipToDecimal)(result);
};
exports.masqueCidrToDecimal = masqueCidrToDecimal;
