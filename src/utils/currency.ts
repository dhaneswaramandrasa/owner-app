export const formatIDR = (amount: number): string => {
  return `Rp ${amount.toLocaleString('id-ID')}`;
};

export const formatIDRCompact = (amount: number): string => {
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    return `Rp ${millions.toLocaleString('id-ID')} jt`;
  }
  return formatIDR(amount);
};
