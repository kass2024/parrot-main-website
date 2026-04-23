// API Configuration for future PHP backend integration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

// API endpoints configuration
export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password'
  },
  
  // User endpoints
  USER: {
    PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/update',
    APPLICATIONS: '/user/applications',
    PAYMENTS: '/user/payments'
  },
  
  // Services endpoints
  SERVICES: {
    LIST: '/services',
    DETAIL: (id: string) => `/services/${id}`,
    APPLY: '/services/apply'
  },
  
  // Universities endpoints
  UNIVERSITIES: {
    LIST: '/universities',
    DETAIL: (id: string) => `/universities/${id}`,
    PARTNERS: '/universities/partners'
  },
  
  // Scholarships endpoints
  SCHOLARSHIPS: {
    LIST: '/scholarships',
    DETAIL: (id: string) => `/scholarships/${id}`,
    APPLY: '/scholarships/apply'
  },
  
  // Courses endpoints
  COURSES: {
    LIST: '/courses',
    DETAIL: (id: string) => `/courses/${id}`,
    ENROLL: '/courses/enroll'
  },
  
  // Applications endpoints
  APPLICATIONS: {
    LIST: '/applications',
    CREATE: '/applications/create',
    DETAIL: (id: string) => `/applications/${id}`,
    UPDATE: (id: string) => `/applications/${id}/update`,
    DELETE: (id: string) => `/applications/${id}/delete`
  },
  
  // Payments endpoints
  PAYMENTS: {
    PROCESS: '/payments/process',
    VERIFY: '/payments/verify',
    HISTORY: '/payments/history',
    METHODS: '/payments/methods'
  },
  
  // Contact endpoints
  CONTACT: {
    SEND: '/contact/send',
    INQUIRIES: '/contact/inquiries'
  },
  
  // News endpoints
  NEWS: {
    LIST: '/news',
    DETAIL: (id: string) => `/news/${id}`,
    LATEST: '/news/latest'
  },
  
  // Countries endpoints
  COUNTRIES: {
    LIST: '/countries',
    STUDY_INFO: (country: string) => `/countries/${country}/study-info`
  }
};

// API client class
class ApiClient {
  private baseURL: string;
  private defaultHeaders: Record<string, string>;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
  }

  private getAuthHeaders(): Record<string, string> {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      if (token) {
        return {
          'Authorization': `Bearer ${token}`,
        };
      }
    }
    return {};
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const headers = {
      ...this.defaultHeaders,
      ...this.getAuthHeaders(),
      ...options.headers,
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (!response.ok) {
        // Handle different error statuses
        if (response.status === 401) {
          // Unauthorized - redirect to login
          if (typeof window !== 'undefined') {
            localStorage.removeItem('auth_token');
            window.location.href = '/login';
          }
        }
        
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // GET request
  async get<T>(endpoint: string, params?: Record<string, any>): Promise<T> {
    const url = params ? `${endpoint}?${new URLSearchParams(params)}` : endpoint;
    return this.request<T>(url, { method: 'GET' });
  }

  // POST request
  async post<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  // PUT request
  async put<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  // DELETE request
  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  // File upload
  async upload<T>(endpoint: string, formData: FormData): Promise<T> {
    const headers = {
      ...this.getAuthHeaders(),
      // Don't set Content-Type for FormData - browser will set it with boundary
    };

    return this.request<T>(endpoint, {
      method: 'POST',
      body: formData,
      headers,
    });
  }
}

// Create API client instance
export const apiClient = new ApiClient(API_BASE_URL);

// Specific API service functions
export const authService = {
  login: (credentials: { email: string; password: string }) =>
    apiClient.post(API_ENDPOINTS.AUTH.LOGIN, credentials),
  
  register: (userData: any) =>
    apiClient.post(API_ENDPOINTS.AUTH.REGISTER, userData),
  
  logout: () =>
    apiClient.post(API_ENDPOINTS.AUTH.LOGOUT),
  
  forgotPassword: (email: string) =>
    apiClient.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email }),
  
  resetPassword: (token: string, password: string) =>
    apiClient.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, { token, password }),
};

