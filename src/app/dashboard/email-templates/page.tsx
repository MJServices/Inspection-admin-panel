'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function EmailTemplatesPage() {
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

            {/* API & Integrations */}
            <div 
              onClick={() => {
                window.location.href = '/dashboard/api';
                setSidebarOpen(false);
              }}
              className="flex items-center gap-[12px] p-[12px] text-[#8A8A91] hover:text-white transition-colors cursor-pointer rounded-[8px] hover:bg-[#1B2734]"
            >
              <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                <Image src="/images/api-icon.svg" alt="API" width={24} height={24} />
              </div>
              <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em]">API & Integrations</span>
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
                <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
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
        <div className="px-4 sm:px-[29px] py-6">
          {/* Header Section with Title and Create New Button */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <h1 className="font-inter text-[20px] font-medium leading-[28px] tracking-[-0.02em] text-white mb-4 sm:mb-0">
              Email Template Manager
            </h1>
            <button className="bg-[#1D61E7] border border-white rounded-[10px] px-[24px] py-[10px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_2px_0px_rgba(37,62,167,0.48)] flex items-center gap-[10px] w-fit">
              <span className="font-inter text-[16px] font-medium leading-[22.4px] tracking-[-0.01em] text-white">+ Create New</span>
            </button>
          </div>

          {/* Email Templates Section */}
          <div className="space-y-4 mb-12">
            {/* Welcome Email */}
            <div className="bg-[#1B2734] border-[0.5px] border-[#98989E] rounded-[8px] p-[20px] flex items-center justify-between">
              <div className="flex-1">
                <h3 className="font-inter text-[16px] font-medium leading-[22.4px] tracking-[-0.02em] text-white mb-2">Welcome Email</h3>
                <p className="font-inter text-[14px] font-normal leading-[20px] tracking-[-0.01em] text-[#8A8A91]">Hi [Name], Welcome to the future of property inspections. We are thrilled to have [Name] on board. Your dashboard is...</p>
              </div>
              <div className="flex items-center gap-4 ml-6">
                <button className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-[#1D61E7] hover:text-blue-400 transition-colors">
                  Preview
                </button>
                <button className="bg-[#1B2734] border border-[#8A8A91] rounded-[8px] px-[16px] py-[8px] flex items-center gap-[8px] hover:bg-[#2A3441] transition-colors">
                  <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-white">Edit</span>
                  <Image src="/images/export-icon.svg" alt="Edit" width={16} height={16} />
                </button>
              </div>
            </div>

            {/* Inspection Report Ready */}
            <div className="bg-[#1B2734] border-[0.5px] border-[#98989E] rounded-[8px] p-[20px] flex items-center justify-between">
              <div className="flex-1">
                <h3 className="font-inter text-[16px] font-medium leading-[22.4px] tracking-[-0.02em] text-white mb-2">Inspection Report Ready</h3>
                <p className="font-inter text-[14px] font-normal leading-[20px] tracking-[-0.01em] text-[#8A8A91]">Hi [Name], The inspection for [Property Address] conducted on [Date] is now complete. Your detailed digital report, i...</p>
              </div>
              <div className="flex items-center gap-4 ml-6">
                <button className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-[#1D61E7] hover:text-blue-400 transition-colors">
                  Preview
                </button>
                <button className="bg-[#1B2734] border border-[#8A8A91] rounded-[8px] px-[16px] py-[8px] flex items-center gap-[8px] hover:bg-[#2A3441] transition-colors">
                  <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-white">Edit</span>
                  <Image src="/images/export-icon.svg" alt="Edit" width={16} height={16} />
                </button>
              </div>
            </div>

            {/* Subscription Receipt */}
            <div className="bg-[#1B2734] border-[0.5px] border-[#98989E] rounded-[8px] p-[20px] flex items-center justify-between">
              <div className="flex-1">
                <h3 className="font-inter text-[16px] font-medium leading-[22.4px] tracking-[-0.02em] text-white mb-2">Subscription Receipt</h3>
                <p className="font-inter text-[14px] font-normal leading-[20px] tracking-[-0.01em] text-[#8A8A91]">Hi [Name], This email is to confirm that we have successfully received your payment for [plan name] subscription. Yo...</p>
              </div>
              <div className="flex items-center gap-4 ml-6">
                <button className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-[#1D61E7] hover:text-blue-400 transition-colors">
                  Preview
                </button>
                <button className="bg-[#1B2734] border border-[#8A8A91] rounded-[8px] px-[16px] py-[8px] flex items-center gap-[8px] hover:bg-[#2A3441] transition-colors">
                  <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-white">Edit</span>
                  <Image src="/images/export-icon.svg" alt="Edit" width={16} height={16} />
                </button>
              </div>
            </div>

            {/* Password Reset */}
            <div className="bg-[#1B2734] border-[0.5px] border-[#98989E] rounded-[8px] p-[20px] flex items-center justify-between">
              <div className="flex-1">
                <h3 className="font-inter text-[16px] font-medium leading-[22.4px] tracking-[-0.02em] text-white mb-2">Password Reset</h3>
                <p className="font-inter text-[14px] font-normal leading-[20px] tracking-[-0.01em] text-[#8A8A91]">Hi [Name], We noticed a request to reset your password for your Keyperion Scan account. If you have made this requ...</p>
              </div>
              <div className="flex items-center gap-4 ml-6">
                <button className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-[#1D61E7] hover:text-blue-400 transition-colors">
                  Preview
                </button>
                <button className="bg-[#1B2734] border border-[#8A8A91] rounded-[8px] px-[16px] py-[8px] flex items-center gap-[8px] hover:bg-[#2A3441] transition-colors">
                  <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-white">Edit</span>
                  <Image src="/images/export-icon.svg" alt="Edit" width={16} height={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Push Notification Configuration */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-inter text-[18px] font-medium leading-[24px] tracking-[-0.02em] text-white">
                Push Notification Configuration
              </h2>
              <button className="bg-[#1D61E7] border border-white rounded-[8px] px-[16px] py-[8px] flex items-center gap-[8px]">
                <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-white">Edit</span>
                <Image src="/images/export-icon.svg" alt="Edit" width={16} height={16} />
              </button>
            </div>

            <div className="border-[0.5px] border-[#98989E] rounded-[8px] overflow-hidden">
              <div className="overflow-x-auto">
                {/* Table Header */}
                <div className="bg-[#1C2631] px-[16px] py-[12px] grid grid-cols-3 gap-6 min-w-[600px]">
                  <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Target Audience</span>
                  <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Message Preview</span>
                  <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Trigger Event</span>
                </div>

                {/* Table Rows */}
                <div className="bg-[#101922] min-w-[600px]">
                  {/* Row 1 */}
                  <div className="px-[16px] py-[12px] grid grid-cols-3 gap-6 border-b-[0.5px] border-[#98989E]">
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">All Inspectors</span>
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">New safety protocols updated</span>
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Manual (Admin)</span>
                  </div>

                  {/* Row 2 */}
                  <div className="px-[16px] py-[12px] grid grid-cols-3 gap-6 border-b-[0.5px] border-[#98989E]">
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Specific User</span>
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Your report is overdue</span>
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Time-based</span>
                  </div>

                  {/* Row 3 */}
                  <div className="px-[16px] py-[12px] grid grid-cols-3 gap-6">
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Active Field Team</span>
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Severe weather alert</span>
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">External</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* System Alert Rules */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-inter text-[18px] font-medium leading-[24px] tracking-[-0.02em] text-white">
                System Alert Rules
              </h2>
              <button className="bg-[#1D61E7] border border-white rounded-[8px] px-[16px] py-[8px] flex items-center gap-[8px]">
                <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-white">Edit</span>
                <Image src="/images/export-icon.svg" alt="Edit" width={16} height={16} />
              </button>
            </div>

            <div className="border-[0.5px] border-[#98989E] rounded-[8px] overflow-hidden">
              <div className="overflow-x-auto">
                {/* Table Header */}
                <div className="bg-[#1C2631] px-[16px] py-[12px] grid grid-cols-3 gap-6 min-w-[600px]">
                  <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Rule Name</span>
                  <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Trigger</span>
                  <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Action</span>
                </div>

                {/* Table Rows */}
                <div className="bg-[#101922] min-w-[600px]">
                  {/* Row 1 */}
                  <div className="px-[16px] py-[12px] grid grid-cols-3 gap-6 border-b-[0.5px] border-[#98989E]">
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Mold Alert</span>
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">AI detects mold &gt; 80% accuracy</span>
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Push to Manager</span>
                  </div>

                  {/* Row 2 */}
                  <div className="px-[16px] py-[12px] grid grid-cols-3 gap-6 border-b-[0.5px] border-[#98989E]">
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Storage Warning</span>
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Company hits 80% storage capacity</span>
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Email to Billing</span>
                  </div>

                  {/* Row 3 */}
                  <div className="px-[16px] py-[12px] grid grid-cols-3 gap-6">
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Daily Summary</span>
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">08:00am every weekday</span>
                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Email to All Admins</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}