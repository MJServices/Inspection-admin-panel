'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';

interface MoldDetection {
    id: string;
    title: string;
    description?: string;
    property_id?: string;
    room_name?: string;
    location_details?: string;
    mold_detected: boolean;
    confidence_score?: number;
    severity: string;
    mold_type?: string;
    affected_area_sqm?: number;
    ai_model?: string;
    analysis_status: string;
    recommendations?: string;
    detected_at: string;
    property?: {
        name: string;
    };
}

interface Property {
    id: string;
    name: string;
}

export default function MoldDetectionClient({
    initialDetections,
    initialProperties
}: {
    initialDetections: MoldDetection[];
    initialProperties: Property[];
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [detections, setDetections] = useState<MoldDetection[]>(initialDetections);
    const [properties] = useState<Property[]>(initialProperties);
    const [showAddModal, setShowAddModal] = useState(false);
    const [selectedDetection, setSelectedDetection] = useState<MoldDetection | null>(null);

    const router = useRouter();
    const supabase = createClient();

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case 'critical': return '#D80027';
            case 'high': return '#FF6B00';
            case 'medium': return '#FFA500';
            case 'low': return '#5EE83B';
            default: return '#8A8A91';
        }
    };

    const handleAddDetection = async (formData: any) => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                alert('You must be logged in');
                return;
            }

            const newDetection = {
                title: formData.title,
                description: formData.description || null,
                property_id: formData.property_id || null,
                room_name: formData.room_name || null,
                location_details: formData.location_details || null,
                mold_detected: formData.mold_detected || false,
                confidence_score: formData.confidence_score ? parseFloat(formData.confidence_score) : null,
                severity: formData.severity || 'low',
                mold_type: formData.mold_type || null,
                affected_area_sqm: formData.affected_area_sqm ? parseFloat(formData.affected_area_sqm) : null,
                ai_model: 'MoldNet-v2',
                analysis_status: 'completed',
                recommendations: formData.recommendations || null,
                detected_by: user.id
            };

            const { data, error } = await supabase
                .from('mold_detections')
                .insert([newDetection])
                .select(`
          *,
          property:properties(name)
        `)
                .single();

            if (error) throw error;

            setDetections([data, ...detections]);
            setShowAddModal(false);
            router.refresh();
        } catch (error: any) {
            console.error('Error adding detection:', error);
            alert(`Failed to add detection: ${error.message || 'Unknown error'}`);
        }
    };

    const handleDeleteDetection = async (id: string) => {
        if (!confirm('Are you sure you want to delete this detection?')) return;

        try {
            const { error } = await supabase
                .from('mold_detections')
                .delete()
                .eq('id', id);

            if (error) throw error;

            setDetections(detections.filter(d => d.id !== id));
            setSelectedDetection(null);
            router.refresh();
        } catch (error: any) {
            console.error('Error deleting detection:', error);
            alert(`Failed to delete detection: ${error.message || 'Unknown error'}`);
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

                        {/* AI Mold Detection - Active */}
                        <div className="flex items-center gap-[12px] p-[12px] bg-[#1D61E7] rounded-[8px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_4px_0px_rgba(37,62,167,0.5)]">
                            <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                                <Image src="/images/mold-detection-icon.svg" alt="Mold Detection" width={24} height={24} />
                            </div>
                            <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em] text-white">AI Mold Detection</span>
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
                        <span className="font-inter text-[16px] sm:text-[18px] font-medium leading-[24px] tracking-[-0.02em] text-white">Welcome, James</span>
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
                <div className="px-4 sm:px-[29px] py-4 sm:py-6">
                    {/* Header Section with Title and Add Button */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
                        <h1 className="font-inter text-[18px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em] text-white mb-4 sm:mb-0">
                            AI Mold Detection History
                        </h1>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="bg-[#1D61E7] border border-white rounded-[10px] px-4 sm:px-[24px] py-[10px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_2px_0px_rgba(37,62,167,0.48)] flex items-center justify-center gap-[10px] w-full sm:w-fit"
                        >
                            <span className="font-inter text-[14px] sm:text-[16px] font-medium leading-[20px] sm:leading-[22.4px] tracking-[-0.01em] text-white">New Detection</span>
                        </button>
                    </div>

                    {/* Detections Table */}
                    <div className="bg-[#1B2734] border border-[#2A3441] rounded-[12px] sm:rounded-[16px] p-4 sm:p-6">
                        <h3 className="font-inter text-[16px] sm:text-[18px] font-semibold leading-[22px] sm:leading-[24px] tracking-[-0.02em] text-white mb-4 sm:mb-6">
                            Recent Detections
                        </h3>

                        {/* Desktop Table View */}
                        <div className="hidden sm:block overflow-x-auto">
                            {/* Table Header */}
                            <div className="grid grid-cols-6 gap-4 p-3 sm:p-4 bg-[#0C151F] rounded-t-[8px] sm:rounded-t-[12px] border border-[#2A3441]">
                                <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                                    Title
                                </div>
                                <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                                    Property/Room
                                </div>
                                <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                                    Mold Detected
                                </div>
                                <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                                    Confidence
                                </div>
                                <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                                    Severity
                                </div>
                                <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                                    Date
                                </div>
                            </div>

                            {/* Table Rows */}
                            {detections.length === 0 ? (
                                <div className="p-8 text-center border-l border-r border-b border-[#2A3441] rounded-b-[12px]">
                                    <p className="font-inter text-[14px] text-[#8A8A91]">No detections yet. Create your first detection!</p>
                                </div>
                            ) : (
                                detections.map((detection) => (
                                    <div
                                        key={detection.id}
                                        onClick={() => setSelectedDetection(detection)}
                                        className="grid grid-cols-6 gap-4 p-3 sm:p-4 border-l border-r border-b border-[#2A3441] hover:bg-[#0C151F] transition-colors last:rounded-b-[8px] sm:last:rounded-b-[12px] cursor-pointer"
                                    >
                                        <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                                            {detection.title}
                                        </div>
                                        <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                                            {detection.property?.name || detection.room_name || 'N/A'}
                                        </div>
                                        <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                                            {detection.mold_detected ? 'Yes' : 'No'}
                                        </div>
                                        <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                                            {detection.confidence_score ? `${detection.confidence_score}%` : 'N/A'}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getSeverityColor(detection.severity) }}></div>
                                            <span className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] capitalize" style={{ color: getSeverityColor(detection.severity) }}>
                                                {detection.severity}
                                            </span>
                                        </div>
                                        <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                                            {formatDate(detection.detected_at)}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Mobile List View */}
                        <div className="block sm:hidden space-y-3">
                            {detections.length === 0 ? (
                                <div className="p-6 text-center bg-[#0C151F] border border-[#2A3441] rounded-[8px]">
                                    <p className="font-inter text-[14px] text-[#8A8A91]">No detections yet</p>
                                </div>
                            ) : (
                                detections.map((detection) => (
                                    <div
                                        key={detection.id}
                                        onClick={() => setSelectedDetection(detection)}
                                        className="bg-[#0C151F] border border-[#2A3441] rounded-[8px] p-4"
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <p className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-white mb-1">
                                                    {detection.title}
                                                </p>
                                                <p className="font-inter text-[12px] leading-[16px] tracking-[-0.01em] text-[#8A8A91]">
                                                    {detection.property?.name || detection.room_name || 'N/A'}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getSeverityColor(detection.severity) }}></div>
                                                <span className="font-inter text-[12px] leading-[16px] tracking-[-0.01em] capitalize" style={{ color: getSeverityColor(detection.severity) }}>
                                                    {detection.severity}
                                                </span>
                                            </div>
                                        </div>
                                        <p className="font-inter text-[12px] leading-[16px] tracking-[-0.01em] text-[#8A8A91]">
                                            {formatDate(detection.detected_at)}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Detection Modal */}
            {showAddModal && (
                <AddDetectionModal
                    properties={properties}
                    onClose={() => setShowAddModal(false)}
                    onAdd={handleAddDetection}
                />
            )}

            {/* Detection Detail Modal */}
            {selectedDetection && (
                <DetectionDetailModal
                    detection={selectedDetection}
                    onClose={() => setSelectedDetection(null)}
                    onDelete={handleDeleteDetection}
                />
            )}
        </div>
    );
}

// Add Detection Modal Component
function AddDetectionModal({ properties, onClose, onAdd }: any) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        property_id: '',
        room_name: '',
        location_details: '',
        mold_detected: false,
        confidence_score: '',
        severity: 'low',
        mold_type: '',
        affected_area_sqm: '',
        recommendations: ''
    });

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-[#1B2734] border border-[#2A3441] rounded-[16px] p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="font-inter text-[20px] font-semibold leading-[28px] tracking-[-0.02em] text-white">
                        New Mold Detection
                    </h2>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#2A3441] transition-colors"
                    >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M12 4L4 12M4 4L12 12" stroke="#8A8A91" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </button>
                </div>

                <div className="space-y-4">
                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Title *</label>
                        <input
                            type="text"
                            className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                            placeholder="e.g., Bathroom Ceiling Mold"
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                        <textarea
                            className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                            placeholder="Optional description..."
                            rows={3}
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    {/* Property and Room */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Property</label>
                            <select
                                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                                value={formData.property_id}
                                onChange={e => setFormData({ ...formData, property_id: e.target.value })}
                            >
                                <option value="">Select Property</option>
                                {properties.map((prop: any) => (
                                    <option key={prop.id} value={prop.id}>{prop.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Room Name</label>
                            <input
                                type="text"
                                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                                placeholder="e.g., Bathroom"
                                value={formData.room_name}
                                onChange={e => setFormData({ ...formData, room_name: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* Location Details */}
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Location Details</label>
                        <input
                            type="text"
                            className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                            placeholder="e.g., Ceiling corner above shower"
                            value={formData.location_details}
                            onChange={e => setFormData({ ...formData, location_details: e.target.value })}
                        />
                    </div>

                    {/* Mold Detected Checkbox */}
                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="mold_detected"
                            className="w-4 h-4"
                            checked={formData.mold_detected}
                            onChange={e => setFormData({ ...formData, mold_detected: e.target.checked })}
                        />
                        <label htmlFor="mold_detected" className="text-sm font-medium text-gray-400">
                            Mold Detected
                        </label>
                    </div>

                    {/* Confidence and Severity */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Confidence Score (%) - Max 100</label>
                            <input
                                type="number"
                                min="0"
                                max="100"
                                step="0.1"
                                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                                placeholder="0-100"
                                value={formData.confidence_score}
                                onChange={e => {
                                    const value = parseFloat(e.target.value);
                                    if (value <= 100 || e.target.value === '') {
                                        setFormData({ ...formData, confidence_score: e.target.value });
                                    }
                                }}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Severity</label>
                            <select
                                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                                value={formData.severity}
                                onChange={e => setFormData({ ...formData, severity: e.target.value })}
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                                <option value="critical">Critical</option>
                            </select>
                        </div>
                    </div>

                    {/* Mold Type and Affected Area */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Mold Type</label>
                            <input
                                type="text"
                                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                                placeholder="e.g., Stachybotrys (Black Mold)"
                                value={formData.mold_type}
                                onChange={e => setFormData({ ...formData, mold_type: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Affected Area (m²)</label>
                            <input
                                type="number"
                                step="0.01"
                                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                                value={formData.affected_area_sqm}
                                onChange={e => setFormData({ ...formData, affected_area_sqm: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* Recommendations */}
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Recommendations</label>
                        <textarea
                            className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                            placeholder="AI recommendations..."
                            rows={3}
                            value={formData.recommendations}
                            onChange={e => setFormData({ ...formData, recommendations: e.target.value })}
                        />
                    </div>

                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-[#2A3441]"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={() => onAdd(formData)}
                            className="px-4 py-2 rounded-lg bg-[#1D61E7] text-white hover:bg-[#1557D6]"
                            disabled={!formData.title}
                        >
                            Create Detection
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Detection Detail Modal Component
function DetectionDetailModal({ detection, onClose, onDelete }: any) {
    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case 'critical': return '#D80027';
            case 'high': return '#FF6B00';
            case 'medium': return '#FFA500';
            case 'low': return '#5EE83B';
            default: return '#8A8A91';
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-[#1B2734] border border-[#2A3441] rounded-[16px] p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="font-inter text-[20px] font-semibold leading-[28px] tracking-[-0.02em] text-white">
                        Detection Details
                    </h2>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#2A3441] transition-colors"
                    >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M12 4L4 12M4 4L12 12" stroke="#8A8A91" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Title</label>
                        <p className="font-inter text-[16px] text-white">{detection.title}</p>
                    </div>

                    {detection.description && (
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Description</label>
                            <p className="font-inter text-[16px] text-white">{detection.description}</p>
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Property</label>
                            <p className="font-inter text-[16px] text-white">{detection.property?.name || 'N/A'}</p>
                        </div>
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Room</label>
                            <p className="font-inter text-[16px] text-white">{detection.room_name || 'N/A'}</p>
                        </div>
                    </div>

                    {detection.location_details && (
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Location</label>
                            <p className="font-inter text-[16px] text-white">{detection.location_details}</p>
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Mold Detected</label>
                            <p className="font-inter text-[16px] text-white">{detection.mold_detected ? 'Yes' : 'No'}</p>
                        </div>
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Confidence</label>
                            <p className="font-inter text-[16px] text-white">{detection.confidence_score ? `${detection.confidence_score}%` : 'N/A'}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Severity</label>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getSeverityColor(detection.severity) }}></div>
                                <p className="font-inter text-[16px] capitalize" style={{ color: getSeverityColor(detection.severity) }}>
                                    {detection.severity}
                                </p>
                            </div>
                        </div>
                        {detection.mold_type && (
                            <div>
                                <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Mold Type</label>
                                <p className="font-inter text-[16px] text-white">{detection.mold_type}</p>
                            </div>
                        )}
                    </div>

                    {detection.affected_area_sqm && (
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Affected Area</label>
                            <p className="font-inter text-[16px] text-white">{detection.affected_area_sqm} m²</p>
                        </div>
                    )}

                    {detection.recommendations && (
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Recommendations</label>
                            <p className="font-inter text-[16px] text-white">{detection.recommendations}</p>
                        </div>
                    )}

                    <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-[#2A3441]">
                        <button
                            onClick={() => onDelete(detection.id)}
                            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                        >
                            Delete
                        </button>
                        <button
                            onClick={onClose}
                            className="px-4 py-2 rounded-lg bg-[#2A3441] text-white hover:bg-[#3A4451]"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
