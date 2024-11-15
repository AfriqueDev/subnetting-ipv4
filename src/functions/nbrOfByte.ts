export const nbrofByte = (host: number) => {
  let byte: number = 0;
  do byte++;
  while (2 ** byte < host);
  return byte;
};