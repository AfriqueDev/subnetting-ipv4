/**
 * Prend un masque au format cidr => /25(/n<=32) et retourne un boolean
 * @param masque 
 * @returns 
 */
export const isCidr  = (cidr: string): boolean => {
  if (/^[\/](((1|2)?[0-9])|10|(3[0-2]))$/.test(cidr)) return true;
  else return false 
}