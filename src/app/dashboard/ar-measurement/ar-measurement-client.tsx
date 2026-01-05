'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';

interface ARMeasurement {
    id: string;
    title: string;
    description?: string;
    property_id?: string;
    room_name?: string;
    measurement_type: string;
    length?: number;
    width?: number;
    height?: number;
    area?: number;
    volume?: number;
    unit: string;
    device_model?: string;
    device_os?: string;
    hardware_type?: string;
    accuracy_percentage?: number;
    measured_at: string;
    property?: {
        name: string;
        street_address: string;
    };
}

interface Property {
    id: string;
    name: string;
}

export default function ARMeasurementClient({
    initialMeasurements,
    initialProperties
}: {
    initialMeasurements: ARMeasurement[];
    initialProperties: Property[];
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [measurements, setMeasurements] = useState<ARMeasurement[]>(initialMeasurements);
    const [properties] = useState<Property[]>(initialProperties);
    const [showAddModal, setShowAddModal] = useState(false);
    const [selectedMeasurement, setSelectedMeasurement] = useState<ARMeasurement | null>(null);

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

    const handleAddMeasurement = async (formData: any) => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                alert('You must be logged in');
                return;
            }

            const newMeasurement = {
                title: formData.title,
                description: formData.description || null,
                property_id: formData.property_id || null,
                room_name: formData.room_name || null,
                measurement_type: formData.measurement_type || 'line',
                length: formData.length ? parseFloat(formData.length) : null,
                width: formData.width ? parseFloat(formData.width) : null,
                height: formData.height ? parseFloat(formData.height) : null,
                area: formData.area ? parseFloat(formData.area) : null,
                volume: formData.volume ? parseFloat(formData.volume) : null,
                unit: formData.unit || 'meters',
                device_model: formData.device_model || null,
                device_os: formData.device_os || null,
                hardware_type: formData.hardware_type || null,
                accuracy_percentage: formData.accuracy_percentage ? parseFloat(formData.accuracy_percentage) : null,
                measured_by: user.id
            };

            const { data, error } = await supabase
                .from('ar_measurements')
                .insert([newMeasurement])
                .select(`
          *,
          property:properties(name, street_address)
        `)
                .single();

            if (error) throw error;

            setMeasurements([data, ...measurements]);
            setShowAddModal(false);
            router.refresh();
        } catch (error: any) {
            console.error('Error adding measurement:', error);
            alert(`Failed to add measurement: ${error.message || 'Unknown error'}`);
        }
    };

    const handleDeleteMeasurement = async (id: string) => {
        if (!confirm('Are you sure you want to delete this measurement?')) return;

        try {
            const { error } = await supabase
                .from('ar_measurements')
                .delete()
                .eq('id', id);

            if (error) throw error;

            setMeasurements(measurements.filter(m => m.id !== id));
            setSelectedMeasurement(null);
            router.refresh();
        } catch (error: any) {
            console.error('Error deleting measurement:', error);
            alert(`Failed to delete measurement: ${error.message || 'Unknown error'}`);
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

                        {/* AR Measurement - Active */}
                        <div className="flex items-center gap-[12px] p-[12px] bg-[#1D61E7] rounded-[8px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_4px_0px_rgba(37,62,167,0.5)]">
                            <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                                <Image src="/images/ar-measurement-icon.svg" alt="AR Measurement" width={22} height={12} />
                            </div>
                            <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em] text-white">AR Measurement</span>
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
                            AR Measurement History
                        </h1>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="bg-[#1D61E7] border border-white rounded-[10px] px-4 sm:px-[24px] py-[10px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_2px_0px_rgba(37,62,167,0.48)] flex items-center justify-center gap-[10px] w-full sm:w-fit"
                        >
                            <span className="font-inter text-[14px] sm:text-[16px] font-medium leading-[20px] sm:leading-[22.4px] tracking-[-0.01em] text-white">New Measurement</span>
                        </button>
                    </div>

                    {/* Measurements Table */}
                    <div className="bg-[#1B2734] border border-[#2A3441] rounded-[12px] sm:rounded-[16px] p-4 sm:p-6">
                        <h3 className="font-inter text-[16px] sm:text-[18px] font-semibold leading-[22px] sm:leading-[24px] tracking-[-0.02em] text-white mb-4 sm:mb-6">
                            Recent Measurements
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
                                    Type
                                </div>
                                <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                                    Dimensions
                                </div>
                                <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                                    Device
                                </div>
                                <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                                    Date
                                </div>
                            </div>

                            {/* Table Rows */}
                            {measurements.length === 0 ? (
                                <div className="p-8 text-center border-l border-r border-b border-[#2A3441] rounded-b-[12px]">
                                    <p className="font-inter text-[14px] text-[#8A8A91]">No measurements yet. Create your first measurement!</p>
                                </div>
                            ) : (
                                measurements.map((measurement) => (
                                    <div
                                        key={measurement.id}
                                        onClick={() => setSelectedMeasurement(measurement)}
                                        className="grid grid-cols-6 gap-4 p-3 sm:p-4 border-l border-r border-b border-[#2A3441] hover:bg-[#0C151F] transition-colors last:rounded-b-[8px] sm:last:rounded-b-[12px] cursor-pointer"
                                    >
                                        <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                                            {measurement.title}
                                        </div>
                                        <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                                            {measurement.property?.name || measurement.room_name || 'N/A'}
                                        </div>
                                        <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white capitalize">
                                            {measurement.measurement_type}
                                        </div>
                                        <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                                            {measurement.length && `${measurement.length}${measurement.unit}`}
                                            {measurement.area && ` • ${measurement.area}m²`}
                                        </div>
                                        <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                                            {measurement.device_model || 'N/A'}
                                        </div>
                                        <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                                            {formatDate(measurement.measured_at)}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Mobile List View */}
                        <div className="block sm:hidden space-y-3">
                            {measurements.length === 0 ? (
                                <div className="p-6 text-center bg-[#0C151F] border border-[#2A3441] rounded-[8px]">
                                    <p className="font-inter text-[14px] text-[#8A8A91]">No measurements yet</p>
                                </div>
                            ) : (
                                measurements.map((measurement) => (
                                    <div
                                        key={measurement.id}
                                        onClick={() => setSelectedMeasurement(measurement)}
                                        className="bg-[#0C151F] border border-[#2A3441] rounded-[8px] p-4"
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <p className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-white mb-1">
                                                    {measurement.title}
                                                </p>
                                                <p className="font-inter text-[12px] leading-[16px] tracking-[-0.01em] text-[#8A8A91]">
                                                    {measurement.property?.name || measurement.room_name || 'N/A'}
                                                </p>
                                            </div>
                                            <span className="font-inter text-[12px] leading-[16px] tracking-[-0.01em] text-[#8A8A91] capitalize">
                                                {measurement.measurement_type}
                                            </span>
                                        </div>
                                        <p className="font-inter text-[12px] leading-[16px] tracking-[-0.01em] text-[#8A8A91]">
                                            {formatDate(measurement.measured_at)}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Measurement Modal */}
            {showAddModal && (
                <AddMeasurementModal
                    properties={properties}
                    onClose={() => setShowAddModal(false)}
                    onAdd={handleAddMeasurement}
                />
            )}

            {/* Measurement Detail Modal */}
            {selectedMeasurement && (
                <MeasurementDetailModal
                    measurement={selectedMeasurement}
                    onClose={() => setSelectedMeasurement(null)}
                    onDelete={handleDeleteMeasurement}
                />
            )}
        </div>
    );
}

// Add Measurement Modal Component
function AddMeasurementModal({ properties, onClose, onAdd }: any) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        property_id: '',
        room_name: '',
        measurement_type: 'line',
        length: '',
        width: '',
        height: '',
        area: '',
        volume: '',
        unit: 'meters',
        device_model: '',
        device_os: '',
        hardware_type: '',
        accuracy_percentage: ''
    });

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-[#1B2734] border border-[#2A3441] rounded-[16px] p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="font-inter text-[20px] font-semibold leading-[28px] tracking-[-0.02em] text-white">
                        New AR Measurement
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
                            placeholder="e.g., Living Room Measurement"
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
                                placeholder="e.g., Living Room"
                                value={formData.room_name}
                                onChange={e => setFormData({ ...formData, room_name: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* Measurement Type and Unit */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Measurement Type</label>
                            <select
                                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                                value={formData.measurement_type}
                                onChange={e => setFormData({ ...formData, measurement_type: e.target.value })}
                            >
                                <option value="line">Line</option>
                                <option value="area">Area</option>
                                <option value="volume">Volume</option>
                                <option value="floorplan">Floor Plan</option>
                                <option value="3d_mesh">3D Mesh</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Unit</label>
                            <select
                                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                                value={formData.unit}
                                onChange={e => setFormData({ ...formData, unit: e.target.value })}
                            >
                                <option value="meters">Meters</option>
                                <option value="feet">Feet</option>
                                <option value="inches">Inches</option>
                                <option value="centimeters">Centimeters</option>
                            </select>
                        </div>
                    </div>

                    {/* Dimensions */}
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Length</label>
                            <input
                                type="number"
                                step="0.01"
                                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                                value={formData.length}
                                onChange={e => setFormData({ ...formData, length: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Width</label>
                            <input
                                type="number"
                                step="0.01"
                                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                                value={formData.width}
                                onChange={e => setFormData({ ...formData, width: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Height</label>
                            <input
                                type="number"
                                step="0.01"
                                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                                value={formData.height}
                                onChange={e => setFormData({ ...formData, height: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* Device Info */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Device Model</label>
                            <input
                                type="text"
                                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                                placeholder="e.g., iPhone 15 Pro"
                                value={formData.device_model}
                                onChange={e => setFormData({ ...formData, device_model: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Hardware Type</label>
                            <select
                                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                                value={formData.hardware_type}
                                onChange={e => setFormData({ ...formData, hardware_type: e.target.value })}
                            >
                                <option value="">Select Type</option>
                                <option value="LiDAR">LiDAR</option>
                                <option value="TOF Sensor">TOF Sensor</option>
                                <option value="Camera/IMU">Camera/IMU</option>
                                <option value="Budget">Budget</option>
                            </select>
                        </div>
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
                            Create Measurement
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Measurement Detail Modal Component
function MeasurementDetailModal({ measurement, onClose, onDelete }: any) {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-[#1B2734] border border-[#2A3441] rounded-[16px] p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="font-inter text-[20px] font-semibold leading-[28px] tracking-[-0.02em] text-white">
                        Measurement Details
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
                        <p className="font-inter text-[16px] text-white">{measurement.title}</p>
                    </div>

                    {measurement.description && (
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Description</label>
                            <p className="font-inter text-[16px] text-white">{measurement.description}</p>
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Property</label>
                            <p className="font-inter text-[16px] text-white">{measurement.property?.name || 'N/A'}</p>
                        </div>
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Room</label>
                            <p className="font-inter text-[16px] text-white">{measurement.room_name || 'N/A'}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Type</label>
                            <p className="font-inter text-[16px] text-white capitalize">{measurement.measurement_type}</p>
                        </div>
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Unit</label>
                            <p className="font-inter text-[16px] text-white capitalize">{measurement.unit}</p>
                        </div>
                    </div>

                    {(measurement.length || measurement.width || measurement.height) && (
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Dimensions</label>
                            <p className="font-inter text-[16px] text-white">
                                {measurement.length && `L: ${measurement.length}${measurement.unit}`}
                                {measurement.width && ` × W: ${measurement.width}${measurement.unit}`}
                                {measurement.height && ` × H: ${measurement.height}${measurement.unit}`}
                            </p>
                        </div>
                    )}

                    {(measurement.area || measurement.volume) && (
                        <div className="grid grid-cols-2 gap-4">
                            {measurement.area && (
                                <div>
                                    <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Area</label>
                                    <p className="font-inter text-[16px] text-white">{measurement.area} m²</p>
                                </div>
                            )}
                            {measurement.volume && (
                                <div>
                                    <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Volume</label>
                                    <p className="font-inter text-[16px] text-white">{measurement.volume} m³</p>
                                </div>
                            )}
                        </div>
                    )}

                    {measurement.device_model && (
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Device</label>
                                <p className="font-inter text-[16px] text-white">{measurement.device_model}</p>
                            </div>
                            {measurement.hardware_type && (
                                <div>
                                    <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Hardware</label>
                                    <p className="font-inter text-[16px] text-white">{measurement.hardware_type}</p>
                                </div>
                            )}
                        </div>
                    )}

                    {measurement.accuracy_percentage && (
                        <div>
                            <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Accuracy</label>
                            <p className="font-inter text-[16px] text-white">{measurement.accuracy_percentage}%</p>
                        </div>
                    )}

                    <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-[#2A3441]">
                        <button
                            onClick={() => onDelete(measurement.id)}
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