export const userService = {
  getProfile: () =>
    apiClient.get(API_ENDPOINTS.USER.PROFILE),
  
  updateProfile: (data: any) =>
    apiClient.put(API_ENDPOINTS.USER.UPDATE_PROFILE, data),
  
  getApplications: () =>
    apiClient.get(API_ENDPOINTS.USER.APPLICATIONS),
  
  getPayments: () =>
    apiClient.get(API_ENDPOINTS.USER.PAYMENTS),
};

export const servicesService = {
  getList: (params?: any) =>
    apiClient.get(API_ENDPOINTS.SERVICES.LIST, params),
  
  getDetail: (id: string) =>
    apiClient.get(API_ENDPOINTS.SERVICES.DETAIL(id)),
  
  apply: (data: any) =>
    apiClient.post(API_ENDPOINTS.SERVICES.APPLY, data),
};

export const universitiesService = {
  getList: (params?: any) =>
    apiClient.get(API_ENDPOINTS.UNIVERSITIES.LIST, params),
  
  getDetail: (id: string) =>
    apiClient.get(API_ENDPOINTS.UNIVERSITIES.DETAIL(id)),
  
  getPartners: () =>
    apiClient.get(API_ENDPOINTS.UNIVERSITIES.PARTNERS),
};

export const scholarshipsService = {
  getList: (params?: any) =>
    apiClient.get(API_ENDPOINTS.SCHOLARSHIPS.LIST, params),
  
  getDetail: (id: string) =>
    apiClient.get(API_ENDPOINTS.SCHOLARSHIPS.DETAIL(id)),
  
  apply: (data: any) =>
    apiClient.post(API_ENDPOINTS.SCHOLARSHIPS.APPLY, data),
};

export const coursesService = {
  getList: (params?: any) =>
    apiClient.get(API_ENDPOINTS.COURSES.LIST, params),
  
  getDetail: (id: string) =>
    apiClient.get(API_ENDPOINTS.COURSES.DETAIL(id)),
  
  enroll: (data: any) =>
    apiClient.post(API_ENDPOINTS.COURSES.ENROLL, data),
};

export const applicationsService = {
  getList: (params?: any) =>
    apiClient.get(API_ENDPOINTS.APPLICATIONS.LIST, params),
  
  create: (data: any) =>
    apiClient.post(API_ENDPOINTS.APPLICATIONS.CREATE, data),
  
  getDetail: (id: string) =>
    apiClient.get(API_ENDPOINTS.APPLICATIONS.DETAIL(id)),
  
  update: (id: string, data: any) =>
    apiClient.put(API_ENDPOINTS.APPLICATIONS.UPDATE(id), data),
  
  delete: (id: string) =>
    apiClient.delete(API_ENDPOINTS.APPLICATIONS.DELETE(id)),
};

export const paymentsService = {
  process: (data: any) =>
    apiClient.post(API_ENDPOINTS.PAYMENTS.PROCESS, data),
  
  verify: (transactionId: string) =>
    apiClient.post(API_ENDPOINTS.PAYMENTS.VERIFY, { transactionId }),
  
  getHistory: () =>
    apiClient.get(API_ENDPOINTS.PAYMENTS.HISTORY),
  
  getMethods: () =>
    apiClient.get(API_ENDPOINTS.PAYMENTS.METHODS),
};

export const contactService = {
  send: (data: any) =>
    apiClient.post(API_ENDPOINTS.CONTACT.SEND, data),
  
  getInquiries: () =>
    apiClient.get(API_ENDPOINTS.CONTACT.INQUIRIES),
};

export const newsService = {
  getList: (params?: any) =>
    apiClient.get(API_ENDPOINTS.NEWS.LIST, params),
  
  getDetail: (id: string) =>
    apiClient.get(API_ENDPOINTS.NEWS.DETAIL(id)),
  
  getLatest: () =>
    apiClient.get(API_ENDPOINTS.NEWS.LATEST),
};

export const countriesService = {
  getList: () =>
    apiClient.get(API_ENDPOINTS.COUNTRIES.LIST),
  
  getStudyInfo: (country: string) =>
    apiClient.get(API_ENDPOINTS.COUNTRIES.STUDY_INFO(country)),
};

// Error handling utility
export const handleApiError = (error: any): string => {
  if (error instanceof Error) {
    return error.message;
  }
  
  if (typeof error === 'object' && error.message) {
    return error.message;
  }
  
  return 'An unexpected error occurred. Please try again.';
};

// Response type definitions
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}
