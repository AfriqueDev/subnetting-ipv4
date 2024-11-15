import { ipToDecimal } from "./ipToDecimal.js";

export const masqueCidrToDecimal = (masqueCidr: number) => {
  const masque = "".padEnd(masqueCidr, "1").padEnd(32, "0").split("");
  let result = Array.from({ length: 4 }, (j, idex) => masque.splice(0, 8))
    .map((o) => o.join(""))
    .join(".");
  return ipToDecimal(result);
};