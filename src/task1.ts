interface TotalPriceParams {
  price: number;
  discount: number;
  isInstallment: boolean;
  months: number;
}

const totalPrice = ({
  price,
  discount,
  isInstallment,
  months,
}: TotalPriceParams): number => {
  if (isInstallment) {
    return (price - (price * discount) / 100) / months;
  }
  return price - (price * discount) / 100;
};

const price = totalPrice({
  price: 100000,
  discount: 25,
  isInstallment: true,
  months: 12,
});

export { price };
