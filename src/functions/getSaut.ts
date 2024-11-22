//refactori
export function getSaut(masq: number): number {
  const sheet = [128, 64, 32, 16, 8, 4, 2, 1];
  let tmpMasque: number = masq;
  while (true) {
    if (tmpMasque > 8) tmpMasque -= 8;
    else break;
  }
  return sheet[tmpMasque - 1];
}

        const afriqueCentral = ''