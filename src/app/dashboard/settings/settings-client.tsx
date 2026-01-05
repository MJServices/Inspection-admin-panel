'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';

interface UserSettings {
    id: string;
    user_id: string;
    primary_language: string;
    timezone: string;
    currency: string;
    maintenance_mode_enabled: boolean;
    maintenance_message: string;
}

export default function SettingsClient({
    initialSettings
}: {
    initialSettings: UserSettings | null;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [settings, setSettings] = useState<UserSettings | null>(initialSettings);
    const [maintenanceMode, setMaintenanceMode] = useState(initialSettings?.maintenance_mode_enabled || false);
    const [maintenanceMessage, setMaintenanceMessage] = useState(initialSettings?.maintenance_message || '');
    const [isEditingMessage, setIsEditingMessage] = useState(false);

    const router = useRouter();
    const supabase = createClient();

    const handleSettingChange = async (field: string, value: string) => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { error } = await supabase
                .from('user_settings')
                .update({ [field]: value, updated_at: new Date().toISOString() })
                .eq('user_id', user.id);

            if (error) throw error;

            setSettings(prev => prev ? { ...prev, [field]: value } : null);
            router.refresh();
        } catch (error: any) {
            console.error('Error updating setting:', error);
            alert(`Failed to update setting: ${error.message || 'Unknown error'}`);
        }
    };

    const handleMaintenanceModeToggle = async () => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const newValue = !maintenanceMode;
            const { error } = await supabase
                .from('user_settings')
                .update({
                    maintenance_mode_enabled: newValue,
                    updated_at: new Date().toISOString()
                })
                .eq('user_id', user.id);

            if (error) throw error;

            setMaintenanceMode(newValue);
            router.refresh();
        } catch (error: any) {
            console.error('Error toggling maintenance mode:', error);
            alert(`Failed to toggle maintenance mode: ${error.message || 'Unknown error'}`);
        }
    };

    const handleSaveMaintenanceMessage = async () => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { error } = await supabase
                .from('user_settings')
                .update({
                    maintenance_message: maintenanceMessage,
                    updated_at: new Date().toISOString()
                })
                .eq('user_id', user.id);

            if (error) throw error;

            setIsEditingMessage(false);
            router.refresh();
        } catch (error: any) {
            console.error('Error updating maintenance message:', error);
            alert(`Failed to update message: ${error.message || 'Unknown error'}`);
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
                    {/* Settings & Reports - Active */}
                    <div
                        onClick={() => {
                            window.location.href = '/dashboard/settings';
                            setSidebarOpen(false);
                        }}
                        className="flex items-center gap-[12px] p-[12px] bg-[#1D61E7] rounded-[8px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_4px_0px_rgba(37,62,167,0.5)] cursor-pointer"
                    >
                        <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                            <Image src="/images/settings-icon.svg" alt="Settings" width={24} height={24} />
                        </div>
                        <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em] text-white">Settings & Reports</span>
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
                <div className="px-4 sm:px-[29px] py-6">
                    {/* Header Section with Title and Export Button */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
                        <h1 className="font-inter text-[18px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em] text-white mb-4 sm:mb-0">
                            Settings & Reports
                        </h1>
                        <button className="bg-[#1D61E7] border border-white rounded-[10px] px-4 sm:px-[24px] py-[10px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_2px_0px_rgba(37,62,167,0.48)] flex items-center justify-center gap-[10px] w-full sm:w-fit">
                            <span className="font-inter text-[14px] sm:text-[16px] font-medium leading-[20px] sm:leading-[22.4px] tracking-[-0.01em] text-white">Export</span>
                            <Image src="/images/export-icon.svg" alt="Export" width={18} height={18} />
                        </button>
                    </div>

                    {/* Settings Configuration */}
                    <div className="bg-[#1B2734] border-[0.5px] border-[#98989E] rounded-[8px] p-4 sm:p-[24px] mb-6 sm:mb-8">
                        <div className="space-y-4 sm:space-y-[20px]">
                            {/* Primary Language */}
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
                                <span className="font-inter text-[14px] sm:text-[16px] font-medium leading-[20px] sm:leading-[22.4px] tracking-[-0.02em] text-white">Primary Language</span>
                                <div className="relative w-full sm:w-auto">
                                    <select
                                        value={settings?.primary_language || 'en-us'}
                                        onChange={(e) => handleSettingChange('primary_language', e.target.value)}
                                        className="bg-[#101922] border border-[#8A8A91] rounded-[8px] px-[16px] py-[8px] font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-white appearance-none pr-[40px] cursor-pointer w-full sm:w-auto min-w-[160px]"
                                    >
                                        <option value="en-us">English (US)</option>
                                        <option value="en-uk">English (UK)</option>
                                        <option value="es">Spanish</option>
                                        <option value="fr">French</option>
                                    </select>
                                    <div className="absolute right-[12px] top-1/2 transform -translate-y-1/2 pointer-events-none">
                                        <Image src="/images/dropdown-arrow.svg" alt="Dropdown" width={16} height={16} />
                                    </div>
                                </div>
                            </div>

                            {/* Time Zone */}
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
                                <span className="font-inter text-[14px] sm:text-[16px] font-medium leading-[20px] sm:leading-[22.4px] tracking-[-0.02em] text-white">Time Zone</span>
                                <div className="relative w-full sm:w-auto">
                                    <select
                                        value={settings?.timezone || 'gmt+0'}
                                        onChange={(e) => handleSettingChange('timezone', e.target.value)}
                                        className="bg-[#101922] border border-[#8A8A91] rounded-[8px] px-[16px] py-[8px] font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-white appearance-none pr-[40px] cursor-pointer w-full sm:w-auto min-w-[160px]"
                                    >
                                        <option value="gmt+1">(GMT +01:00)</option>
                                        <option value="gmt+0">(GMT +00:00)</option>
                                        <option value="gmt-5">(GMT -05:00)</option>
                                        <option value="gmt-8">(GMT -08:00)</option>
                                    </select>
                                    <div className="absolute right-[12px] top-1/2 transform -translate-y-1/2 pointer-events-none">
                                        <Image src="/images/dropdown-arrow.svg" alt="Dropdown" width={16} height={16} />
                                    </div>
                                </div>
                            </div>

                            {/* Currency */}
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
                                <span className="font-inter text-[14px] sm:text-[16px] font-medium leading-[20px] sm:leading-[22.4px] tracking-[-0.02em] text-white">Currency</span>
                                <div className="relative w-full sm:w-auto">
                                    <select
                                        value={settings?.currency || 'usd'}
                                        onChange={(e) => handleSettingChange('currency', e.target.value)}
                                        className="bg-[#101922] border border-[#8A8A91] rounded-[8px] px-[16px] py-[8px] font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-white appearance-none pr-[40px] cursor-pointer w-full sm:w-auto min-w-[160px]"
                                    >
                                        <option value="usd">USD ($)</option>
                                        <option value="eur">EUR (€)</option>
                                        <option value="gbp">GBP (£)</option>
                                        <option value="cad">CAD ($)</option>
                                    </select>
                                    <div className="absolute right-[12px] top-1/2 transform -translate-y-1/2 pointer-events-none">
                                        <Image src="/images/dropdown-arrow.svg" alt="Dropdown" width={16} height={16} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Maintenance Mode */}
                    <div className="bg-[#1B2734] border-[0.5px] border-[#98989E] rounded-[8px] p-4 sm:p-[24px]">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-3 sm:gap-0">
                            <span className="font-inter text-[16px] sm:text-[18px] font-medium leading-[22.4px] sm:leading-[24px] tracking-[-0.02em] text-white">Maintenance Mode</span>
                            <div className="relative">
                                <input
                                    type="checkbox"
                                    checked={maintenanceMode}
                                    onChange={handleMaintenanceModeToggle}
                                    className="sr-only"
                                />
                                <div
                                    onClick={handleMaintenanceModeToggle}
                                    className={`w-[52px] h-[28px] rounded-full cursor-pointer transition-colors duration-200 ${maintenanceMode ? 'bg-[#5EE83B]' : 'bg-[#8A8A91]'
                                        }`}
                                >
                                    <div
                                        className={`w-[24px] h-[24px] bg-white rounded-full shadow-md transform transition-transform duration-200 mt-[2px] ${maintenanceMode ? 'translate-x-[26px]' : 'translate-x-[2px]'
                                            }`}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                            {isEditingMessage ? (
                                <div className="flex-1 flex gap-2">
                                    <textarea
                                        value={maintenanceMessage}
                                        onChange={(e) => setMaintenanceMessage(e.target.value)}
                                        className="flex-1 bg-[#101922] border border-[#8A8A91] rounded-[8px] px-[12px] py-[8px] font-inter text-[12px] sm:text-[14px] font-normal leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white resize-none"
                                        rows={3}
                                    />
                                    <button
                                        onClick={handleSaveMaintenanceMessage}
                                        className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-[#1D61E7] hover:text-blue-400 transition-colors self-start"
                                    >
                                        Save
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <p className="font-inter text-[12px] sm:text-[14px] font-normal leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91] flex-1">
                                        "{maintenanceMessage}"
                                    </p>
                                    <button
                                        onClick={() => setIsEditingMessage(true)}
                                        className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-[#1D61E7] hover:text-blue-400 transition-colors self-start sm:self-center"
                                    >
                                        Edit
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
