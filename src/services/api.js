/**
 * Centralized API client service for future Node.js / Express.js backend integration.
 * In production or with a backend running, baseURL can point to import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

class ApiService {
  constructor(baseUrl = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
      ...options.headers,
    };

    try {
      // Prepared for actual backend requests:
      // const response = await fetch(url, { ...options, headers });
      // if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
      // return await response.json();

      // Mock delay / response for frontend prototype:
      return { success: true, message: 'Backend connected successfully', endpoint };
    } catch (error) {
      console.error(`API Error on ${endpoint}:`, error);
      throw error;
    }
  }

  // --- Funding & Calculations ---
  async calculateFees(amount, category) {
    return this.request('/funding/calculate-fees', {
      method: 'POST',
      body: JSON.stringify({ amount, category }),
    });
  }

  async submitApplication(applicationData) {
    return this.request('/funding/apply', {
      method: 'POST',
      body: JSON.stringify(applicationData),
    });
  }

  // --- Opportunities & Investor APIs ---
  async getOpportunities(filter = {}) {
    return this.request('/investors/opportunities', {
      method: 'GET',
      params: filter,
    });
  }

  async registerInvestor(investorData) {
    return this.request('/investors/register', {
      method: 'POST',
      body: JSON.stringify(investorData),
    });
  }

  // --- FAQs & Articles ---
  async getFaqs() {
    return this.request('/content/faqs');
  }

  async getArticles() {
    return this.request('/content/articles');
  }
}

export const apiService = new ApiService();
export default apiService;
