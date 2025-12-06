'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AdminLayout from '../../../admin/components/AdminLayout';
import { Users, Calendar, Building2, TrendingUp, AlertCircle, CheckCircle, Clock, Activity } from 'lucide-react';
import api from '../../../lib/api';
import { isAuthenticated, getUser } from '../../../lib/auth';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    const user = getUser();
    if (!user || user.role !== 'admin') {
      router.push('/dashboard');
      return;
    }

    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setError(null);
      const response = await api.get('/admin/dashboard/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      setError('Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <div className="text-neutral-dark">Loading dashboard...</div>
          </div>
        </div>
      </AdminLayout>
    );
  }

  if (error) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <div className="text-red-600 mb-4">{error}</div>
            <button onClick={fetchDashboardStats} className="btn-primary">
              Retry
            </button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  const systemStats = stats?.system || {};
  const appointmentStats = stats?.appointments || {};

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">Admin Dashboard</h1>
          <p className="text-neutral-dark">Overview of your healthcare portal system</p>
        </div>

        {/* System Health & KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-primary to-primary-light text-white shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <p className="text-white/80 text-sm font-medium mb-2">Total Patients</p>
                <p className="text-4xl font-bold">{systemStats.total_patients || 0}</p>
              </div>
              <div className="bg-white/20 p-3 rounded-lg">
                <Users className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="flex items-center text-sm text-white/90 pt-3 border-t border-white/20">
              <TrendingUp className="h-4 w-4 mr-2" />
              <span>{systemStats.new_users_this_week || 0} new this week</span>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-secondary to-secondary-light text-white shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <p className="text-white/80 text-sm font-medium mb-2">Appointments Today</p>
                <p className="text-4xl font-bold">{appointmentStats.today_count || 0}</p>
              </div>
              <div className="bg-white/20 p-3 rounded-lg">
                <Calendar className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="flex items-center text-sm text-white/90 pt-3 border-t border-white/20">
              <Clock className="h-4 w-4 mr-2" />
              <span>{appointmentStats.scheduled_count || 0} scheduled</span>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-accent to-accent-hover text-white shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <p className="text-white/80 text-sm font-medium mb-2">Providers</p>
                <p className="text-4xl font-bold">{systemStats.total_providers || 0}</p>
              </div>
              <div className="bg-white/20 p-3 rounded-lg">
                <Users className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="flex items-center text-sm text-white/90 pt-3 border-t border-white/20">
              <Activity className="h-4 w-4 mr-2" />
              <span>Active healthcare providers</span>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-neutral-dark to-neutral text-white shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <p className="text-white/80 text-sm font-medium mb-2">Upcoming Events</p>
                <p className="text-4xl font-bold">{systemStats.upcoming_events || 0}</p>
              </div>
              <div className="bg-white/20 p-3 rounded-lg">
                <Calendar className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="flex items-center text-sm text-white/90 pt-3 border-t border-white/20">
              <span>Classes & screenings</span>
            </div>
          </div>
        </div>

        {/* Appointment Statistics */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-primary">Appointment Statistics</h2>
              <Link href="/admin/appointments" className="text-sm text-primary hover:text-primary-light font-medium">
                View All →
              </Link>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-neutral-light rounded-lg hover:bg-neutral/50 transition-colors">
                <div className="flex items-center">
                  <div className="bg-green-100 p-2 rounded-lg mr-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <span className="font-medium">Completed</span>
                </div>
                <span className="font-bold text-lg text-primary">{appointmentStats.completed_count || 0}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-neutral-light rounded-lg hover:bg-neutral/50 transition-colors">
                <div className="flex items-center">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <Calendar className="h-5 w-5 text-blue-600" />
                  </div>
                  <span className="font-medium">Scheduled</span>
                </div>
                <span className="font-bold text-lg text-primary">{appointmentStats.scheduled_count || 0}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-neutral-light rounded-lg hover:bg-neutral/50 transition-colors">
                <div className="flex items-center">
                  <div className="bg-red-100 p-2 rounded-lg mr-3">
                    <AlertCircle className="h-5 w-5 text-red-600" />
                  </div>
                  <span className="font-medium">Cancelled</span>
                </div>
                <span className="font-bold text-lg text-primary">{appointmentStats.cancelled_count || 0}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-neutral-light rounded-lg hover:bg-neutral/50 transition-colors">
                <div className="flex items-center">
                  <div className="bg-primary/10 p-2 rounded-lg mr-3">
                    <TrendingUp className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium">This Week</span>
                </div>
                <span className="font-bold text-lg text-primary">{appointmentStats.this_week_count || 0}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-neutral-light rounded-lg hover:bg-neutral/50 transition-colors">
                <div className="flex items-center">
                  <div className="bg-primary/10 p-2 rounded-lg mr-3">
                    <TrendingUp className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium">This Month</span>
                </div>
                <span className="font-bold text-lg text-primary">{appointmentStats.this_month_count || 0}</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h2 className="text-xl font-bold text-primary mb-6">Quick Actions</h2>
            <div className="space-y-3">
              <Link href="/admin/users" className="block w-full btn-primary text-center py-3 hover:shadow-lg transition-all">
                <Users className="h-5 w-5 inline mr-2" />
                Manage Users
              </Link>
              <Link href="/admin/appointments" className="block w-full btn-outline text-center py-3 hover:bg-primary hover:text-white transition-all">
                <Calendar className="h-5 w-5 inline mr-2" />
                View All Appointments
              </Link>
              <Link href="/admin/scheduling" className="block w-full btn-outline text-center py-3 hover:bg-primary hover:text-white transition-all">
                <Clock className="h-5 w-5 inline mr-2" />
                Manage Schedules
              </Link>
              <Link href="/admin/events" className="block w-full btn-outline text-center py-3 hover:bg-primary hover:text-white transition-all">
                <Activity className="h-5 w-5 inline mr-2" />
                Create Event
              </Link>
            </div>
          </div>
        </div>

        {/* System Overview */}
        <div className="card">
          <h2 className="text-xl font-bold text-primary mb-6">System Overview</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border border-primary/20 hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <p className="text-sm text-neutral-dark mb-2 font-medium">Total Users</p>
              <p className="text-3xl font-bold text-primary">
                {(parseInt(systemStats.total_patients) || 0) + (parseInt(systemStats.total_admins) || 0)}
              </p>
              <p className="text-xs text-neutral-dark mt-2">Patients + Admins</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-secondary/5 to-secondary/10 rounded-xl border border-secondary/20 hover:shadow-md transition-shadow">
              <div className="bg-secondary/10 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Building2 className="h-8 w-8 text-secondary" />
              </div>
              <p className="text-sm text-neutral-dark mb-2 font-medium">Facilities</p>
              <p className="text-3xl font-bold text-secondary">{systemStats.total_facilities || 0}</p>
              <p className="text-xs text-neutral-dark mt-2">Healthcare locations</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-accent/5 to-accent/10 rounded-xl border border-accent/20 hover:shadow-md transition-shadow">
              <div className="bg-accent/10 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Calendar className="h-8 w-8 text-accent" />
              </div>
              <p className="text-sm text-neutral-dark mb-2 font-medium">This Week</p>
              <p className="text-3xl font-bold text-accent">{systemStats.appointments_this_week || 0}</p>
              <p className="text-xs text-neutral-dark mt-2">Appointments scheduled</p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

