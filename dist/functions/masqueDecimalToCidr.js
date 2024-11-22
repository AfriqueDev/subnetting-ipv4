"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.masqueDecimalToCidr = void 0;
//error
const ipToBynary_js_1 = require("./ipToBynary.js");
const isMasque_js_1 = require("./isMasque.js");
const masqueDecimalToCidr = (masqueDecimal) => {
    if (((0, isMasque_js_1.isMasque)(masqueDecimal))) {
        return (0, ipToBynary_js_1.ipToBynary)(masqueDecimal).replace(/[\.0]/g, "").length;
    }
    else
        return false;
};
exports.masqueDecimalToCidr = masqueDecimalToCidr;
