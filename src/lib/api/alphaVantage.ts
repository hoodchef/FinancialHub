import axios from 'axios';

const API_KEY = process.env.ALPHA_VANTAGE_API_KEY || 'demo';
const BASE_URL = 'https://www.alphavantage.co/query';

export const alphaVantageAPI = {
  async getQuote(symbol: string) {
    try {
      const response = await axios.get(BASE_URL, {
        params: {
          function: 'GLOBAL_QUOTE',
          symbol,
          apikey: API_KEY,
        },
      });
      return response.data['Global Quote'];
    } catch (error) {
      console.error('Error fetching quote:', error);
      throw error;
    }
  },

  async searchSymbols(keywords: string) {
    try {
      const response = await axios.get(BASE_URL, {
        params: {
          function: 'SYMBOL_SEARCH',
          keywords,
          apikey: API_KEY,
        },
      });
      return response.data.bestMatches;
    } catch (error) {
      console.error('Error searching symbols:', error);
      throw error;
    }
  },
};
