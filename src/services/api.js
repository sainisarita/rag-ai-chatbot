const API_BASE_URL = 'http://localhost:3001/api';

class ApiService {
  static async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  static async healthCheck() {
    return this.request('/health');
  }


static async sendMessage(message,sessionId = null) {
  const token = localStorage.getItem('token');
  return this.request('/chat', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json', // ✅ REQUIRED
    },
    body: JSON.stringify({ message,sessionId }),
  });
}

  static async getSessions() {
    const token = localStorage.getItem('token');
    return this.request('/chat/sessions', {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  static async getSessionMessages(sessionId) {
    const token = localStorage.getItem('token');
    return this.request(`/chat/sessions/${sessionId}/messages`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  static async createSession() {
    const token = localStorage.getItem('token');
    return this.request('/chat/sessions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  static async deleteSession(sessionId) {
    const token = localStorage.getItem('token');
    return this.request(`/chat/sessions/${sessionId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  static async initializeData() {
    return this.request('/initialize', {
      method: 'POST',
    });
  }

  static async initializeRetriever() {
    return this.request('/retriever', {
      method: 'POST',
    });
  }

  static async signup(data) {
    return this.request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  static async login(data) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  static async getProfile() {
    const token = localStorage.getItem('token');
    return this.request('/auth/profile', {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}

export default ApiService; 

export const signup = ApiService.signup.bind(ApiService);
export const login = ApiService.login.bind(ApiService);
export const getProfile = ApiService.getProfile.bind(ApiService); 
export const getSessions = ApiService.getSessions.bind(ApiService);
export const getSessionMessages = ApiService.getSessionMessages.bind(ApiService);
export const createSession = ApiService.createSession.bind(ApiService); 
export const deleteSession = ApiService.deleteSession.bind(ApiService); 