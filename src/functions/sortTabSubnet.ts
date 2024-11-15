export const sortSubnetVlsm = (subnet: { name: string; host: number }[]) =>
  subnet.sort((a, b) => (a.host < b.host ? 1 : -1));