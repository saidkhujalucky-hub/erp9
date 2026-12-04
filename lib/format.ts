export const formatMoney = (amount: number) =>
  `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;

export const formatDate = (date: string) => date.split("-").reverse().join(".");
