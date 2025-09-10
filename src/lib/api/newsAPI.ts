// Using multiple free news sources for financial news
const FINNHUB_KEY = process.env.FINNHUB_API_KEY || 'demo';

export const newsAPI = {
  // Get market news from Finnhub (free tier)
  async getMarketNews() {
    try {
      const response = await fetch(
        `https://finnhub.io/api/v1/news?category=general&token=${FINNHUB_KEY}`
      );
      const data = await response.json();
      return data.slice(0, 20); // Get top 20 news items
    } catch (error) {
      console.error('Error fetching news:', error);
      // Fallback mock data if API fails
      return this.getMockNews();
    }
  },

  // Get company news for major stocks
  async getCompanyNews(symbol: string) {
    const today = new Date();
    const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const from = lastWeek.toISOString().split('T')[0];
    const to = today.toISOString().split('T')[0];
    
    try {
      const response = await fetch(
        `https://finnhub.io/api/v1/company-news?symbol=${symbol}&from=${from}&to=${to}&token=${FINNHUB_KEY}`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching company news:', error);
      return [];
    }
  },

  // Mock news for development/fallback
  getMockNews() {
    return [
      {
        id: 1,
        headline: "Fed Signals Potential Rate Changes as Inflation Data Improves",
        summary: "Federal Reserve officials indicate possible policy shifts in upcoming meetings...",
        source: "Reuters",
        datetime: Date.now() / 1000,
        url: "#",
        category: "economy"
      },
      {
        id: 2,
        headline: "Tech Stocks Rally on Strong Earnings Reports",
        summary: "Major technology companies beat analyst expectations in Q4...",
        source: "Bloomberg",
        datetime: Date.now() / 1000 - 3600,
        url: "#",
        category: "technology"
      },
      {
        id: 3,
        headline: "Oil Prices Surge Amid Middle East Tensions",
        summary: "Crude oil futures jump 3% as geopolitical concerns mount...",
        source: "CNBC",
        datetime: Date.now() / 1000 - 7200,
        url: "#",
        category: "commodities"
      },
      {
        id: 4,
        headline: "Dollar Strengthens Against Major Currencies",
        summary: "USD index reaches three-month high on positive economic data...",
        source: "Financial Times",
        datetime: Date.now() / 1000 - 10800,
        url: "#",
        category: "forex"
      },
      {
        id: 5,
        headline: "Asian Markets Close Mixed as Investors Await Policy Updates",
        summary: "Nikkei up 0.5%, Hang Seng down 0.3% in volatile trading session...",
        source: "WSJ",
        datetime: Date.now() / 1000 - 14400,
        url: "#",
        category: "markets"
      }
    ];
  }
};
