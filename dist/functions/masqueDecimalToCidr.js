"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.masqueDecimalToCidr = void 0;
//error
const ipToBynary_js_1 = require("./ipToBynary.js");
const masqueDecimalToCidr = (masqueDecimal) => {
    return (0, ipToBynary_js_1.ipToBynary)(masqueDecimal).replace(/[\.0]/g, "").length;
};
exports.masqueDecimalToCidr = masqueDecimalToCidr;
