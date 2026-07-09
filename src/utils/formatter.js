const INR_FORMATTER = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const formatPrice = (price) => {
  if (price === null || price === undefined) return "N/A";
  if (price < 0.01) return `₹${price.toFixed(8)}`;
  return INR_FORMATTER.format(price);
};

export const formatMarketCap = (marketCap) => {
  if (marketCap === null || marketCap === undefined) return "N/A";
  if (marketCap >= 1e12) return `${(marketCap / 1e12).toFixed(2)}T`;
  if (marketCap >= 1e9) return `${(marketCap / 1e9).toFixed(2)}B`;
  if (marketCap >= 1e6) return `${(marketCap / 1e6).toFixed(2)}M`;
  return marketCap.toLocaleString("en-IN");
};
