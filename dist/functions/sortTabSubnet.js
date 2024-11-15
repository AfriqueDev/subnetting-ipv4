"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sortSubnetVlsm = void 0;
const sortSubnetVlsm = (subnet) => subnet.sort((a, b) => (a.host < b.host ? 1 : -1));
exports.sortSubnetVlsm = sortSubnetVlsm;
