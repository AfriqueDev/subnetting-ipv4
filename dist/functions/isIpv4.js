"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isIpv4 = void 0;
const isIpv4 = (ip) => {
    const REGEX = /^[0-9]{1,3}$/;
    if (ip.split('.').every(o => REGEX.test(o) && +o <= 255))
        return true;
    else
        return false;
};
exports.isIpv4 = isIpv4;
