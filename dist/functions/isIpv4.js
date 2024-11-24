"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isIpv4 = void 0;
const isIpv4 = (ip) => {
    const REGEX = /^([1-9]{1,3}|[0])$/;
    if (ip.split(".").every((o) => REGEX.test(o) && +o <= 255) &&
        ip.split(".").length == 4)
        return true;
    return false;
};
exports.isIpv4 = isIpv4;
