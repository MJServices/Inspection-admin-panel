'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';

interface StorageStat {
    file_type: string;
    total_files: number;
    total_size: number;
    percentage_of_total: number;
}

interface FileRecord {
    id: string;
    filename: string;
    file_type: string;
    file_size: number;
    is_temporary: boolean;
    is_draft: boolean;
}

export default function FileStorageClient({
    initialStorageStats,
    initialFiles,
    initialTotalStorage
}: {
    initialStorageStats: StorageStat[];
    initialFiles: FileRecord[];
    initialTotalStorage: number;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [storageStats] = useState<StorageStat[]>(initialStorageStats);
    const [files, setFiles] = useState<FileRecord[]>(initialFiles);
    const [totalStorage] = useState(initialTotalStorage);

    const router = useRouter();
    const supabase = createClient();

    // Helper function to format bytes to human-readable format
    const formatBytes = (bytes: number, decimals = 2) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    };

    // Get storage stat by type
    const getStorageStat = (type: string) => {
        return storageStats.find(s => s.file_type === type) || {
            file_type: type,
            total_files: 0,
            total_size: 0,
            percentage_of_total: 0
        };
    };

    // Calculate temporary files stats
    const tempFiles = files.filter(f => f.is_temporary);
    const tempFilesSize = tempFiles.reduce((sum, f) => sum + f.file_size, 0);

    // Calculate draft files stats
    const draftFiles = files.filter(f => f.is_draft);
    const draftFilesSize = draftFiles.reduce((sum, f) => sum + f.file_size, 0);

    // Calculate cache (for demo purposes, using a percentage of temp files)
    const cacheSize = tempFilesSize * 0.6;

    const handleCleanTemporary = async () => {
        if (!confirm(`Are you sure you want to delete ${tempFiles.length} temporary files? This will free up ${formatBytes(tempFilesSize)}.`)) return;

        try {
            const tempFileIds = tempFiles.map(f => f.id);
            const { error } = await supabase
                .from('files')
                .delete()
                .in('id', tempFileIds);

            if (error) throw error;

            setFiles(files.filter(f => !f.is_temporary));
            alert(`Successfully deleted ${tempFiles.length} temporary files!`);
            router.refresh();
        } catch (error: any) {
            console.error('Error cleaning temporary files:', error);
            alert(`Failed to clean temporary files: ${error.message || 'Unknown error'}`);
        }
    };

    const handleCleanCache = async () => {
        alert('Cache cleaning functionality would be implemented here.');
    };

    const handleCleanDrafts = async () => {
        if (!confirm(`Are you sure you want to delete ${draftFiles.length} draft files? This will free up ${formatBytes(draftFilesSize)}.`)) return;

        try {
            const draftFileIds = draftFiles.map(f => f.id);
            const { error } = await supabase
                .from('files')
                .delete()
                .in('id', draftFileIds);

            if (error) throw error;

            setFiles(files.filter(f => !f.is_draft));
            alert(`Successfully deleted ${draftFiles.length} draft files!`);
            router.refresh();
        } catch (error: any) {
            console.error('Error cleaning draft files:', error);
            alert(`Failed to clean draft files: ${error.message || 'Unknown error'}`);
        }
    };

    const inspectionStat = getStorageStat('inspection_image');
    const arStat = getStorageStat('ar_3d_data');
    const pdfStat = getStorageStat('pdf_report');
    const backupStat = getStorageStat('system_backup');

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

                        {/* File & Storage - Active */}
                        <div className="flex items-center gap-[12px] p-[12px] bg-[#1D61E7] rounded-[8px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_4px_0px_rgba(37,62,167,0.5)]">
                            <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                                <Image src="/images/file-storage-icon.svg" alt="File Storage" width={24} height={24} />
                            </div>
                            <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em] text-white">File & Storage</span>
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
                <div className="px-4 sm:px-[29px] py-6">
                    {/* Header Section with Title and Export Button */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
                        <h1 className="font-inter text-[20px] font-medium leading-[28px] tracking-[-0.02em] text-white mb-4 sm:mb-0">
                            File & Storage
                        </h1>
                        <button className="bg-[#1D61E7] border border-white rounded-[10px] px-[24px] py-[10px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_2px_0px_rgba(37,62,167,0.48)] flex items-center gap-[10px] w-fit">
                            <span className="font-inter text-[16px] font-medium leading-[22.4px] tracking-[-0.01em] text-white">Export</span>
                            <Image src="/images/export-icon.svg" alt="Export" width={18} height={18} />
                        </button>
                    </div>

                    {/* Storage Overview Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {/* Inspection Images */}
                        <div className="bg-[#1D61E7] rounded-[8px] p-[16px]">
                            <div className="mb-[8px]">
                                <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Inspection Images</span>
                            </div>
                            <div className="mb-[4px]">
                                <span className="font-inter text-[32px] font-bold leading-[40px] tracking-[-0.02em] text-white">{formatBytes(inspectionStat.total_size)}</span>
                            </div>
                            <div>
                                <span className="font-inter text-[12px] font-medium leading-[16.8px] tracking-[-0.01em] text-white opacity-80">
                                    {inspectionStat.total_files.toLocaleString()} • {inspectionStat.percentage_of_total.toFixed(0)}% of total storage
                                </span>
                            </div>
                        </div>

                        {/* AR 3D Data */}
                        <div className="bg-[#1D61E7] rounded-[8px] p-[16px]">
                            <div className="mb-[8px]">
                                <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">AR 3D Data</span>
                            </div>
                            <div className="mb-[4px]">
                                <span className="font-inter text-[32px] font-bold leading-[40px] tracking-[-0.02em] text-white">{formatBytes(arStat.total_size)}</span>
                            </div>
                            <div>
                                <span className="font-inter text-[12px] font-medium leading-[16.8px] tracking-[-0.01em] text-white opacity-80">
                                    {arStat.total_files.toLocaleString()} • {arStat.percentage_of_total.toFixed(0)}% of total storage
                                </span>
                            </div>
                        </div>

                        {/* PDF Reports */}
                        <div className="bg-[#1D61E7] rounded-[8px] p-[16px]">
                            <div className="mb-[8px]">
                                <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">PDF Reports</span>
                            </div>
                            <div className="mb-[4px]">
                                <span className="font-inter text-[32px] font-bold leading-[40px] tracking-[-0.02em] text-white">{formatBytes(pdfStat.total_size)}</span>
                            </div>
                            <div>
                                <span className="font-inter text-[12px] font-medium leading-[16.8px] tracking-[-0.01em] text-white opacity-80">
                                    {pdfStat.total_files.toLocaleString()} • {pdfStat.percentage_of_total.toFixed(0)}% of total storage
                                </span>
                            </div>
                        </div>

                        {/* System Backups */}
                        <div className="bg-[#1D61E7] rounded-[8px] p-[16px]">
                            <div className="mb-[8px]">
                                <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">System Backups</span>
                            </div>
                            <div className="mb-[4px]">
                                <span className="font-inter text-[32px] font-bold leading-[40px] tracking-[-0.02em] text-white">{formatBytes(backupStat.total_size)}</span>
                            </div>
                            <div>
                                <span className="font-inter text-[12px] font-medium leading-[16.8px] tracking-[-0.01em] text-white opacity-80">
                                    {backupStat.total_files.toLocaleString()} • {backupStat.percentage_of_total.toFixed(0)}% of total storage
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* File Maintenance Section */}
                    <div className="bg-[#1B2734] border-[0.5px] border-[#98989E] rounded-[8px] p-[24px] mb-8">
                        <div className="mb-[24px]">
                            <h2 className="font-inter text-[18px] font-medium leading-[24px] tracking-[-0.02em] text-white">File Maintenance</h2>
                        </div>

                        <div className="space-y-[24px]">
                            {/* Unfinished Photos */}
                            <div className="flex items-center justify-between">
                                <div className="flex-1">
                                    <div className="mb-[8px]">
                                        <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">
                                            Unfinished Photos ({tempFiles.length})
                                        </span>
                                    </div>
                                    <div className="w-full bg-[#101922] rounded-[4px] h-[8px]">
                                        <div className="bg-[#FF6B35] h-[8px] rounded-[4px]" style={{ width: tempFiles.length > 0 ? '75%' : '0%' }}></div>
                                    </div>
                                </div>
                                <div className="ml-[24px] text-right">
                                    <div className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">
                                        Potential Savings: {formatBytes(tempFilesSize)}
                                    </div>
                                    <button
                                        onClick={handleCleanTemporary}
                                        disabled={tempFiles.length === 0}
                                        className="font-inter text-[12px] font-medium leading-[16.8px] tracking-[-0.01em] text-[#1D61E7] hover:text-blue-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Clean
                                    </button>
                                </div>
                            </div>

                            {/* Temporary Cache */}
                            <div className="flex items-center justify-between">
                                <div className="flex-1">
                                    <div className="mb-[8px]">
                                        <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Temporary Cache</span>
                                    </div>
                                    <div className="w-full bg-[#101922] rounded-[4px] h-[8px]">
                                        <div className="bg-[#FF1493] h-[8px] rounded-[4px]" style={{ width: cacheSize > 0 ? '60%' : '0%' }}></div>
                                    </div>
                                </div>
                                <div className="ml-[24px] text-right">
                                    <div className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">
                                        Potential Savings: {formatBytes(cacheSize)}
                                    </div>
                                    <button
                                        onClick={handleCleanCache}
                                        className="font-inter text-[12px] font-medium leading-[16.8px] tracking-[-0.01em] text-[#1D61E7] hover:text-blue-400 transition-colors"
                                    >
                                        Clean
                                    </button>
                                </div>
                            </div>

                            {/* Old Version Drafts */}
                            <div className="flex items-center justify-between">
                                <div className="flex-1">
                                    <div className="mb-[8px]">
                                        <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">
                                            Old Version Drafts ({draftFiles.length})
                                        </span>
                                    </div>
                                    <div className="w-full bg-[#101922] rounded-[4px] h-[8px]">
                                        <div className="bg-[#7ED321] h-[8px] rounded-[4px]" style={{ width: draftFiles.length > 0 ? '40%' : '0%' }}></div>
                                    </div>
                                </div>
                                <div className="ml-[24px] text-right">
                                    <div className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">
                                        Potential Savings: {formatBytes(draftFilesSize)}
                                    </div>
                                    <button
                                        onClick={handleCleanDrafts}
                                        disabled={draftFiles.length === 0}
                                        className="font-inter text-[12px] font-medium leading-[16.8px] tracking-[-0.01em] text-[#1D61E7] hover:text-blue-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Clean
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Storage Limits Table */}
                    <div>
                        <h2 className="font-inter text-[18px] font-medium leading-[24px] tracking-[-0.02em] text-white mb-6">
                            Storage Limits
                        </h2>

                        <div className="border-[0.5px] border-[#98989E] rounded-[8px] overflow-hidden">
                            {/* Table Header */}
                            <div className="bg-[#1C2631] px-[16px] py-[12px] grid grid-cols-4 gap-6">
                                <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Name</span>
                                <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Plan</span>
                                <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Storage Used</span>
                                <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Storage Limit</span>
                            </div>

                            {/* Table Row */}
                            <div className="bg-[#101922]">
                                <div className="px-[16px] py-[12px] grid grid-cols-4 gap-6">
                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Apex Realty</span>
                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">Basic</span>
                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">{formatBytes(totalStorage)}</span>
                                    <span className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.02em] text-white">100 GB</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
