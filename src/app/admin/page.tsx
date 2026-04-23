"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AdminDashboardShell } from "@/components/admin/AdminDashboardShell";
import { useAdminAuth } from "@/contexts/AdminAuthContext";
import { apiService } from "@/lib/api-service";

interface DashboardStats {
  admin_stats: {
    total_admins: number;
    active_admins: number;
    super_admins: number;
    recent_logins: number;
  };
  gallery_stats: {
    total_images: number;
    active_images: number;
    recent_uploads: number;
  };
  system_info: {
    uptime: string;
    timestamp: string;
  };
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, logout } = useAdminAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDashboardStats();
    
    // Auto-refresh stats every 30 seconds
    const interval = setInterval(loadDashboardStats, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadDashboardStats = async () => {
    try {
      // First test the connection
      const testResponse = await apiService.testConnection();
      console.log('Backend test response:', testResponse);
      
      if (!testResponse.success) {
        setError('Backend connection test failed: ' + testResponse.message);
        setLoading(false);
        return;
      }
      
      // If connection works, load stats
      const response = await apiService.getDashboardStats();
      if (response.success && response.data) {
        setStats(response.data as DashboardStats);
      } else {
        setError(response.message || 'Failed to load dashboard stats');
      }
    } catch (err) {
      setError('Failed to connect to backend: ' + (err instanceof Error ? err.message : 'Unknown error'));
      console.error('Dashboard stats error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push('/admin/login');
  };

  const handleClearCache = async () => {
    try {
      const response = await apiService.post('/dashboard/api/clear-cache');
      if (response.success) {
        alert('Cache cleared successfully!');
        loadDashboardStats(); // Refresh stats
      } else {
        alert('Failed to clear cache: ' + response.message);
      }
    } catch (err) {
      alert('Failed to clear cache');
      console.error('Clear cache error:', err);
    }
  };

  if (loading) {
    return (
      <AdminDashboardShell title="Dashboard">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="inline-flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span className="text-white">Loading dashboard...</span>
            </div>
          </div>
        </div>
      </AdminDashboardShell>
    );
  }

  return (
    <AdminDashboardShell title="Dashboard">
      {error && (
        <div className="mb-6 rounded-2xl bg-red-500/15 px-4 py-3 text-sm text-red-100 ring-1 ring-red-500/25">
          <div className="flex items-center justify-between">
            <span>{error}</span>
            <button 
              onClick={loadDashboardStats}
              className="text-red-100 hover:text-white underline"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      {stats && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
          <div className="rounded-3xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 p-5 ring-1 ring-blue-500/30">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-white">{stats.admin_stats.total_admins}</div>
                <div className="text-sm text-white/70">Total Admins</div>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-blue-500/30 flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 p-5 ring-1 ring-purple-500/30">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-white">{stats.gallery_stats.total_images}</div>
                <div className="text-sm text-white/70">Gallery Images</div>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-purple-500/30 flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-green-500/20 to-green-600/20 p-5 ring-1 ring-green-500/30">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-white">{stats.gallery_stats.active_images}</div>
                <div className="text-sm text-white/70">Active Images</div>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-green-500/30 flex items-center justify-center">
                <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 p-5 ring-1 ring-orange-500/30">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-white">{stats.gallery_stats.recent_uploads}</div>
                <div className="text-sm text-white/70">Recent Uploads</div>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-orange-500/30 flex items-center justify-center">
                <svg className="w-6 h-6 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <a href="/admin/gallery" className="group rounded-3xl bg-white/6 p-5 ring-1 ring-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-500/30 flex items-center justify-center group-hover:bg-blue-500/40 transition-colors">
              <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-black text-white">Gallery</div>
              <div className="text-xs text-white/65">Manage images</div>
            </div>
          </div>
        </a>

        <a href="/admin/menus" className="group rounded-3xl bg-white/6 p-5 ring-1 ring-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/30 flex items-center justify-center group-hover:bg-purple-500/40 transition-colors">
              <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-black text-white">Menus</div>
              <div className="text-xs text-white/65">Navigation</div>
            </div>
          </div>
        </a>

        <a href="/admin/content" className="group rounded-3xl bg-white/6 p-5 ring-1 ring-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-green-500/30 flex items-center justify-center group-hover:bg-green-500/40 transition-colors">
              <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-black text-white">Content</div>
              <div className="text-xs text-white/65">Site content</div>
            </div>
          </div>
        </a>

        <a href="/admin/settings" className="group rounded-3xl bg-white/6 p-5 ring-1 ring-white/10 hover:bg-white/10 transition-all">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-500/30 flex items-center justify-center group-hover:bg-orange-500/40 transition-colors">
              <svg className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-3.296 2.118-.24.547-.846 1.659-2.132 1.659C1.585 6.377.696 8.095.696 10c0 1.905.889 3.623 2.088 4.284.286.893 2.057 2.954 3.296 2.118.547-.24 1.659-.846 1.659-2.132.38 1.56 2.6 1.56 2.98 0a1.532 1.532 0 012.286-.948c1.372.836 2.942-.734 3.296-2.118.24-.547.846-1.659 2.132-1.659C18.415 13.623 19.304 11.905 19.304 10c0-1.905-.889-3.623-2.088-4.284-.286-.893-2.057-2.954-3.296-2.118-.547.24-1.659.846-1.659 2.132zM12 12a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-black text-white">Settings</div>
              <div className="text-xs text-white/65">Configuration</div>
            </div>
          </div>
        </a>
      </div>

      {/* System Info */}
      {stats && (
        <div className="rounded-3xl bg-white/6 p-5 ring-1 ring-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-black text-white">System Information</h3>
            <button 
              onClick={handleClearCache}
              className="text-xs text-white/50 hover:text-white underline"
            >
              Clear Cache
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="text-xs text-white/50">Backend Status</div>
              <div className="text-sm text-white">Connected</div>
            </div>
            <div>
              <div className="text-xs text-white/50">Last Update</div>
              <div className="text-sm text-white">{new Date(stats.system_info.timestamp).toLocaleString()}</div>
            </div>
            <div>
              <div className="text-xs text-white/50">Environment</div>
              <div className="text-sm text-white">{process.env.NODE_ENV === 'development' ? 'Development' : 'Production'}</div>
            </div>
            <div>
              <div className="text-xs text-white/50">API Base URL</div>
              <div className="text-sm text-white truncate">{process.env.NODE_ENV === 'development' ? 'http://localhost/next-website/backend' : 'https://visaconsultantcanada.com/backend'}</div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 text-xs text-white/45">
        Connected to PHP backend API • Auto-refreshing every 30 seconds
      </div>
    </AdminDashboardShell>
  );
}

