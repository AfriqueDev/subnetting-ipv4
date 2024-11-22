/**
 * Prend un masque en decimal et retourne un boolean s'il est conforme ou non 
 * @param masque 
 * @returns 
 */
export const isMasque = (masque: string): boolean => {
  //Cette fonction accepte ce masque 0.0.0.0 et
  //refuse ce masque 255.255.255.255 valeur max => 255.255.255.254
  //En réseau une connexion point à point  ce fait avec un masque /30 => 255.255.255.240 

  let test: boolean = false;
  if (!check(masque)) return false;

  const tabmasque = masque.split(".").map((octet) => Number(octet));
  const [octet1, octet2, octet3, octet4] = tabmasque;

  if (octet1 != 255 && tabmasque.splice(1).every((octet) => octet == 0))
    test = true;
  else if(octet1 == 255 && tabmasque.every(o => o == 0) || (octet1 == 255 && octet2 != 255) && tabmasque.slice(2).every(o => o==0)) return true

  else if (
    (octet2 != 255 &&
      octet1 == 255 &&
      tabmasque.slice(0, 2).every((octet) => octet == 0)) ||
    (tabmasque.slice(0, 2).every((octet) => octet == 255) &&
      tabmasque.slice(0, 2).every((octet) => octet == 0)) ||
    (tabmasque.slice(0, 2).every((octet) => octet == 255) &&
      octet3 != 255 &&
      octet4 == 0)
  )
    test = true;
  else if (
    (octet3 != 255 &&
      tabmasque.slice(0, 2).every((octect) => octect == 255) &&
      octet4 == 0) ||
    (tabmasque.slice(0, 3).every((o) => o == 255) && octet4 != 255)
  )
    test = true;

  return test;
};

export const check = (masque: string): boolean => {
  const MASQUE = ["0", "128", "192", "224", "240", "248", "252", "254", "255"];
  const tabOctet = masque
    .split(".")
    .filter((o) => o != "")
  if (
    tabOctet.every((o) => MASQUE.includes(o)) &&
    tabOctet.length == 4 &&
    tabOctet.map(o => Number(0)).every((o) => !isNaN(o))
  ) {
    return true;
  } else return false;
};
