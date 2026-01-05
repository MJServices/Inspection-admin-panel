'use client';

import { useState } from 'react';
import Image from 'next/image';


interface DashboardStats {
  activeUsers: number;
  registeredCompanies: number;
  totalSubscriptions: number;
  activeInspections: number;
}

export default function DashboardClient({ stats }: { stats: DashboardStats }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
            {/* Dashboard - Active */}
            <div className="flex items-center gap-[12px] p-[12px] bg-[#1D61E7] rounded-[8px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_4px_0px_rgba(37,62,167,0.5)]">
              <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                <Image src="/images/dashboard-icon.svg" alt="Dashboard" width={24} height={24} />
              </div>
              <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em] text-white">Dashboard</span>
            </div>

            {/* User Management */}
            <div
              onClick={() => {
                window.location.href = '/dashboard/users';
                setSidebarOpen(false);
              }}
              className="flex items-center gap-[12px] p-[12px] text-[#8A8A91] hover:text-white transition-colors cursor-pointer rounded-[8px] hover:bg-[#1B2734]"
            >
              <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                <Image src="/images/user-management-icon.svg" alt="User Management" width={19} height={22} />
              </div>
              <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em]">User Management</span>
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
              className="lg:hidden mr-3 p-2 text-white hover:bg-gray-700 rounded-md transition-colors active:scale-95 touch-manipulation"
              aria-label="Open menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[28px] tracking-[-0.02em] text-white">Welcome, James</span>
          </div>

          <div className="flex items-center gap-[12px] sm:gap-[16px]">
            {/* Search */}
            <button className="w-[36px] h-[36px] sm:w-[40px] sm:h-[40px] border-[0.5px] border-[#8A8A91] rounded-[8px] flex items-center justify-center p-[6px] sm:p-[8px] hover:bg-[#1B2734] transition-colors active:scale-95">
              <Image src="/images/search-icon.svg" alt="Search" width={20} height={20} className="sm:w-[24px] sm:h-[24px]" />
            </button>

            {/* Notification */}
            <button className="w-[36px] h-[36px] sm:w-[40px] sm:h-[40px] border-[0.5px] border-[#8A8A91] rounded-[8px] flex items-center justify-center p-[6px] sm:p-[8px] hover:bg-[#1B2734] transition-colors active:scale-95">
              <Image src="/images/notification-icon.svg" alt="Notification" width={20} height={20} className="sm:w-[24px] sm:h-[24px]" />
            </button>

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
            <button className="sm:hidden w-[36px] h-[36px] rounded-[8px] overflow-hidden hover:ring-2 hover:ring-[#1D61E7] transition-all active:scale-95">
              <Image
                src="/images/user-avatar.png"
                alt="James Shawn"
                width={36}
                height={36}
                className="object-cover w-full h-full"
              />
            </button>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="relative overflow-x-hidden">
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 sm:px-[29px] pt-[20px] sm:pt-[34px] pb-[20px] sm:pb-[28px] gap-4 sm:gap-0">
            <h1 className="font-inter text-[18px] sm:text-[20px] font-medium leading-[28px] tracking-[-0.02em] text-white">Dashboard Overview</h1>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-[24px]">
              {/* Period Selector */}
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="w-full sm:w-auto bg-white border border-[#EFF0F6] rounded-[10px] px-4 sm:px-[24px] py-[10px] shadow-[inset_0px_-3px_6px_0px_rgba(244,245,250,0.6)] flex items-center justify-between sm:justify-center gap-[10px] hover:bg-gray-50 transition-colors active:scale-95 touch-manipulation"
                >
                  <span className="font-inter text-[14px] sm:text-[16px] font-medium leading-[22.4px] tracking-[-0.01em] text-[#1A1C1E]">This Month</span>
                  <Image src="/images/dropdown-arrow.svg" alt="Dropdown" width={18} height={18} />
                </button>

                {/* Dropdown Menu */}
                {showDropdown && (
                  <div className="absolute top-full mt-2 left-0 w-full min-w-[150px] bg-white rounded-[10px] overflow-hidden shadow-lg z-50 border border-gray-200">
                    {['This Day', 'This Month', '6 months', 'This Year'].map((period) => (
                      <button
                        key={period}
                        onClick={() => setShowDropdown(false)}
                        className="block w-full px-[16px] py-[10px] font-inter text-[14px] font-medium text-[#1A1C1E] text-left hover:bg-gray-50 transition-colors"
                      >
                        {period}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Export Button */}
              <button className="w-full sm:w-auto bg-[#1D61E7] border border-white rounded-[10px] px-4 sm:px-[24px] py-[10px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_2px_0px_rgba(37,62,167,0.48)] flex items-center justify-center gap-[10px] hover:bg-[#1557D6] transition-colors active:scale-95 touch-manipulation">
                <span className="font-inter text-[14px] sm:text-[16px] font-medium leading-[22.4px] tracking-[-0.01em] text-white">Export</span>
                <Image src="/images/export-icon.svg" alt="Export" width={18} height={18} />
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="px-4 sm:px-[29px] mb-[20px] sm:mb-[24px] relative">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-[24px]">
              {/* Total Active Users */}
              <div className="flex flex-col">
                <div className="bg-[#1D61E7] px-[6px] sm:px-[10px] py-[6px] sm:py-[10px] rounded-t-[8px]">
                  <span className="font-inter text-[10px] sm:text-[14px] lg:text-[16px] font-medium leading-[14px] sm:leading-[22.4px] tracking-[-0.02em] text-white">Total Active Users</span>
                </div>
                <div className="bg-[#101922] border-l-[0.2px] border-r-[0.2px] border-b-[0.2px] border-[#98989E] px-[6px] sm:px-[10px] py-[6px] sm:py-[10px] rounded-b-[8px]">
                  <div className="flex items-center justify-between">
                    <span className="font-inter text-[16px] sm:text-[24px] lg:text-[32px] font-semibold leading-[20px] sm:leading-[36px] lg:leading-[48px] tracking-[-0.02em] text-white">{stats.activeUsers.toLocaleString()}</span>
                    <div className="flex items-center gap-[2px] sm:gap-[4px]">
                      <Image src="/images/arrow-up-icon.svg" alt="Arrow Up" width={12} height={12} className="sm:w-[18px] sm:h-[18px] lg:w-[22.63px] lg:h-[22.63px]" />
                      <span className="font-inter text-[8px] sm:text-[10px] lg:text-[12px] font-normal leading-[12px] sm:leading-[18px] tracking-[-0.02em] text-white">+5.0%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Registered Companies */}
              <div className="flex flex-col">
                <div className="bg-[#1D61E7] px-[6px] sm:px-[10px] py-[6px] sm:py-[10px] rounded-t-[8px]">
                  <span className="font-inter text-[10px] sm:text-[14px] lg:text-[16px] font-medium leading-[14px] sm:leading-[22.4px] tracking-[-0.02em] text-white">Registered Companies</span>
                </div>
                <div className="bg-[#101922] border-l-[0.2px] border-r-[0.2px] border-b-[0.2px] border-[#98989E] px-[6px] sm:px-[10px] py-[6px] sm:py-[10px] rounded-b-[8px]">
                  <div className="flex items-center justify-between">
                    <span className="font-inter text-[16px] sm:text-[24px] lg:text-[32px] font-semibold leading-[20px] sm:leading-[36px] lg:leading-[48px] tracking-[-0.02em] text-white">{stats.registeredCompanies.toLocaleString()}</span>
                    <div className="flex items-center gap-[2px] sm:gap-[4px]">
                      <Image src="/images/arrow-up-icon.svg" alt="Arrow Up" width={12} height={12} className="sm:w-[18px] sm:h-[18px] lg:w-[22.63px] lg:h-[22.63px]" />
                      <span className="font-inter text-[8px] sm:text-[10px] lg:text-[12px] font-normal leading-[12px] sm:leading-[18px] tracking-[-0.02em] text-white">-1.1</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Total Subscriptions */}
              <div className="flex flex-col">
                <div className="bg-[#1D61E7] px-[6px] sm:px-[10px] py-[6px] sm:py-[10px] rounded-t-[8px]">
                  <span className="font-inter text-[10px] sm:text-[14px] lg:text-[16px] font-medium leading-[14px] sm:leading-[22.4px] tracking-[-0.02em] text-white">Total Subscriptions</span>
                </div>
                <div className="bg-[#101922] border-l-[0.2px] border-r-[0.2px] border-b-[0.2px] border-[#98989E] px-[6px] sm:px-[10px] py-[6px] sm:py-[10px] rounded-b-[8px]">
                  <div className="flex items-center justify-between">
                    <span className="font-inter text-[16px] sm:text-[24px] lg:text-[32px] font-semibold leading-[20px] sm:leading-[36px] lg:leading-[48px] tracking-[-0.02em] text-white">{stats.totalSubscriptions.toLocaleString()}</span>
                    <div className="flex items-center gap-[2px] sm:gap-[4px]">
                      <Image src="/images/arrow-up-icon.svg" alt="Arrow Up" width={12} height={12} className="sm:w-[18px] sm:h-[18px] lg:w-[22.63px] lg:h-[22.63px]" />
                      <span className="font-inter text-[8px] sm:text-[10px] lg:text-[12px] font-normal leading-[12px] sm:leading-[18px] tracking-[-0.02em] text-white">+0.4</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Active Inspections */}
              <div className="flex flex-col relative">
                <div className="bg-[#1D61E7] px-[6px] sm:px-[10px] py-[6px] sm:py-[10px] rounded-t-[8px]">
                  <span className="font-inter text-[10px] sm:text-[14px] lg:text-[16px] font-medium leading-[14px] sm:leading-[22.4px] tracking-[-0.02em] text-white">Active Inspections</span>
                </div>
                <div className="bg-[#101922] border-l-[0.2px] border-r-[0.2px] border-b-[0.2px] border-[#98989E] px-[6px] sm:px-[10px] py-[6px] sm:py-[10px] rounded-b-[8px]">
                  <div className="flex items-center justify-between">
                    <span className="font-inter text-[16px] sm:text-[24px] lg:text-[32px] font-semibold leading-[20px] sm:leading-[36px] lg:leading-[48px] tracking-[-0.02em] text-white">{stats.activeInspections.toLocaleString()}</span>
                    <div className="flex items-center gap-[2px] sm:gap-[4px]">
                      <Image src="/images/arrow-up-icon.svg" alt="Arrow Up" width={12} height={12} className="sm:w-[18px] sm:h-[18px] lg:w-[22.63px] lg:h-[22.63px]" />
                      <span className="font-inter text-[8px] sm:text-[10px] lg:text-[12px] font-normal leading-[12px] sm:leading-[18px] tracking-[-0.02em] text-white">-2.1%</span>
                    </div>
                  </div>
                </div>


              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="px-4 sm:px-[29px] mb-[20px] sm:mb-[24px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-[24px]">
              {/* Measurement & Detection Rate Chart */}
              <div className="bg-[#1B2734] border-[0.5px] border-[#98989E] rounded-[8px] p-4 sm:p-[24px] order-1">
                <div className="mb-[16px]">
                  <h3 className="font-inter text-[14px] sm:text-[16px] font-medium leading-[22.4px] tracking-[-0.01em] text-white">Measurement & Detection Rate</h3>
                </div>

                {/* Chart Container */}
                <div className="h-[200px] sm:h-[280px] lg:h-[345px] relative flex flex-col items-center">
                  {/* Chart Background */}
                  <div className="relative w-full max-w-[240px] sm:max-w-[313px] h-[120px] sm:h-[200px] lg:h-[291px] mb-[12px] sm:mb-[16px]">
                    <Image
                      src="/images/chart-background.svg"
                      alt="Chart Background"
                      width={313}
                      height={291}
                      className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full h-full object-contain"
                    />
                    {/* Bar Chart */}
                    <div className="absolute top-[6px] sm:top-[9px] left-1/2 transform -translate-x-1/2">
                      <div className="translate-x-[10px] sm:translate-x-[23px] lg:translate-x-[47px]">
                        <Image
                          src="/images/bar-chart.svg"
                          alt="Bar Chart"
                          width={260}
                          height={268}
                          className="w-[120px] sm:w-[200px] lg:w-[260px] h-auto"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Chart Labels */}
                  <div className="flex items-center justify-center gap-4 sm:gap-8 lg:gap-[60px] mb-[12px] sm:mb-[16px] text-center">
                    <span className="font-inter text-[9px] sm:text-[10px] lg:text-[12px] font-medium leading-[14px] sm:leading-[16.8px] tracking-[-0.01em] text-white w-[30px] sm:w-[40px] lg:w-[50px]">Usage Today</span>
                    <span className="font-inter text-[9px] sm:text-[10px] lg:text-[12px] font-medium leading-[14px] sm:leading-[16.8px] tracking-[-0.01em] text-white w-[30px] sm:w-[40px] lg:w-[50px]">Average Time</span>
                    <span className="font-inter text-[9px] sm:text-[10px] lg:text-[12px] font-medium leading-[14px] sm:leading-[16.8px] tracking-[-0.01em] text-white w-[30px] sm:w-[40px] lg:w-[50px]">Success Rate</span>
                  </div>
                </div>

                {/* Legend */}
                <div className="flex flex-col gap-[4px] px-2 sm:px-0">
                  <div className="flex items-center gap-[8px]">
                    <div className="w-[18px] sm:w-[22px] h-[4px] sm:h-[5px] bg-[#FFDA44] rounded-[4px] shrink-0"></div>
                    <span className="font-inter text-[10px] sm:text-[12px] font-medium leading-[14px] sm:leading-[16.8px] tracking-[-0.01em] text-white">AR Measurement</span>
                  </div>
                  <div className="flex items-center gap-[8px]">
                    <div className="w-[18px] sm:w-[22px] h-[4px] sm:h-[5px] bg-[#5EE83B] rounded-[4px] shrink-0"></div>
                    <span className="font-inter text-[10px] sm:text-[12px] font-medium leading-[14px] sm:leading-[16.8px] tracking-[-0.01em] text-white">AI Mold Detection</span>
                  </div>
                </div>
              </div>

              {/* Activity Chart */}
              <div className="bg-[#1B2734] border-[0.5px] border-[#98989E] rounded-[8px] p-4 sm:p-[24px] order-2">
                <div className="mb-[16px] sm:mb-[22px]">
                  <h3 className="font-inter text-[14px] sm:text-[16px] font-medium leading-[22.4px] tracking-[-0.01em] text-white">Activity Chart</h3>
                </div>

                <div className="h-[120px] sm:h-[180px] lg:h-[240px] flex items-center justify-center mb-[16px] sm:mb-[22px]">
                  <Image
                    src="/images/pie-chart.svg"
                    alt="Pie Chart"
                    width={240}
                    height={240}
                    className="w-[120px] sm:w-[180px] lg:w-[240px] h-[120px] sm:h-[180px] lg:h-[240px] object-contain"
                  />
                </div>

                {/* Activity Legend */}
                <div className="space-y-[8px] sm:space-y-[12px] px-2 sm:px-0">
                  <div className="flex flex-col gap-[3px] sm:gap-[4px]">
                    <div className="flex items-center gap-[6px] sm:gap-[8px]">
                      <div className="w-[18px] sm:w-[22px] h-[4px] sm:h-[5px] bg-[#FF00FF] rounded-[4px] shrink-0"></div>
                      <span className="font-inter text-[9px] sm:text-[10px] lg:text-[12px] font-medium leading-[14px] sm:leading-[16.8px] tracking-[-0.01em] text-white">Property Distribution: 54% (540)</span>
                    </div>
                    <div className="ml-[24px] sm:ml-[30px] space-y-[6px] sm:space-y-[8px] lg:space-y-[12px]">
                      <span className="font-inter text-[9px] sm:text-[10px] lg:text-[12px] font-medium leading-[14px] sm:leading-[16.8px] tracking-[-0.01em] text-white block">Residential: 60%</span>
                      <span className="font-inter text-[9px] sm:text-[10px] lg:text-[12px] font-medium leading-[14px] sm:leading-[16.8px] tracking-[-0.01em] text-white block">Commercial: 40%</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-[3px] sm:gap-[4px]">
                    <div className="flex items-center gap-[6px] sm:gap-[8px]">
                      <div className="w-[18px] sm:w-[22px] h-[4px] sm:h-[5px] bg-[#FFDA44] rounded-[4px] shrink-0"></div>
                      <span className="font-inter text-[9px] sm:text-[10px] lg:text-[12px] font-medium leading-[14px] sm:leading-[16.8px] tracking-[-0.01em] text-white">Inspection Volume: 46% (200 inspections)</span>
                    </div>
                    <div className="ml-[24px] sm:ml-[30px]">
                      <span className="font-inter text-[9px] sm:text-[10px] lg:text-[12px] font-medium leading-[14px] sm:leading-[16.8px] tracking-[-0.01em] text-white">Average of 20 daily inspections</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* System Health & Recent Activity */}
          <div className="px-4 sm:px-[29px] pb-6">
            <div className="bg-[#1B2734] border-[0.5px] border-[#98989E] rounded-[8px] p-4 sm:p-[24px]">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-[12px] sm:mb-[16px] gap-3 sm:gap-0">
                <h3 className="font-inter text-[14px] sm:text-[16px] font-medium leading-[20px] sm:leading-[22.4px] tracking-[-0.01em] text-white">System Health & Recent Activity</h3>
                <button className="font-inter text-[12px] sm:text-[14px] lg:text-[16px] font-medium leading-[18px] sm:leading-[22.4px] tracking-[-0.01em] text-white self-start sm:self-auto hover:text-[#1D61E7] transition-colors">View All</button>
              </div>

              <div className="space-y-[6px] sm:space-y-[8px]">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-[8px] p-2 sm:p-0 rounded-[6px] sm:rounded-none bg-[#101922] sm:bg-transparent">
                  <div className="flex items-center gap-[6px] sm:gap-[8px] flex-1">
                    <div className="w-[10px] h-[10px] sm:w-[12px] sm:h-[12px] bg-[#D80027] rounded-full shrink-0"></div>
                    <span className="font-inter text-[12px] sm:text-[14px] lg:text-[16px] font-medium leading-[18px] sm:leading-[22.4px] tracking-[-0.01em] text-white">API Gateway</span>
                  </div>
                  <span className="font-inter text-[12px] sm:text-[14px] lg:text-[16px] font-medium leading-[18px] sm:leading-[22.4px] tracking-[-0.01em] text-white ml-4 sm:ml-0">Latency - 24ms</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-[8px] p-2 sm:p-0 rounded-[6px] sm:rounded-none bg-[#101922] sm:bg-transparent">
                  <div className="flex items-center gap-[6px] sm:gap-[8px] flex-1">
                    <div className="w-[10px] h-[10px] sm:w-[12px] sm:h-[12px] bg-[#5ED800] rounded-full shrink-0"></div>
                    <span className="font-inter text-[12px] sm:text-[14px] lg:text-[16px] font-medium leading-[18px] sm:leading-[22.4px] tracking-[-0.01em] text-white">System: Backup completed successfully</span>
                  </div>
                  <span className="font-inter text-[12px] sm:text-[14px] lg:text-[16px] font-medium leading-[18px] sm:leading-[22.4px] tracking-[-0.01em] text-white ml-4 sm:ml-0">14:30</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-[8px] p-2 sm:p-0 rounded-[6px] sm:rounded-none bg-[#101922] sm:bg-transparent">
                  <div className="flex items-center gap-[6px] sm:gap-[8px] flex-1">
                    <div className="w-[10px] h-[10px] sm:w-[12px] sm:h-[12px] bg-[#5ED800] rounded-full shrink-0"></div>
                    <span className="font-inter text-[12px] sm:text-[14px] lg:text-[16px] font-medium leading-[18px] sm:leading-[22.4px] tracking-[-0.01em] text-white">Database - Stable</span>
                  </div>
                  <span className="font-inter text-[12px] sm:text-[14px] lg:text-[16px] font-medium leading-[18px] sm:leading-[22.4px] tracking-[-0.01em] text-white ml-4 sm:ml-0">CPU - Load - 12%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}