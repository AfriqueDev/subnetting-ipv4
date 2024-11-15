"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nbrofByte = void 0;
const nbrofByte = (host) => {
    let byte = 0;
    do
        byte++;
    while (2 ** byte < host);
    return byte;
};
exports.nbrofByte = nbrofByte;
