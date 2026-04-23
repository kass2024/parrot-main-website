import { API } from './api-config';

// API Response Type
export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: Record<string, string[]>;
  pagination?: {
    current_page: number;
    total_pages: number;
    items_per_page: number;
    total_items: number;
    has_next: boolean;
    has_prev: boolean;
  };
}

// API Service Class
class ApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API.getBaseUrl();
  }

  // Generic request method
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = API.getUrl(endpoint);
      const token = this.getAuthToken();

      const defaultHeaders: HeadersInit = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      };

      // For now, we'll skip authentication for testing
      // Later we can add proper session management
      if (token && endpoint !== '/test') {
        // Add session cookie or other auth method
        defaultHeaders['X-Auth-Token'] = token;
      }

      const response = await fetch(url, {
        ...options,
        headers: {
          ...defaultHeaders,
          ...options.headers,
        },
      });

      const data = await response.json();

      // Handle unauthorized responses
      if (response.status === 401) {
        this.clearAuthToken();
        window.location.href = '/admin/login';
        return { success: false, message: 'Session expired. Please login again.' };
      }

      // Handle other HTTP errors
      if (!response.ok) {
        return {
          success: false,
          message: data.message || `HTTP error! status: ${response.status}`,
        };
      }

      return data;
    } catch (error) {
      console.error('API request error:', error);
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Network error occurred',
      };
    }
  }

  // GET request
  async get<T>(endpoint: string, params?: Record<string, any>): Promise<ApiResponse<T>> {
    let url = endpoint;
    
    if (params) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          searchParams.append(key, value.toString());
        }
      });
      url += `?${searchParams.toString()}`;
    }

    return this.request<T>(url);
  }

  // POST request
  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  // PUT request
  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  // DELETE request
  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'DELETE',
    });
  }

  // File upload method
  async uploadFile(endpoint: string, file: File, additionalData?: Record<string, any>): Promise<ApiResponse> {
    const token = this.getAuthToken();
    const formData = new FormData();
    
    formData.append('file', file);
    
    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        formData.append(key, value.toString());
      });
    }

    try {
      const url = API.getUrl(endpoint);
      const headers: HeadersInit = {
        'Accept': 'application/json',
      };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: formData,
      });

      const data = await response.json();

      if (response.status === 401) {
        this.clearAuthToken();
        window.location.href = '/admin/login';
        return { success: false, message: 'Session expired. Please login again.' };
      }

      if (!response.ok) {
        return {
          success: false,
          message: data.message || `HTTP error! status: ${response.status}`,
        };
      }

      return data;
    } catch (error) {
      console.error('File upload error:', error);
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Upload error occurred',
      };
    }
  }

  // Authentication token management
  private getAuthToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('admin_token');
    }
    return null;
  }

  setAuthToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('admin_token', token);
    }
  }

  clearAuthToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_user');
    }
  }

  // Store user data
  setUserData(user: any): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('admin_user', JSON.stringify(user));
    }
  }

  getUserData(): any | null {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('admin_user');
      return userData ? JSON.parse(userData) : null;
    }
    return null;
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.getAuthToken();
  }

  // Logout
  logout(): void {
    this.clearAuthToken();
  }

  // Test method to verify backend connectivity
  async testConnection() {
    return this.get('/test');
  }

  // API Methods for different endpoints
  // Authentication
  async login(credentials: { username: string; password: string; remember?: boolean }) {
    return this.post(API.endpoints.login, credentials);
  }

  async logoutRequest() {
    return this.post(API.endpoints.logout);
  }

  async forgotPassword(email: string) {
    return this.post(API.endpoints.forgotPassword, { email });
  }

  async resetPassword(token: string, password: string, confirmPassword: string) {
    return this.post(`${API.endpoints.resetPassword}?token=${token}`, {
      password,
      confirm_password: confirmPassword,
    });
  }

  // Dashboard
  async getDashboardStats() {
    return this.get(API.endpoints.stats);
  }

  async getProfile() {
    return this.get(API.endpoints.profile);
  }

  async updateProfile(data: any) {
    return this.post(API.endpoints.profile, data);
  }

  async changePassword(data: { current_password: string; new_password: string; confirm_password: string }) {
    return this.post(API.endpoints.changePassword, data);
  }

  async getSettings() {
    return this.get(API.endpoints.dashboardSettings);
  }

  async updateSettings(data: any) {
    return this.post(API.endpoints.dashboardSettings, data);
  }

  // Gallery Management
  async getGallery(params?: { page?: number; search?: string; status?: string }) {
    return this.get(API.endpoints.gallery, params);
  }

  async createGalleryImage(data: any) {
    return this.post(API.endpoints.galleryCreate, data);
  }

  async updateGalleryImage(id: string, data: any) {
    return this.post(API.endpoints.galleryEdit(id), data);
  }

  async deleteGalleryImage(id: string) {
    return this.delete(API.endpoints.galleryDelete(id));
  }

  async toggleGalleryStatus(id: string) {
    return this.post(API.endpoints.galleryToggleStatus(id));
  }

  async reorderGallery(orders: Array<{ id: string; order_index: number }>) {
    return this.post(API.endpoints.galleryReorder, { orders });
  }

  async bulkGalleryAction(action: string, ids: string[]) {
    return this.post(API.endpoints.galleryBulkActions, { action, ids });
  }

  async uploadGalleryImage(file: File, additionalData?: any) {
    return this.uploadFile(API.endpoints.galleryUpload, file, additionalData);
  }

  // Menu Management
  async getMenus() {
    return this.get(API.endpoints.menus);
  }

  async createMenu(data: any) {
    return this.post(API.endpoints.menuCreate, data);
  }

  async updateMenu(id: string, data: any) {
    return this.post(API.endpoints.menuEdit(id), data);
  }

  async deleteMenu(id: string) {
    return this.delete(API.endpoints.menuDelete(id));
  }

  async reorderMenus(orders: Array<{ id: string; order_index: number }>) {
    return this.post(API.endpoints.menuReorder, { orders });
  }

  // Content Management
  async getContent(section?: string) {
    const endpoint = section ? API.endpoints.contentEdit(section) : API.endpoints.content;
    return this.get(endpoint);
  }

  async updateContent(section: string, data: any) {
    return this.post(API.endpoints.contentEdit(section), data);
  }

  // Public API for frontend
  async getPublicMenu() {
    return this.get(API.endpoints.publicMenu);
  }

  async getPublicGallery() {
    return this.get(API.endpoints.publicGallery);
  }

  async getPublicContent(section: string) {
    return this.get(API.endpoints.publicContent(section));
  }

  async getPublicSettings() {
    return this.get(API.endpoints.publicSettings);
  }
}

// Export singleton instance
export const apiService = new ApiService();
