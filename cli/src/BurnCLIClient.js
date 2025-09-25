import axios from 'axios';
import fs from 'fs/promises';
import path from 'path';
import os from 'os';
import { fileURLToPath } from 'url';
import jwtDecode from 'jwt-decode';
import { UNDATEABLE_ENDPOINTS, API_CONFIG } from '../../src/config/undateable-api.js';
import { METRO_AREAS, getMetroByCity, getTopMetrosByPopulation, getSpecialMetros, getFloridaMetros } from '../../config/metro-areas.js';
import { BurnBattlesService } from '../../src/services/BurnBattlesService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class BurnCLIClient {
  constructor() {
    this.configPath = path.join(os.homedir(), '.burn-cli-config.json');
    this.sessionPath = path.join(os.homedir(), '.burn-cli-session.json');
    this.config = null;
    this.session = null;
    this.battleService = new BurnBattlesService();
    this.axios = axios.create(API_CONFIG);
    this.setupInterceptors();
  }

  setupInterceptors() {
    // Request interceptor for auth
    this.axios.interceptors.request.use(async (config) => {
      const session = await this.getSession();
      if (session && session.token) {
        config.headers.Authorization = `Bearer ${session.token}`;
      }
      return config;
    });

    // Response interceptor for token refresh
    this.axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          await this.clearSession();
        }
        return Promise.reject(error);
      }
    );
  }

  async loadConfig() {
    if (this.config) return this.config;
    
    try {
      const configData = await fs.readFile(this.configPath, 'utf8');
      this.config = JSON.parse(configData);
    } catch (error) {
      this.config = this.getDefaultConfig();
      await this.saveConfig();
    }
    return this.config;
  }

  async saveConfig() {
    await fs.writeFile(this.configPath, JSON.stringify(this.config, null, 2));
  }

  getDefaultConfig() {
    return {
      apiUrl: 'https://undateable.me',
      burnApiUrl: 'https://undateable.me/burn-api',
      gameApiUrl: 'http://localhost:3000/api',
      timeout: 10000,
      defaultMetro: null,
      theme: 'default',
      verbose: false,
      autoUpdate: true
    };
  }

  async getSession() {
    if (this.session) return this.session;
    
    try {
      const sessionData = await fs.readFile(this.sessionPath, 'utf8');
      this.session = JSON.parse(sessionData);
      
      // Check if token is expired
      if (this.session.token) {
        const decoded = jwtDecode(this.session.token);
        if (decoded.exp * 1000 < Date.now()) {
          await this.clearSession();
          return null;
        }
      }
    } catch (error) {
      this.session = null;
    }
    return this.session;
  }

  async saveSession(session) {
    this.session = session;
    await fs.writeFile(this.sessionPath, JSON.stringify(session, null, 2));
  }

  async clearSession() {
    this.session = null;
    try {
      await fs.unlink(this.sessionPath);
    } catch (error) {
      // File doesn't exist, ignore
    }
  }

  // Authentication Methods
  async login(username, password, isAdmin = false) {
    try {
      const loginEndpoint = isAdmin ? 
        `${this.config?.apiUrl || 'https://undateable.me'}/api/admin_auth.php` :
        `${this.config?.apiUrl || 'https://undateable.me'}/api/auth.php`;

      const response = await this.axios.post(loginEndpoint, {
        username,
        password,
        action: 'login'
      });

      if (response.data.success) {
        const session = {
          token: response.data.token,
          user: response.data.user,
          loginTime: new Date().toISOString(),
          isAdmin: isAdmin || response.data.user.role === 'admin'
        };

        await this.saveSession(session);
        return response.data.user;
      } else {
        throw new Error(response.data.message || 'Login failed');
      }
    } catch (error) {
      if (error.response) {
        throw new Error(error.response.data?.message || `HTTP ${error.response.status}: ${error.response.statusText}`);
      }
      throw error;
    }
  }

  async logout() {
    await this.clearSession();
  }

  async getCurrentUser() {
    const session = await this.getSession();
    return session?.user || null;
  }

  // Metro Area Methods
  async getMetroAreas(options = {}) {
    if (options.search) {
      return Object.entries(METRO_AREAS)
        .filter(([key, metro]) => 
          metro.name.toLowerCase().includes(options.search.toLowerCase()) ||
          metro.cities.some(city => city.toLowerCase().includes(options.search.toLowerCase()))
        )
        .map(([key, metro]) => ({ key, ...metro }));
    }

    if (options.florida) {
      return getFloridaMetros();
    }

    if (options.top) {
      return getTopMetrosByPopulation(parseInt(options.top));
    }

    return Object.entries(METRO_AREAS).map(([key, metro]) => ({ key, ...metro }));
  }

  // Battle Methods
  async getBattles(metroKey = null) {
    if (metroKey) {
      return this.battleService.getMetroBattles(metroKey);
    }
    return Array.from(this.battleService.battles.values());
  }

  async createBattle(metro1Key, metro2Key, duration) {
    return this.battleService.createBattle(metro1Key, metro2Key, duration);
  }

  async joinBattle(battleId, burnData) {
    const session = await this.getSession();
    if (!session) throw new Error('Must be logged in to join battles');
    
    const user = session.user;
    const userMetro = await this.getUserMetro(user.id);
    
    return this.battleService.submitBurnToBattle(battleId, user.id, burnData, userMetro);
  }

  async getUserMetro(userId) {
    // In a real implementation, this would query the user's profile
    // For now, return a default or let user specify
    return 'new-york'; // Default metro
  }

  // Burn Submission Methods
  async submitBurn(burnData) {
    const session = await this.getSession();
    if (!session) throw new Error('Must be logged in to submit burns');

    try {
      // Submit to undateable.me burn API
      const response = await this.axios.post(UNDATEABLE_ENDPOINTS.burn, {
        title: burnData.title,
        story: burnData.story,
        category: burnData.category,
        metro: burnData.metro,
        user_id: session.user.id
      });

      if (response.data.success) {
        // Calculate game score
        const metro = METRO_AREAS[burnData.metro];
        const score = this.battleService.calculateBurnScore({
          category: burnData.category,
          rating: 8, // Default rating for new burns
          votes_up: 1,
          votes_down: 0,
          evidence_count: burnData.evidence ? burnData.evidence.length : 0
        }, metro);

        return {
          ...response.data,
          score,
          metro: metro.name
        };
      } else {
        throw new Error(response.data.message || 'Burn submission failed');
      }
    } catch (error) {
      if (error.response) {
        throw new Error(error.response.data?.message || `HTTP ${error.response.status}`);
      }
      throw error;
    }
  }

  // Profile Methods
  async searchProfiles(query, options = {}) {
    try {
      const response = await this.axios.get(UNDATEABLE_ENDPOINTS.profiles, {
        params: {
          search: query,
          borough: options.metro,
          limit: options.limit || 10,
          offset: options.offset || 0
        }
      });

      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Search failed');
    }
  }

  async getProfile(profileId) {
    try {
      const response = await this.axios.get(`${UNDATEABLE_ENDPOINTS.profiles}?id=${profileId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Profile not found');
    }
  }

  async rateProfile(profileId, rating, category = null) {
    const session = await this.getSession();
    if (!session) throw new Error('Must be logged in to rate profiles');

    try {
      const response = await this.axios.put(UNDATEABLE_ENDPOINTS.profiles, {
        profile_id: profileId,
        rating: rating,
        category: category,
        user_id: session.user.id
      });

      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Rating failed');
    }
  }

  async createProfile(profileData) {
    const session = await this.getSession();
    if (!session) throw new Error('Must be logged in to create profiles');

    try {
      const response = await this.axios.post(UNDATEABLE_ENDPOINTS.profiles, {
        ...profileData,
        reporter_id: session.user.id
      });

      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Profile creation failed');
    }
  }

  // Analytics Methods
  async getAnalytics(endpoint = 'summary') {
    try {
      const response = await this.axios.get(`${UNDATEABLE_ENDPOINTS.analytics}?endpoint=${endpoint}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Analytics request failed');
    }
  }

  async getPlatformSummary() {
    return this.getAnalytics('summary');
  }

  async getBoroughStats() {
    return this.getAnalytics('boroughs');
  }

  async getTrends() {
    return this.getAnalytics('trends');
  }

  async getRatingDistribution() {
    return this.getAnalytics('ratings');
  }

  // Admin Methods
  async getUsers(page = 1, limit = 20) {
    const session = await this.getSession();
    if (!session || !session.isAdmin) {
      throw new Error('Admin access required');
    }

    try {
      const response = await this.axios.get(`${this.config.apiUrl}/api/admin/users.php`, {
        params: { page, limit }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch users');
    }
  }

  async banUser(userId, reason) {
    const session = await this.getSession();
    if (!session || !session.isAdmin) {
      throw new Error('Admin access required');
    }

    try {
      const response = await this.axios.post(`${this.config.apiUrl}/api/admin/ban.php`, {
        user_id: userId,
        reason: reason,
        admin_id: session.user.id
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Ban failed');
    }
  }

  async deleteProfile(profileId, reason) {
    const session = await this.getSession();
    if (!session || !session.isAdmin) {
      throw new Error('Admin access required');
    }

    try {
      const response = await this.axios.delete(`${UNDATEABLE_ENDPOINTS.profiles}/${profileId}`, {
        data: { reason, admin_id: session.user.id }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Profile deletion failed');
    }
  }

  // Configuration Methods
  async setConfig(key, value) {
    const config = await this.loadConfig();
    config[key] = value;
    await this.saveConfig();
    return config;
  }

  async getConfig(key) {
    const config = await this.loadConfig();
    return key ? config[key] : config;
  }

  async resetConfig() {
    this.config = this.getDefaultConfig();
    await this.saveConfig();
    return this.config;
  }

  // Utility Methods
  async checkConnection() {
    try {
      const response = await this.axios.get(`${this.config?.apiUrl || 'https://undateable.me'}/api/health.php`, {
        timeout: 5000
      });
      return response.status === 200;
    } catch (error) {
      return false;
    }
  }

  async getCSRFToken() {
    try {
      const response = await this.axios.get(UNDATEABLE_ENDPOINTS.csrfToken);
      return response.data.token;
    } catch (error) {
      throw new Error('Failed to get CSRF token');
    }
  }
}