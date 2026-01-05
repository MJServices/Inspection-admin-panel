'use client';

import { useState } from 'react';
import Image from 'next/image';

interface AuditLog {
    id: string;
    user_name: string;
    user_email: string;
    ip_address: string;
    location: string;
    device: string;
    plan_type: string;
    created_at: string;
}

interface RetentionPolicy {
    id: string;
    data_type: string;
    retention_period: string;
    action_after_expiry: string;
}

interface ThreatAlert {
    id: string;
    email: string;
    ip_address: string;
    location: string;
    failed_attempts: number;
    threat_level: string;
    recommended_action: string;
}

export default function SecurityClient({
    initialAuditLogs,
    initialRetentionPolicies,
    initialThreatAlerts
}: {
    initialAuditLogs: AuditLog[];
    initialRetentionPolicies: RetentionPolicy[];
    initialThreatAlerts: ThreatAlert[];
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('Access & Login Logs');

    // Helper function to format time ago
    const formatTimeAgo = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);

        if (diffMins < 1) return '1 min ago';
        if (diffMins < 60) return `${diffMins} min ago`;
        if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
        return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    };

    // Helper function to get plan badge color
    const getPlanColor = (plan: string) => {
        switch (plan?.toLowerCase()) {
            case 'basic': return 'bg-[#1D61E7]';
            case 'professional': return 'bg-[#FF9500]';
            case 'enterprise': return 'bg-[#5EE83B] text-black';
            default: return 'bg-[#1D61E7]';
        }
    };

    // Helper function to get threat level color
    const getThreatColor = (level: string) => {
        switch (level?.toLowerCase()) {
            case 'normal': return 'bg-[#5EE83B]';
            case 'medium': return 'bg-[#FF9500]';
            case 'high': return 'bg-[#FF3B30]';
            case 'critical': return 'bg-[#D80027]';
            default: return 'bg-[#5EE83B]';
        }
    };

    // Capitalize first letter
    const capitalize = (str: string) => str?.charAt(0).toUpperCase() + str?.slice(1) || '';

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

                    {/* Security & Compliance - Active */}
                    <div className="flex items-center gap-[12px] p-[12px] bg-[#1D61E7] rounded-[8px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_4px_0px_rgba(37,62,167,0.5)]">
                        <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                            <Image src="/images/security-icon.svg" alt="Security" width={24} height={24} />
                        </div>
                        <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em] text-white">Security & Compliance</span>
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
                <div className="px-4 sm:px-[29px] py-6">
                    {/* Header Section with Tabs and Edit Button */}
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
                        {/* Tabs */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 mb-4 lg:mb-0">
                            <button
                                onClick={() => setActiveTab('Access & Login Logs')}
                                className={`font-inter text-[16px] sm:text-[18px] font-medium leading-[24px] tracking-[-0.02em] pb-2 border-b-2 transition-colors text-left ${activeTab === 'Access & Login Logs'
                                        ? 'text-white border-[#1D61E7]'
                                        : 'text-[#8A8A91] border-transparent hover:text-white'
                                    }`}
                            >
                                Access & Login Logs
                            </button>
                            <button
                                onClick={() => setActiveTab('Data Retention')}
                                className={`font-inter text-[16px] sm:text-[18px] font-medium leading-[24px] tracking-[-0.02em] pb-2 border-b-2 transition-colors text-left ${activeTab === 'Data Retention'
                                        ? 'text-white border-[#1D61E7]'
                                        : 'text-[#8A8A91] border-transparent hover:text-white'
                                    }`}
                            >
                                Data Retention
                            </button>
                        </div>

                        {/* Edit Button */}
                        <button className="bg-[#1D61E7] border border-white rounded-[10px] px-4 sm:px-[24px] py-[10px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_2px_0px_rgba(37,62,167,0.48)] flex items-center justify-center gap-[10px] w-full sm:w-fit">
                            <span className="font-inter text-[14px] sm:text-[16px] font-medium leading-[22.4px] tracking-[-0.01em] text-white">Edit</span>
                            <Image src="/images/export-icon.svg" alt="Edit" width={18} height={18} />
                        </button>
                    </div>

                    {/* Access & Login Logs Table */}
                    {activeTab === 'Access & Login Logs' && (
                        <div className="mb-12">
                            <div className="border-[0.5px] border-[#98989E] rounded-[8px] overflow-hidden">
                                {/* Desktop Table Layout */}
                                <div className="hidden lg:block">
                                    {/* Table Header */}
                                    <div className="bg-[#1C2631] px-[16px] py-[12px] grid grid-cols-6 gap-4">
                                        <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">User</span>
                                        <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">IP Address</span>
                                        <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Location</span>
                                        <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Device</span>
                                        <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Time</span>
                                        <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Plan</span>
                                    </div>

                                    {/* Table Rows */}
                                    <div className="bg-[#101922]">
                                        {initialAuditLogs.length > 0 ? (
                                            initialAuditLogs.map((log, index) => (
                                                <div key={log.id} className={`px-[16px] py-[12px] grid grid-cols-6 gap-4 ${index < initialAuditLogs.length - 1 ? 'border-b-[0.5px] border-[#98989E]' : ''}`}>
                                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">{log.user_name}</span>
                                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">{log.ip_address}</span>
                                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">{log.location}</span>
                                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">{log.device}</span>
                                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">{formatTimeAgo(log.created_at)}</span>
                                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">{capitalize(log.plan_type)}</span>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="px-[16px] py-[24px] text-center">
                                                <span className="font-inter text-[14px] text-[#8A8A91]">No login logs available</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Mobile Cards Layout */}
                                <div className="block lg:hidden">
                                    <div className="bg-[#1C2631] px-4 py-3">
                                        <h3 className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Access & Login Logs</h3>
                                    </div>

                                    <div className="bg-[#101922] divide-y divide-[#98989E]">
                                        {initialAuditLogs.length > 0 ? (
                                            initialAuditLogs.map((log) => (
                                                <div key={log.id} className="p-4 space-y-3">
                                                    <div className="flex items-center justify-between">
                                                        <span className="font-inter text-[14px] font-medium text-white">{log.user_name}</span>
                                                        <span className={`font-inter text-[12px] px-2 py-1 rounded text-white ${getPlanColor(log.plan_type)}`}>
                                                            {capitalize(log.plan_type)}
                                                        </span>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <div className="flex justify-between">
                                                            <span className="font-inter text-[12px] text-[#8A8A91]">IP Address:</span>
                                                            <span className="font-inter text-[12px] text-white">{log.ip_address}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="font-inter text-[12px] text-[#8A8A91]">Location:</span>
                                                            <span className="font-inter text-[12px] text-white">{log.location}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="font-inter text-[12px] text-[#8A8A91]">Device:</span>
                                                            <span className="font-inter text-[12px] text-white">{log.device}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="font-inter text-[12px] text-[#8A8A91]">Time:</span>
                                                            <span className="font-inter text-[12px] text-white">{formatTimeAgo(log.created_at)}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="p-4 text-center">
                                                <span className="font-inter text-[12px] text-[#8A8A91]">No login logs available</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Data Retention Table */}
                    {activeTab === 'Data Retention' && (
                        <div className="mb-12">
                            <div className="border-[0.5px] border-[#98989E] rounded-[8px] overflow-hidden">
                                {/* Desktop Table Layout */}
                                <div className="hidden lg:block">
                                    <div className="overflow-x-auto">
                                        {/* Table Header */}
                                        <div className="bg-[#1C2631] px-[16px] py-[12px] grid grid-cols-3 gap-6 min-w-[600px]">
                                            <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Data Type</span>
                                            <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Retention Period</span>
                                            <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Action After Expiry</span>
                                        </div>

                                        {/* Table Rows */}
                                        <div className="bg-[#101922] min-w-[600px]">
                                            {initialRetentionPolicies.map((policy, index) => (
                                                <div key={policy.id} className={`px-[16px] py-[12px] grid grid-cols-3 gap-6 ${index < initialRetentionPolicies.length - 1 ? 'border-b-[0.5px] border-[#98989E]' : ''}`}>
                                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">{policy.data_type}</span>
                                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">{policy.retention_period}</span>
                                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">{policy.action_after_expiry}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Mobile Cards Layout */}
                                <div className="block lg:hidden">
                                    <div className="bg-[#1C2631] px-4 py-3">
                                        <h3 className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Data Retention</h3>
                                    </div>

                                    <div className="bg-[#101922] divide-y divide-[#98989E]">
                                        {initialRetentionPolicies.map((policy) => (
                                            <div key={policy.id} className="p-4 space-y-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="font-inter text-[14px] font-medium text-white">{policy.data_type}</span>
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="flex justify-between">
                                                        <span className="font-inter text-[12px] text-[#8A8A91]">Retention Period:</span>
                                                        <span className="font-inter text-[12px] text-white">{policy.retention_period}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="font-inter text-[12px] text-[#8A8A91]">Action After Expiry:</span>
                                                        <span className="font-inter text-[12px] text-white">{policy.action_after_expiry}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Threat Monitoring Section - Only show on Access & Login Logs tab */}
                    {activeTab === 'Access & Login Logs' && initialThreatAlerts.length > 0 && (
                        <div>
                            <h2 className="font-inter text-[18px] font-medium leading-[24px] tracking-[-0.02em] text-white mb-6">
                                Threat Monitoring
                            </h2>

                            <div className="border-[0.5px] border-[#98989E] rounded-[8px] overflow-hidden">
                                {/* Desktop Table Layout */}
                                <div className="hidden lg:block">
                                    <div className="overflow-x-auto">
                                        {/* Table Header */}
                                        <div className="bg-[#1C2631] px-[16px] py-[12px] grid grid-cols-12 gap-4 min-w-[800px]">
                                            <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white col-span-3">Email</span>
                                            <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white col-span-2">IP Address</span>
                                            <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white col-span-2">Location</span>
                                            <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white col-span-1">Attempts</span>
                                            <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white col-span-2">Action</span>
                                            <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white col-span-2">Frequency</span>
                                        </div>

                                        {/* Table Rows */}
                                        <div className="bg-[#101922] min-w-[800px]">
                                            {initialThreatAlerts.map((threat, index) => (
                                                <div key={threat.id} className={`px-[16px] py-[12px] grid grid-cols-12 gap-4 ${index < initialThreatAlerts.length - 1 ? 'border-b-[0.5px] border-[#98989E]' : ''}`}>
                                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white col-span-3 truncate">{threat.email}</span>
                                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white col-span-2">{threat.ip_address}</span>
                                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white col-span-2">{threat.location}</span>
                                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white col-span-1">{threat.failed_attempts}</span>
                                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white col-span-2">{threat.recommended_action}</span>
                                                    <div className="flex items-center gap-2 col-span-2">
                                                        <div className={`w-[8px] h-[8px] rounded-full ${getThreatColor(threat.threat_level)}`}></div>
                                                        <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">{capitalize(threat.threat_level)}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Mobile Cards Layout */}
                                <div className="block lg:hidden">
                                    <div className="bg-[#1C2631] px-4 py-3">
                                        <h3 className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Threat Monitoring</h3>
                                    </div>

                                    <div className="bg-[#101922] divide-y divide-[#98989E]">
                                        {initialThreatAlerts.map((threat) => (
                                            <div key={threat.id} className="p-4 space-y-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="font-inter text-[14px] font-medium text-white truncate">{threat.email}</span>
                                                    <div className="flex items-center gap-2">
                                                        <div className={`w-[8px] h-[8px] rounded-full ${getThreatColor(threat.threat_level)}`}></div>
                                                        <span className="font-inter text-[12px] text-white">{capitalize(threat.threat_level)}</span>
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="flex justify-between">
                                                        <span className="font-inter text-[12px] text-[#8A8A91]">IP Address:</span>
                                                        <span className="font-inter text-[12px] text-white">{threat.ip_address}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="font-inter text-[12px] text-[#8A8A91]">Location:</span>
                                                        <span className="font-inter text-[12px] text-white">{threat.location}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="font-inter text-[12px] text-[#8A8A91]">Attempts:</span>
                                                        <span className="font-inter text-[12px] text-white">{threat.failed_attempts}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="font-inter text-[12px] text-[#8A8A91]">Action:</span>
                                                        <span className="font-inter text-[12px] text-white">{threat.recommended_action}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
