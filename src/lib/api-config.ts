// API Configuration for both local and production environments
class ApiConfig {
  // Determine if we're in development or production
  private isDevelopment: boolean = process.env.NODE_ENV === 'development';
  
  // Base URLs
  getBaseUrl(): string {
    if (this.isDevelopment) {
      // Local XAMPP setup - backend moved directly to htdocs
      return 'http://localhost/backend';
    } else {
      // Production server
      return 'https://visaconsultantcanada.com/backend';
    }
  }
  
  // API endpoints
  endpoints: { [key: string]: any } = {
    // Authentication
    login: '/auth/login',
    logout: '/auth/logout',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
    
    // Dashboard
    dashboard: '/dashboard',
    profile: '/dashboard/profile',
    changePassword: '/dashboard/change-password',
    dashboardSettings: '/dashboard/settings',
    stats: '/dashboard/api/stats',
    clearCache: '/dashboard/api/clear-cache',
    
    // Gallery
    gallery: '/gallery',
    galleryCreate: '/gallery/create',
    galleryEdit: (id: string) => `/gallery/edit/${id}`,
    galleryDelete: (id: string) => `/gallery/delete/${id}`,
    galleryToggleStatus: (id: string) => `/gallery/toggle-status/${id}`,
    galleryReorder: '/gallery/reorder',
    galleryBulkActions: '/gallery/bulk-actions',
    galleryUpload: '/gallery/upload',
    
    // Menu Management
    menus: '/menus',
    menuCreate: '/menus/create',
    menuEdit: (id: string) => `/menus/edit/${id}`,
    menuDelete: (id: string) => `/menus/delete/${id}`,
    menuReorder: '/menus/reorder',
    
    // Content Management
    content: '/content',
    contentEdit: (section: string) => `/content/edit/${section}`,
    
    // Settings
    settings: '/settings',
    
    // Frontend API (for public content)
    publicMenu: '/api/menu',
    publicGallery: '/api/gallery',
    publicContent: (section: string) => `/api/content/${section}`,
    publicSettings: '/api/settings'
  };
  
  // Get full URL for endpoint
  getUrl(endpoint: string): string {
    return `${this.getBaseUrl()}${endpoint}`;
  }
  
  // Upload URL for images
  getUploadUrl(path: string = ''): string {
    return `${this.getBaseUrl()}/public/backend/uploads${path}`;
  }
}

// Export singleton instance
export const API = new ApiConfig();
export const API_CONFIG = API;
