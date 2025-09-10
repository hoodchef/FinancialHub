// Market Data Service - Aggregates data from multiple free sources
const FINNHUB_KEY = process.env.NEXT_PUBLIC_FINNHUB_KEY || 'ct3b5s9r01qo7t0v4kfgct3b5s9r01qo7t0v4kj0';
const ALPHA_VANTAGE_KEY = process.env.NEXT_PUBLIC_ALPHA_VANTAGE_KEY || 'demo';

export const marketDataAPI = {
  // Get real-time quotes using Finnhub
  async getRealTimeQuote(symbol: string) {
    try {
      const response = await fetch(
        `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${FINNHUB_KEY}`
      );
      const data = await response.json();
      return {
        symbol,
        price: data.c,
        change: data.d,
        changePercent: data.dp,
        high: data.h,
        low: data.l,
        open: data.o,
        previousClose: data.pc,
        timestamp: data.t
      };
    } catch (error) {
      console.error('Error fetching quote:', error);
      return null;
    }
  },

  // Get market indices
  async getMarketIndices() {
    const indices = [
      { symbol: 'SPY', name: 'S&P 500 ETF' },
      { symbol: 'QQQ', name: 'NASDAQ ETF' },
      { symbol: 'DIA', name: 'Dow Jones ETF' },
      { symbol: 'IWM', name: 'Russell 2000 ETF' },
      { symbol: 'VTI', name: 'Total Market ETF' },
      { symbol: 'EFA', name: 'International ETF' }
    ];

    const promises = indices.map(async (index) => {
      const quote = await this.getRealTimeQuote(index.symbol);
      return { ...index, ...quote };
    });

    return Promise.all(promises);
  },

  // Get trending stocks
  async getTrendingStocks() {
    // Popular tech stocks for demonstration
    const trending = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA', 'META', 'TSLA', 'AMD'];
    const promises = trending.map(symbol => this.getRealTimeQuote(symbol));
    return Promise.all(promises);
  },

  // Get crypto prices
  async getCryptoPrices() {
    try {
      const response = await fetch(
        'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,binancecoin,ripple,cardano,solana&vs_currencies=usd&include_24hr_change=true'
      );
      const data = await response.json();
      return Object.entries(data).map(([key, value]: [string, any]) => ({
        symbol: key.toUpperCase(),
        price: value.usd,
        changePercent: value.usd_24h_change
      }));
    } catch (error) {
      console.error('Error fetching crypto:', error);
      return [];
    }
  },

  // Get news from multiple sources
  async getLatestNews() {
    try {
      // Using Finnhub for market news
      const response = await fetch(
        `https://finnhub.io/api/v1/news?category=general&minId=10&token=${FINNHUB_KEY}`
      );
      const data = await response.json();
      return data.slice(0, 10).map((item: any) => ({
        id: item.id,
        headline: item.headline,
        summary: item.summary,
        source: item.source,
        datetime: item.datetime,
        url: item.url,
        image: item.image,
        category: item.category
      }));
    } catch (error) {
      console.error('Error fetching news:', error);
      return [];
    }
  }
};
