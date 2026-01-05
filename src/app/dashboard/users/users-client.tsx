'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  name: string | null;
  email: string;
  role: string | null;
  company: string | null;
  is_active: boolean;
  avatar_url: string | null;
  // UI Fields
  lastActive?: string;
  memberSince?: string;
  totalInspections?: number;
  recentActivity?: string[];
  status?: string;
}

export default function UsersClient({ initialUsers }: { initialUsers: User[] }) {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    setUsers(initialUsers);
  }, [initialUsers]);

  const permissions = [
    { role: 'Inspector', viewRevenue: false, manageBilling: false, conductInspection: true, deleteUsers: false },
    { role: 'Manager', viewRevenue: true, manageBilling: true, conductInspection: true, deleteUsers: false },
    { role: 'Admin', viewRevenue: true, manageBilling: true, conductInspection: true, deleteUsers: true },
  ];

  // Handle edit user
  const handleEditUser = (user: any) => {
    setSelectedUser(user);
    setEditModalOpen(true);
  };

  // Handle delete user
  const handleDeleteUser = (user: any) => {
    setSelectedUser(user);
    setDeleteModalOpen(true);
  };

  // Update user
  const handleUpdateUser = async (updatedUser: User) => {
    try {
      const { error } = await supabase
        .from('users')
        .update({
          name: updatedUser.name,
          company: updatedUser.company,
          role: updatedUser.role,
          is_active: updatedUser.is_active, // Assuming status maps to is_active
        })
        .eq('id', updatedUser.id);

      if (error) throw error;

      setUsers(users.map(user => user.id === updatedUser.id ? updatedUser : user));
      setEditModalOpen(false);
      setSelectedUser(null);
      router.refresh(); // Refresh server component
    } catch (error) {
      console.error('Error updating user:', error);
      alert('Failed to update user');
    }
  };

  // Confirm delete user
  const handleConfirmDelete = async () => {
    if (selectedUser) {
      try {
        const { error } = await supabase
          .from('users')
          .delete()
          .eq('id', selectedUser.id);

        if (error) throw error;

        setUsers(users.filter(user => user.id !== selectedUser.id));
        setDeleteModalOpen(false);
        setSelectedUser(null);
        router.refresh();
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Failed to delete user');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#101922] flex relative">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Side Navigation */}
      <div className={`
        fixed lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out z-50
        w-[280px] sm:w-[309px] bg-[#0C151F] border-r-[0.5px] border-black h-full flex flex-col
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="px-[20px] sm:px-[24px] pt-[20px] sm:pt-[24px] pb-[24px] sm:pb-[32px] shrink-0">
          <div className="flex items-center">
            <span className="font-inter text-[24px] sm:text-[28px] font-semibold leading-[32px] sm:leading-[36px] tracking-[-0.02em] text-[#FCFCFC]">
              KEYPERION SCAN
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[0.5px] bg-black shrink-0"></div>

        {/* Navigation Items - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-[20px] sm:px-[24px] pt-[24px] sm:pt-[32px] pb-[120px] space-y-[8px]">
            {/* Dashboard */}
            <div
              onClick={() => {
                window.location.href = '/dashboard';
                setSidebarOpen(false);
              }}
              className="flex items-center gap-[12px] p-[12px] text-[#8A8A91] hover:text-white transition-colors cursor-pointer rounded-[8px] hover:bg-[#1B2734]"
            >
              <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                <Image src="/images/dashboard-icon.svg" alt="Dashboard" width={24} height={24} />
              </div>
              <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em]">Dashboard</span>
            </div>

            {/* User Management - Active */}
            <div className="flex items-center gap-[12px] p-[12px] bg-[#1D61E7] rounded-[8px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_4px_0px_rgba(37,62,167,0.5)]">
              <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                <Image src="/images/user-management-icon.svg" alt="User Management" width={19} height={22} />
              </div>
              <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em] text-white">User Management</span>
            </div>

            {/* Subscription & Billing */}
            <div
              onClick={() => {
                window.location.href = '/dashboard/billing';
                setSidebarOpen(false);
              }}
              className="flex items-center gap-[12px] p-[12px] text-[#8A8A91] hover:text-white transition-colors cursor-pointer rounded-[8px] hover:bg-[#1B2734]"
            >
              <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                <Image src="/images/billing-icon.svg" alt="Billing" width={24} height={24} />
              </div>
              <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em]">Subscription & Billing</span>
            </div>

            {/* Property & Inspections */}
            <div
              onClick={() => {
                window.location.href = '/dashboard/properties';
                setSidebarOpen(false);
              }}
              className="flex items-center gap-[12px] p-[12px] text-[#8A8A91] hover:text-white transition-colors cursor-pointer rounded-[8px] hover:bg-[#1B2734]"
            >
              <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                <Image src="/images/property-icon.svg" alt="Property" width={24} height={24} />
              </div>
              <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em]">Property & Inspections</span>
            </div>

            {/* AR Measurement */}
            <div
              onClick={() => {
                window.location.href = '/dashboard/ar-measurement';
                setSidebarOpen(false);
              }}
              className="flex items-center gap-[12px] p-[12px] text-[#8A8A91] hover:text-white transition-colors cursor-pointer rounded-[8px] hover:bg-[#1B2734]"
            >
              <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                <Image src="/images/ar-measurement-icon.svg" alt="AR Measurement" width={22} height={12} />
              </div>
              <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em]">AR Measurement</span>
            </div>

            {/* AI Mold Detection */}
            <div
              onClick={() => {
                window.location.href = '/dashboard/mold-detection';
                setSidebarOpen(false);
              }}
              className="flex items-center gap-[12px] p-[12px] text-[#8A8A91] hover:text-white transition-colors cursor-pointer rounded-[8px] hover:bg-[#1B2734]"
            >
              <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                <Image src="/images/mold-detection-icon.svg" alt="Mold Detection" width={24} height={24} />
              </div>
              <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em]">AI Mold Detection</span>
            </div>
{/* File & Storage */}
            <div
              onClick={() => {
                window.location.href = '/dashboard/file-storage';
                setSidebarOpen(false);
              }}
              className="flex items-center gap-[12px] p-[12px] text-[#8A8A91] hover:text-white transition-colors cursor-pointer rounded-[8px] hover:bg-[#1B2734]"
            >
              <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                <Image src="/images/file-storage-icon.svg" alt="File Storage" width={24} height={24} />
              </div>
              <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em]">File & Storage</span>
            </div>
          </div>
        </div>

        {/* Bottom Navigation - Fixed */}
        <div className="shrink-0 px-[20px] sm:px-[24px] pb-[20px] sm:pb-[24px] space-y-[8px]">
          {/* Settings & Reports */}
          <div
            onClick={() => {
              window.location.href = '/dashboard/settings';
              setSidebarOpen(false);
            }}
            className="flex items-center gap-[12px] p-[12px] text-[#8A8A91] hover:text-white transition-colors cursor-pointer rounded-[8px] hover:bg-[#1B2734]"
          >
            <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
              <Image src="/images/settings-icon.svg" alt="Settings" width={24} height={24} />
            </div>
            <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em]">Settings & Reports</span>
          </div>

          {/* Security & Compliance */}
          <div
            onClick={() => {
              window.location.href = '/dashboard/security';
              setSidebarOpen(false);
            }}
            className="flex items-center gap-[12px] p-[12px] text-[#8A8A91] hover:text-white transition-colors cursor-pointer rounded-[8px] hover:bg-[#1B2734]"
          >
            <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
              <Image src="/images/security-icon.svg" alt="Security" width={24} height={24} />
            </div>
            <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em]">Security & Compliance</span>
          </div>

          {/* Log Out */}
          <div className="flex items-center gap-[12px] p-[12px] text-[#D80027] hover:text-red-400 transition-colors cursor-pointer rounded-[8px] hover:bg-[#1B2734]">
            <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
              <Image src="/images/logout-icon.svg" alt="Logout" width={24} height={24} />
            </div>
            <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em]">Log Out</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-0">
        {/* Header */}
        <div className="h-[60px] sm:h-[71px] bg-[#0C151F] border-b-[0.5px] border-black flex items-center justify-between px-4 sm:px-[29px]">
          <div className="flex items-center">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden mr-3 p-2 text-white hover:bg-gray-700 rounded-md"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[28px] tracking-[-0.02em] text-white">Welcome, James</span>
          </div>

          <div className="flex items-center gap-[12px] sm:gap-[16px]">
            {/* Search */}
            <div className="w-[32px] h-[32px] sm:w-[40px] sm:h-[40px] border-[0.5px] border-[#8A8A91] rounded-[8px] flex items-center justify-center p-[6px] sm:p-[8px]">
              <Image src="/images/search-icon.svg" alt="Search" width={20} height={20} className="sm:w-[24px] sm:h-[24px]" />
            </div>

            {/* Notification */}
            <div className="w-[32px] h-[32px] sm:w-[40px] sm:h-[40px] border-[0.5px] border-[#8A8A91] rounded-[8px] flex items-center justify-center p-[6px] sm:p-[8px]">
              <Image src="/images/notification-icon.svg" alt="Notification" width={20} height={20} className="sm:w-[24px] sm:h-[24px]" />
            </div>

            {/* Profile */}
            <div className="hidden sm:flex items-center gap-[16px]">
              <div className="w-[32px] h-[32px] sm:w-[40px] sm:h-[40px] rounded-[8px] overflow-hidden">
                <Image
                  src="/images/user-avatar.png"
                  alt="James Shawn"
                  width={40}
                  height={40}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="hidden md:block">
                <div className="font-inter text-[14px] sm:text-[16px] font-medium leading-[22.4px] tracking-[-0.02em] text-white">James Shawn</div>
                <div className="font-inter text-[10px] sm:text-[12px] font-medium leading-[16.8px] tracking-[-0.02em] text-[#6C7278]">jamesshawn@realestate.com</div>
              </div>
            </div>

            {/* Mobile Profile - Just Avatar */}
            <div className="sm:hidden w-[32px] h-[32px] rounded-[8px] overflow-hidden">
              <Image
                src="/images/user-avatar.png"
                alt="James Shawn"
                width={32}
                height={32}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="relative">
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 sm:px-[29px] pt-[20px] sm:pt-[34px] pb-[20px] sm:pb-[28px] gap-4 sm:gap-0">
            <h1 className="font-inter text-[18px] sm:text-[20px] font-medium leading-[28px] tracking-[-0.02em] text-white">User Management</h1>

            {/* Add User Button */}
            <button className="w-full sm:w-auto bg-[#1D61E7] border border-white rounded-[10px] px-4 sm:px-[24px] py-[10px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_2px_0px_rgba(37,62,167,0.48)] flex items-center justify-center gap-[10px]">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 3.75V14.25M3.75 9H14.25" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-inter text-[14px] sm:text-[16px] font-medium leading-[22.4px] tracking-[-0.01em] text-white">Add User</span>
            </button>
          </div>

          {/* Users Table */}
          <div className="px-4 sm:px-[29px] mb-[40px]">
            <div className="bg-[#1B2734] border-[0.5px] border-[#98989E] rounded-[8px] overflow-hidden">
              {/* Table Header */}
              <div className="bg-[#1C2631] px-4 sm:px-[16px] py-[12px] grid grid-cols-2 sm:grid-cols-6 gap-2 sm:gap-[10px] text-[14px] sm:text-[16px]">
                <div className="font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">Name</div>
                <div className="hidden sm:block font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">Company</div>
                <div className="hidden sm:block font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">Role</div>
                <div className="font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">Status</div>
                <div className="hidden sm:block font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">Last Active</div>
                <div className="hidden sm:block font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">Actions</div>
              </div>

              {/* Table Rows */}
              {users.map((user) => (
                <div key={user.id} className="px-4 sm:px-[16px] py-[12px] grid grid-cols-2 sm:grid-cols-6 gap-2 sm:gap-[10px] border-t-[0.5px] border-[#98989E] text-[14px] sm:text-[16px]">
                  <div className="font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">{user.name}</div>
                  <div className="hidden sm:block font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">{user.company}</div>
                  <div className="hidden sm:block font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">{user.role}</div>
                  <div className="flex items-center gap-[8px]">
                    <div className={`w-[12px] h-[12px] rounded-full ${user.is_active ? 'bg-[#5EE83B]' : 'bg-[#D80027]'}`}></div>
                    <span className="font-inter text-[14px] sm:text-[16px] font-medium leading-[22.4px] tracking-[-0.01em] text-white">
                      {user.is_active ? 'Active' : 'Suspended'}
                    </span>
                  </div>
                  <div className="hidden sm:block font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">{user.lastActive}</div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        console.log('Edit clicked for:', user.name);
                        setSelectedUser(user);
                        setEditModalOpen(true);
                      }}
                      className="bg-[#1D61E7] hover:bg-[#1557D6] text-white font-inter text-[12px] sm:text-[14px] font-medium px-3 py-1 rounded-[6px] transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        console.log('Delete clicked for:', user.name);
                        setSelectedUser(user);
                        setDeleteModalOpen(true);
                      }}
                      className="bg-[#D80027] hover:bg-[#B8001F] text-white font-inter text-[12px] sm:text-[14px] font-medium px-3 py-1 rounded-[6px] transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination */}
          <div className="px-4 sm:px-[29px] mb-[40px]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-[4px]">
                {[1, 2, 3, '...', 16].map((page, index) => (
                  <div key={index} className={`w-[24px] h-[24px] rounded-[8px] flex items-center justify-center text-[12px] font-inter font-medium leading-[16.8px] tracking-[-0.02em] ${page === 1 ? 'border-[0.5px] border-[#8A8A91] bg-transparent' : ''} text-white`}>
                    {page}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-[4px]">
                <span
                  onClick={() => window.location.href = '/dashboard/users/all'}
                  className="font-inter text-[14px] sm:text-[16px] font-medium leading-[22.4px] tracking-[-0.01em] text-white cursor-pointer hover:text-blue-400 transition-colors"
                >
                  View All
                </span>
                <svg width="22.63" height="22.63" viewBox="0 0 23 23" fill="none">
                  <path d="M8.89 3.74L18.15 12.99L8.89 22.25" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* Manage Permissions Section */}
          <div className="px-4 sm:px-[29px] pb-6">
            <h2 className="font-inter text-[18px] sm:text-[20px] font-medium leading-[28px] tracking-[-0.02em] text-white mb-[20px]">Manage Permissions</h2>

            <div className="bg-[#1B2734] border-[0.5px] border-[#98989E] rounded-[8px] overflow-hidden">
              {/* Permissions Header */}
              <div className="bg-[#1C2631] px-4 sm:px-[16px] py-[12px] grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-[10px] text-[14px] sm:text-[16px]">
                <div className="font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">Role</div>
                <div className="hidden sm:block font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">View System Revenue</div>
                <div className="hidden sm:block font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">Manage Billing</div>
                <div className="font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">Conduct Inspection</div>
                <div className="hidden sm:block font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">Delete Users</div>
              </div>

              {/* Permissions Rows */}
              {permissions.map((perm, index) => (
                <div key={index} className="px-4 sm:px-[16px] py-[12px] grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-[10px] border-t-[0.5px] border-[#98989E] text-[14px] sm:text-[16px]">
                  <div className="font-inter font-medium leading-[22.4px] tracking-[-0.02em] text-white">{perm.role}</div>
                  <div className="hidden sm:flex items-center justify-center">
                    {perm.viewRevenue ? (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#5EE83B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M18 6L6 18M6 6L18 18" stroke="#D80027" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <div className="hidden sm:flex items-center justify-center">
                    {perm.manageBilling ? (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#5EE83B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M18 6L6 18M6 6L18 18" stroke="#D80027" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <div className="flex items-center justify-center">
                    {perm.conductInspection ? (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#5EE83B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M18 6L6 18M6 6L18 18" stroke="#D80027" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <div className="hidden sm:flex items-center justify-center">
                    {perm.deleteUsers ? (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#5EE83B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M18 6L6 18M6 6L18 18" stroke="#D80027" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Edit User Modal */}
      {editModalOpen && selectedUser && (
        <EditUserModal
          user={selectedUser}
          onClose={() => {
            setEditModalOpen(false);
            setSelectedUser(null);
          }}
          onUpdate={handleUpdateUser}
        />
      )}

      {/* Delete User Modal */}
      {deleteModalOpen && selectedUser && (
        <>
          {console.log('Rendering delete modal for user:', selectedUser)}
          <DeleteUserModal
            user={selectedUser}
            onClose={() => {
              console.log('Closing delete modal');
              setDeleteModalOpen(false);
              setSelectedUser(null);
            }}
            onConfirm={handleConfirmDelete}
          />
        </>
      )}
    </div>
  );
}

// Edit User Modal Component
function EditUserModal({ user, onClose, onUpdate }: { user: any, onClose: () => void, onUpdate: (user: any) => void }) {
  const [formData, setFormData] = useState({
    name: user.name || '',
    email: user.email || '',
    company: user.company || '',
    role: user.role || 'Inspector',
    status: user.is_active ? 'Active' : 'Suspended',
    memberSince: user.memberSince || 'Jan 12, 2024',
    totalInspections: user.totalInspections || 0,
  });

  const [isEditing, setIsEditing] = useState({
    company: false,
    role: false,
    totalInspections: false,
  });

  const handleSave = () => {
    try {
      onUpdate({
        ...user,
        ...formData,
        is_active: formData.status === 'Active',
      });
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  const handleSuspendToggle = () => {
    const newStatus = formData.status === 'Active' ? 'Suspended' : 'Active';
    setFormData({ ...formData, status: newStatus });
    onUpdate({ ...user, ...formData, status: newStatus, is_active: newStatus === 'Active' });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-70 flex items-center justify-center p-4">
      <div className="bg-[#1B2734] border border-[#2A3441] rounded-[16px] w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#2A3441]">
          <h2 className="font-inter text-[24px] font-semibold leading-[32px] tracking-[-0.02em] text-white">
            {formData.name}
          </h2>
          <button
            onClick={onClose}
            className="w-[36px] h-[36px] flex items-center justify-center text-[#8A8A91] hover:text-white hover:bg-[#2A3441] rounded-[8px] transition-all duration-200"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {/* Member Since */}
          <div className="flex items-center justify-between">
            <h4 className="font-inter text-[16px] font-medium leading-[24px] tracking-[-0.01em] text-[#8A8A91]">
              Member since:
            </h4>
            <p className="font-inter text-[16px] font-medium leading-[24px] tracking-[-0.02em] text-white">
              {formData.memberSince}
            </p>
          </div>

          {/* Company */}
          <div className="flex items-center justify-between group">
            <h4 className="font-inter text-[16px] font-medium leading-[24px] tracking-[-0.01em] text-[#8A8A91]">
              Company:
            </h4>
            {isEditing.company ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="bg-[#0C151F] border border-[#1D61E7] rounded-[6px] px-3 py-1 text-white text-[16px] font-medium min-w-[140px] focus:outline-none focus:ring-2 focus:ring-[#1D61E7] focus:ring-opacity-50"
                  onBlur={() => setIsEditing({ ...isEditing, company: false })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setIsEditing({ ...isEditing, company: false });
                      handleSave();
                    }
                  }}
                  autoFocus
                />
              </div>
            ) : (
              <div
                onClick={() => setIsEditing({ ...isEditing, company: true })}
                className="font-inter text-[16px] font-medium leading-[24px] tracking-[-0.02em] text-white cursor-pointer hover:text-[#1D61E7] transition-colors px-2 py-1 rounded-[4px] hover:bg-[#0C151F]"
              >
                {formData.company}
              </div>
            )}
          </div>

          {/* Role */}
          <div className="flex items-center justify-between group">
            <h4 className="font-inter text-[16px] font-medium leading-[24px] tracking-[-0.01em] text-[#8A8A91]">
              Role:
            </h4>
            {isEditing.role ? (
              <select
                value={formData.role}
                onChange={(e) => {
                  setFormData({ ...formData, role: e.target.value });
                  setIsEditing({ ...isEditing, role: false });
                  handleSave();
                }}
                className="bg-[#0C151F] border border-[#1D61E7] rounded-[6px] px-3 py-1 text-white text-[16px] font-medium min-w-[140px] focus:outline-none focus:ring-2 focus:ring-[#1D61E7] focus:ring-opacity-50"
                onBlur={() => setIsEditing({ ...isEditing, role: false })}
                autoFocus
              >
                <option value="Inspector">Inspector</option>
                <option value="Manager">Manager</option>
                <option value="Admin">Admin</option>
              </select>
            ) : (
              <div
                onClick={() => setIsEditing({ ...isEditing, role: true })}
                className="flex items-center gap-2 cursor-pointer hover:text-[#1D61E7] transition-colors px-2 py-1 rounded-[4px] hover:bg-[#0C151F]"
              >
                <p className="font-inter text-[16px] font-medium leading-[24px] tracking-[-0.02em] text-white">
                  {formData.role}
                </p>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#8A8A91]">
                  <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}
          </div>

          {/* Total Inspections */}
          <div className="flex items-center justify-between group">
            <h4 className="font-inter text-[16px] font-medium leading-[24px] tracking-[-0.01em] text-[#8A8A91]">
              Total inspections:
            </h4>
            {isEditing.totalInspections ? (
              <input
                type="number"
                value={formData.totalInspections}
                onChange={(e) => setFormData({ ...formData, totalInspections: parseInt(e.target.value) || 0 })}
                className="bg-[#0C151F] border border-[#1D61E7] rounded-[6px] px-3 py-1 text-white text-[16px] font-medium min-w-[80px] text-right focus:outline-none focus:ring-2 focus:ring-[#1D61E7] focus:ring-opacity-50"
                onBlur={() => setIsEditing({ ...isEditing, totalInspections: false })}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setIsEditing({ ...isEditing, totalInspections: false });
                    handleSave();
                  }
                }}
                autoFocus
              />
            ) : (
              <p
                onClick={() => setIsEditing({ ...isEditing, totalInspections: true })}
                className="font-inter text-[16px] font-medium leading-[24px] tracking-[-0.02em] text-white cursor-pointer hover:text-[#1D61E7] transition-colors px-2 py-1 rounded-[4px] hover:bg-[#0C151F]"
              >
                {formData.totalInspections}
              </p>
            )}
          </div>

          {/* Recent Activity */}
          <div>
            <h4 className="font-inter text-[16px] font-medium leading-[24px] tracking-[-0.01em] text-[#8A8A91] mb-4">
              Recent Activity:
            </h4>
            <div className="space-y-3">
              {(user.recentActivity || [
                'Dec 15, 10:42am - Logged in (Mobile App)',
                'Dec 15, 12:52pm - Uploaded 12 photos for Property #142',
                'Dec 19, 02:42am - Ran AI Mold Detection on Property #142',
                'Dec 22, 08:17pm - Changed account password'
              ]).map((activity: string, index: number) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-[6px] h-[6px] rounded-full bg-white mt-[9px] shrink-0"></div>
                  <p className="font-inter text-[15px] leading-[22px] tracking-[-0.01em] text-white">
                    {activity}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <div className="flex justify-end pt-4">
            <button
              onClick={handleSuspendToggle}
              className={`${formData.status === 'Active'
                  ? 'bg-[#1D61E7] hover:bg-[#1557D6]'
                  : 'bg-[#5EE83B] hover:bg-[#4FD426]'
                } text-white font-inter text-[16px] font-semibold leading-[24px] tracking-[-0.01em] px-8 py-3 rounded-[12px] transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105`}
            >
              {formData.status === 'Active' ? 'Suspend' : 'Activate'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Delete User Modal Component
function DeleteUserModal({ user, onClose, onConfirm }: { user: any, onClose: () => void, onConfirm: () => void }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-60 flex items-center justify-center p-4">
      <div className="bg-[#1B2734] border-[0.5px] border-[#98989E] rounded-[12px] w-full max-w-md">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#98989E]">
          <h2 className="font-inter text-[20px] font-semibold leading-[28px] tracking-[-0.02em] text-white">Delete User</h2>
          <button
            onClick={onClose}
            className="w-[32px] h-[32px] flex items-center justify-center text-[#8A8A91] hover:text-white transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-[48px] h-[48px] bg-[#D80027] bg-opacity-20 rounded-[12px] flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#D80027" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <h3 className="font-inter text-[18px] font-semibold leading-[24px] tracking-[-0.02em] text-white mb-1">
                Are you sure?
              </h3>
              <p className="font-inter text-[14px] leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                This action cannot be undone. This will permanently delete the user account for <span className="text-white font-medium">{user.name}</span>.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 h-[48px] bg-transparent border border-[#8A8A91] rounded-[8px] font-inter text-[16px] font-medium text-[#8A8A91] hover:text-white hover:border-white transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 h-[48px] bg-[#D80027] border border-[#D80027] rounded-[8px] font-inter text-[16px] font-medium text-white hover:bg-[#B8001F] transition-colors"
            >
              Delete User
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}