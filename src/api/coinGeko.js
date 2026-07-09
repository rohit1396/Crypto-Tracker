const BASE_URL = "https://api.coingecko.com/api/v3";

export const fetchCryptos = async () => {
    const response = await fetch(`${BASE_URL}/coins/markets?vs_currency=inr&per_page=25&order=market_cap_desc&page=1&sparkline=false&include_tokens=top&locale=en&precision=2&price_change_percentage=24h`);

    if(!response.ok) {
        throw new Error("Failed to fetch cryptos");
    }

    return response.json();
}

export const fetchCoinData = async (id) => {
    const response = await fetch(
      `${BASE_URL}/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch coin data");
    }
    return response.json();
  };
  
  export const fetchChartData = async (id) => {
    const response = await fetch(
      `${BASE_URL}/coins/${id}/market_chart?vs_currency=inr&days=7`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch chart data");
    }
    return response.json();
  };
