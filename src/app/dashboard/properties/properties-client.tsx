'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';

interface Property {
  id: string;
  name: string;
  street_address: string;
  city: string;
  state: string;
  postal_code: string;
  owner_id: string;
  contact_name?: string;
  totalInspections?: number;
  lastInspected?: string;
  inspectionDate?: string;
  duration?: string;
  roofShingles?: string;
  address?: string;
  owner?: string;
}

interface Inspection {
  id: string;
  title: string;
  description?: string;
  property_id: string;
  inspector_id: string;
  client_id?: string;
  inspection_type: string;
  status: string;
  priority: string;
  scheduled_date?: string;
  started_at?: string;
  completed_at?: string;
  overall_condition?: string;
  total_defects?: number;
  created_at: string;
  property?: {
    name: string;
    street_address: string;
    city: string;
    state: string;
  };
}

const formatAddress = (p: Property) => {
  if (p.street_address) return `${p.street_address}, ${p.city}, ${p.state} ${p.postal_code}`;
  return p.address || 'N/A';
}

const formatDate = (dateString?: string) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function PropertiesClient({
  initialProperties,
  initialInspections
}: {
  initialProperties: Property[];
  initialInspections: Inspection[];
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'properties' | 'inspections'>('properties');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [selectedInspection, setSelectedInspection] = useState<Inspection | null>(null);
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [inspections, setInspections] = useState<Inspection[]>(initialInspections);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAddInspectionModal, setShowAddInspectionModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    setProperties(initialProperties);
  }, [initialProperties]);

  useEffect(() => {
    setInspections(initialInspections);
  }, [initialInspections]);

  const handleAddProperty = async (formData: any) => {
    try {
      // Get current user for owner_id
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        alert('You must be logged in to add a property');
        return;
      }

      const newProperty = {
        name: formData.name,
        street_address: formData.address,
        city: formData.city,
        state: formData.state,
        postal_code: formData.zip,
        owner_id: user.id, // Assign to current user
        contact_name: formData.owner, // Map "Owner Name" input to contact_name
        property_type: 'Residential'
      };

      const { data, error } = await supabase
        .from('properties')
        .insert([newProperty])
        .select()
        .single();

      if (error) throw error;

      setProperties([data, ...properties]);
      setShowAddModal(false);
      router.refresh();
    } catch (error: any) {
      console.error('Error adding property:', error);
      alert(`Failed to add property: ${error.message || error.error_description || 'Unknown error'}`);
    }
  };

  const handleUpdateProperty = async (updatedProperty: Property) => {
    try {
      const { error } = await supabase
        .from('properties')
        .update({
          name: updatedProperty.name,
          street_address: updatedProperty.street_address,
          // owner: updatedProperty.owner // Complex to update
        })
        .eq('id', updatedProperty.id);

      if (error) throw error;

      setProperties(properties.map(p => p.id === updatedProperty.id ? updatedProperty : p));
      setSelectedProperty(null);
      setIsEditing(false);
      router.refresh();
    } catch (error) {
      console.error('Error updating property:', error);
      alert('Failed to update property');
    }
  };

  const handleDeleteProperty = async (id: string) => {
    if (!confirm('Are you sure you want to delete this property?')) return;

    try {
      const { error } = await supabase
        .from('properties')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setProperties(properties.filter(p => p.id !== id));
      setSelectedProperty(null);
      router.refresh();
    } catch (error) {
      console.error('Error deleting property:', error);
      alert('Failed to delete property');
    }
  };

  // Inspection CRUD Handlers
  const handleAddInspection = async (formData: any) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        alert('You must be logged in to create an inspection');
        return;
      }

      const newInspection = {
        title: formData.title,
        description: formData.description || null,
        property_id: formData.property_id,
        inspector_id: user.id,
        inspection_type: formData.inspection_type || 'General',
        status: 'scheduled',
        priority: formData.priority || 'medium',
        scheduled_date: formData.scheduled_date || null
      };

      const { data, error } = await supabase
        .from('inspections')
        .insert([newInspection])
        .select(`
          *,
          property:properties(name, street_address, city, state)
        `)
        .single();

      if (error) throw error;

      setInspections([data, ...inspections]);
      setShowAddInspectionModal(false);
      router.refresh();
    } catch (error: any) {
      console.error('Error adding inspection:', error);
      alert(`Failed to add inspection: ${error.message || 'Unknown error'}`);
    }
  };

  const handleUpdateInspection = async (updatedInspection: Inspection) => {
    try {
      const { error } = await supabase
        .from('inspections')
        .update({
          title: updatedInspection.title,
          description: updatedInspection.description || null,
          status: updatedInspection.status,
          priority: updatedInspection.priority,
          scheduled_date: updatedInspection.scheduled_date || null
        })
        .eq('id', updatedInspection.id);

      if (error) throw error;

      setInspections(inspections.map(i => i.id === updatedInspection.id ? updatedInspection : i));
      setSelectedInspection(null);
      setIsEditing(false);
      router.refresh();
    } catch (error: any) {
      console.error('Error updating inspection:', error);
      alert(`Failed to update inspection: ${error.message || 'Unknown error'}`);
    }
  };

  const handleDeleteInspection = async (id: string) => {
    if (!confirm('Are you sure you want to delete this inspection?')) return;

    try {
      const { error } = await supabase
        .from('inspections')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setInspections(inspections.filter(i => i.id !== id));
      setSelectedInspection(null);
      router.refresh();
    } catch (error) {
      console.error('Error deleting inspection:', error);
      alert('Failed to delete inspection');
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

            {/* Property & Inspections - Active */}
            <div className="flex items-center gap-[12px] p-[12px] bg-[#1D61E7] rounded-[8px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_4px_0px_rgba(37,62,167,0.5)]">
              <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                <Image src="/images/property-icon.svg" alt="Property" width={24} height={24} />
              </div>
              <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em] text-white">Property & Inspections</span>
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
            {/* This Month Dropdown */}
            <div className="hidden sm:flex items-center gap-2 bg-[#1B2734] border border-[#2A3441] rounded-[8px] px-3 py-2">
              <span className="font-inter text-[14px] font-medium text-white">This Month</span>
              <Image src="/images/dropdown-arrow.svg" alt="Dropdown" width={12} height={12} />
            </div>

            {/* Add Button - Dynamic based on tab */}
            <button
              onClick={() => activeTab === 'properties' ? setShowAddModal(true) : setShowAddInspectionModal(true)}
              className="hidden sm:flex items-center gap-2 bg-[#1D61E7] hover:bg-[#1557D6] text-white px-4 py-2 rounded-[8px] font-inter text-[14px] font-medium transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 3.33334V12.6667M3.33334 8H12.6667" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{activeTab === 'properties' ? 'Add Property' : 'Add Inspection'}</span>
            </button>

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
        <div className="p-4 sm:p-6 lg:p-[29px]">
          {/* Header Section with Tabs */}
          <div className="mb-6 sm:mb-8">
            <h1 className="font-inter text-[20px] sm:text-[24px] lg:text-[28px] font-semibold leading-[28px] sm:leading-[32px] lg:leading-[36px] tracking-[-0.02em] text-white mb-4">
              Property & Inspections
            </h1>

            {/* Tab System */}
            <div className="flex gap-2 border-b border-[#2A3441]">
              <button
                onClick={() => setActiveTab('properties')}
                className={`px-4 py-2 font-inter text-[14px] font-medium transition-colors ${activeTab === 'properties'
                  ? 'text-[#1D61E7] border-b-2 border-[#1D61E7]'
                  : 'text-[#8A8A91] hover:text-white'
                  }`}
              >
                Properties ({properties.length})
              </button>
              <button
                onClick={() => setActiveTab('inspections')}
                className={`px-4 py-2 font-inter text-[14px] font-medium transition-colors ${activeTab === 'inspections'
                  ? 'text-[#1D61E7] border-b-2 border-[#1D61E7]'
                  : 'text-[#8A8A91] hover:text-white'
                  }`}
              >
                Inspections ({inspections.length})
              </button>
            </div>
          </div>

          {/* Properties Table */}
          {activeTab === 'properties' && (
            <div className="bg-[#1B2734] border border-[#2A3441] rounded-[12px] sm:rounded-[16px] p-4 sm:p-6">
              {/* Mobile Table View */}
              <div className="block lg:hidden space-y-3">
                {properties.map((property, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedProperty(property)}
                    className="bg-[#0C151F] border border-[#2A3441] rounded-[8px] p-4 cursor-pointer hover:bg-[#1B2734] transition-colors"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-white mb-1">
                          {property.name}
                        </p>
                        <p className="font-inter text-[12px] leading-[16px] tracking-[-0.01em] text-[#8A8A91] mb-1">
                          {formatAddress(property)}
                        </p>
                        <p className="font-inter text-[12px] leading-[16px] tracking-[-0.01em] text-[#8A8A91]">
                          {property.contact_name || property.owner || 'N/A'}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-white mb-1">
                          {property.totalInspections || 0}
                        </p>
                        <p className="font-inter text-[12px] leading-[16px] tracking-[-0.01em] text-[#8A8A91]">
                          {property.lastInspected || 'N/A'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table View */}
              <div className="hidden lg:block">
                {/* Table Header */}
                <div className="grid grid-cols-5 gap-4 p-3 sm:p-4 bg-[#0C151F] rounded-t-[8px] sm:rounded-t-[12px] border border-[#2A3441]">
                  <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                    Property Name
                  </div>
                  <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                    Address
                  </div>
                  <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                    Owner
                  </div>
                  <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                    Total Inspections
                  </div>
                  <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                    Last Inspected
                  </div>
                </div>

                {/* Table Rows */}
                {properties.map((property, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedProperty(property)}
                    className="grid grid-cols-5 gap-4 p-3 sm:p-4 border-l border-r border-b border-[#2A3441] hover:bg-[#0C151F] transition-colors cursor-pointer last:rounded-b-[8px] sm:last:rounded-b-[12px]"
                  >
                    <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                      {property.name}
                    </div>
                    <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91] truncate">
                      {formatAddress(property)}
                    </div>
                    <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                      {property.contact_name || property.owner || 'N/A'}
                    </div>
                    <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                      {property.totalInspections || 0}
                    </div>
                    <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                      {property.lastInspected || 'N/A'}
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#2A3441]">
                <div className="flex items-center gap-2">
                  <button className="w-8 h-8 flex items-center justify-center rounded-[6px] border border-[#2A3441] text-[#8A8A91] hover:text-white hover:border-white transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button className="w-8 h-8 flex items-center justify-center rounded-[6px] bg-[#1D61E7] text-white font-inter text-[14px] font-medium">
                    1
                  </button>
                  <button className="w-8 h-8 flex items-center justify-center rounded-[6px] border border-[#2A3441] text-[#8A8A91] hover:text-white hover:border-white transition-colors font-inter text-[14px] font-medium">
                    2
                  </button>
                  <button className="w-8 h-8 flex items-center justify-center rounded-[6px] border border-[#2A3441] text-[#8A8A91] hover:text-white hover:border-white transition-colors font-inter text-[14px] font-medium">
                    3
                  </button>
                  <span className="text-[#8A8A91] font-inter text-[14px]">...</span>
                  <button className="w-8 h-8 flex items-center justify-center rounded-[6px] border border-[#2A3441] text-[#8A8A91] hover:text-white hover:border-white transition-colors font-inter text-[14px] font-medium">
                    10
                  </button>
                  <button className="w-8 h-8 flex items-center justify-center rounded-[6px] border border-[#2A3441] text-[#8A8A91] hover:text-white hover:border-white transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>

                <button className="text-[#1D61E7] hover:text-[#1557D6] font-inter text-[14px] font-medium transition-colors">
                  View All →
                </button>
              </div>
            </div>
          )}

          {/* Inspections Table */}
          {activeTab === 'inspections' && (
            <div className="bg-[#1B2734] border border-[#2A3441] rounded-[12px] sm:rounded-[16px] p-4 sm:p-6">
              {/* Desktop Table View */}
              <div className="overflow-x-auto">
                {/* Table Header */}
                <div className="grid grid-cols-6 gap-4 p-3 sm:p-4 bg-[#0C151F] rounded-t-[8px] sm:rounded-t-[12px] border border-[#2A3441] min-w-[800px]">
                  <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                    Title
                  </div>
                  <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                    Property
                  </div>
                  <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                    Type
                  </div>
                  <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                    Status
                  </div>
                  <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                    Priority
                  </div>
                  <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                    Scheduled Date
                  </div>
                </div>

                {/* Table Rows */}
                {inspections.map((inspection, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedInspection(inspection)}
                    className="grid grid-cols-6 gap-4 p-3 sm:p-4 border-l border-r border-b border-[#2A3441] hover:bg-[#0C151F] transition-colors cursor-pointer last:rounded-b-[8px] sm:last:rounded-b-[12px] min-w-[800px]"
                  >
                    <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white truncate">
                      {inspection.title}
                    </div>
                    <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91] truncate">
                      {inspection.property?.name || 'N/A'}
                    </div>
                    <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                      {inspection.inspection_type}
                    </div>
                    <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em]">
                      <span className={`px-2 py-1 rounded-md text-xs ${inspection.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                        inspection.status === 'in_progress' ? 'bg-blue-500/20 text-blue-400' :
                          inspection.status === 'scheduled' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-gray-500/20 text-gray-400'
                        }`}>
                        {inspection.status}
                      </span>
                    </div>
                    <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em]">
                      <span className={`px-2 py-1 rounded-md text-xs ${inspection.priority === 'urgent' ? 'bg-red-500/20 text-red-400' :
                        inspection.priority === 'high' ? 'bg-orange-500/20 text-orange-400' :
                          inspection.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-gray-500/20 text-gray-400'
                        }`}>
                        {inspection.priority}
                      </span>
                    </div>
                    <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                      {formatDate(inspection.scheduled_date)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Property Modal */}
      {
        showAddModal && (
          <AddPropertyModal
            onClose={() => setShowAddModal(false)}
            onAdd={handleAddProperty}
          />
        )
      }

      {/* Property Detail Modal */}
      {
        selectedProperty && (
          <PropertyDetailModal
            property={selectedProperty}
            onClose={() => {
              setSelectedProperty(null);
              setIsEditing(false);
            }}
            onUpdate={handleUpdateProperty}
            onDelete={handleDeleteProperty}
            isEditing={isEditing}
            setIsEditing={setIsEditing}
          />
        )
      }

      {/* Add Inspection Modal */}
      {showAddInspectionModal && (
        <AddInspectionModal
          onClose={() => setShowAddInspectionModal(false)}
          onAdd={handleAddInspection}
          properties={properties}
        />
      )}

      {/* Inspection Detail Modal */}
      {selectedInspection && (
        <InspectionDetailModal
          inspection={selectedInspection}
          onClose={() => {
            setSelectedInspection(null);
            setIsEditing(false);
          }}
          onUpdate={handleUpdateInspection}
          onDelete={handleDeleteInspection}
          isEditing={isEditing}
          setIsEditing={setIsEditing}
        />
      )}
    </div>
  );
}

function AddPropertyModal({ onClose, onAdd }: { onClose: () => void, onAdd: (property: any) => void }) {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    owner: ''
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
      <div className="bg-[#1B2734] border border-[#2A3441] rounded-[16px] w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-white text-xl font-semibold">Add New Property</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6L18 18" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Property Name</label>
            <input
              type="text"
              className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Street Address</label>
            <input
              type="text"
              className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
              value={formData.address}
              onChange={e => setFormData({ ...formData, address: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">City</label>
              <input
                type="text"
                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                value={formData.city}
                onChange={e => setFormData({ ...formData, city: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">State</label>
              <input
                type="text"
                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                value={formData.state}
                onChange={e => setFormData({ ...formData, state: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Postal Code</label>
            <input
              type="text"
              className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
              value={formData.zip}
              onChange={e => setFormData({ ...formData, zip: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Contact/Owner Name</label>
            <input
              type="text"
              className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
              value={formData.owner}
              onChange={e => setFormData({ ...formData, owner: e.target.value })}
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
            >
              Add Property
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PropertyDetailModal({ property, onClose, onUpdate, onDelete, isEditing, setIsEditing }: any) {
  const [formData, setFormData] = useState({
    name: property.name || '',
    street_address: property.street_address || '',
    owner: property.contact_name || ''
  });

  const handleSave = () => {
    onUpdate({ ...property, ...formData });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-[#1B2734] border border-[#2A3441] rounded-[16px] p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-inter text-[20px] font-semibold leading-[28px] tracking-[-0.02em] text-white">
            {isEditing ? 'Edit Property' : `Property Details - ${property.name}`}
          </h2>
          <div className="flex items-center gap-2">
            {!isEditing && (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-3 py-1.5 rounded-md bg-[#1D61E7] text-white text-sm hover:bg-[#1557D6]"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(property.id)}
                  className="px-3 py-1.5 rounded-md bg-[#D80027] text-white text-sm hover:bg-[#B8001F]"
                >
                  Delete
                </button>
              </>
            )}
            {isEditing && (
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 rounded-md text-gray-400 hover:text-white"
              >
                Cancel
              </button>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#2A3441] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M12 4L4 12M4 4L12 12" stroke="#8A8A91" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Property Info */}
          <div className="space-y-4">
            <div>
              <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Property Name</label>
              {isEditing ? (
                <input
                  className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-3 py-2 text-white"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              ) : (
                <p className="font-inter text-[16px] text-white">{property.name}</p>
              )}
            </div>
            <div>
              <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Address</label>
              {isEditing ? (
                <input
                  className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-3 py-2 text-white"
                  value={formData.street_address}
                  onChange={e => setFormData({ ...formData, street_address: e.target.value })}
                />
              ) : (
                <p className="font-inter text-[16px] text-white">{formatAddress(property)}</p>
              )}
            </div>

            <div>
              <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Owner/Contact</label>
              {isEditing ? (
                <input
                  className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-3 py-2 text-white"
                  value={formData.owner}
                  onChange={e => setFormData({ ...formData, owner: e.target.value })}
                />
              ) : (
                <p className="font-inter text-[16px] text-white">{property.contact_name || property.owner || 'N/A'}</p>
              )}
            </div>

            {/* Read-only fields for now */}
            <div>
              <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Total Inspections</label>
              <p className="font-inter text-[16px] text-white">{property.totalInspections || 0}</p>
            </div>

            <div>
              <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Inspection Date</label>
              <p className="font-inter text-[16px] text-white">{property.inspectionDate || 'N/A'}</p>
            </div>

            <div>
              <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Duration</label>
              <p className="font-inter text-[16px] text-white">{property.duration || 'N/A'}</p>
            </div>

            {isEditing && (
              <button
                onClick={handleSave}
                className="w-full py-2 bg-[#1D61E7] text-white rounded-lg hover:bg-[#1557D6] font-medium"
              >
                Save Changes
              </button>
            )}
          </div>

          {/* Files Section - Placeholder for now */}
          <div className="space-y-4">
            <div>
              <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Uploaded Files</label>
              <div className="flex gap-2">
                <div className="w-12 h-12 bg-[#0C151F] rounded-[8px] border border-[#2A3441] flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4 16L16 4M16 4H10M16 4V10" stroke="#8A8A91" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Add Inspection Modal Component
function AddInspectionModal({ onClose, onAdd, properties }: {
  onClose: () => void;
  onAdd: (inspection: any) => void;
  properties: Property[];
}) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    property_id: '',
    inspection_type: 'General',
    priority: 'medium',
    scheduled_date: ''
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
      <div className="bg-[#1B2734] border border-[#2A3441] rounded-[16px] w-full max-w-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-white text-xl font-semibold">Schedule New Inspection</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6L18 18" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Title</label>
            <input
              type="text"
              className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Annual Home Inspection"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
            <textarea
              className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7] min-h-[80px]"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="Optional description..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Property</label>
              <select
                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                value={formData.property_id}
                onChange={e => setFormData({ ...formData, property_id: e.target.value })}
              >
                <option value="">Select Property</option>
                {properties.map(prop => (
                  <option key={prop.id} value={prop.id}>{prop.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Inspection Type</label>
              <select
                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                value={formData.inspection_type}
                onChange={e => setFormData({ ...formData, inspection_type: e.target.value })}
              >
                <option value="General">General</option>
                <option value="Pre-Purchase">Pre-Purchase</option>
                <option value="Pre-Sale">Pre-Sale</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Insurance">Insurance</option>
                <option value="Custom">Custom</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Priority</label>
              <select
                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7]"
                value={formData.priority}
                onChange={e => setFormData({ ...formData, priority: e.target.value })}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">
                Scheduled Date <span className="text-gray-500 text-xs">(Optional)</span>
              </label>
              <input
                type="datetime-local"
                className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#1D61E7] [color-scheme:dark]"
                value={formData.scheduled_date}
                onChange={e => setFormData({ ...formData, scheduled_date: e.target.value })}
              />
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
              disabled={!formData.title || !formData.property_id}
            >
              Schedule Inspection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Inspection Detail Modal Component
function InspectionDetailModal({ inspection, onClose, onUpdate, onDelete, isEditing, setIsEditing }: any) {
  // Helper to format date for datetime-local input (YYYY-MM-DDTHH:mm)
  const formatDateForInput = (dateString?: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  const [formData, setFormData] = useState({
    title: inspection.title || '',
    description: inspection.description || '',
    status: inspection.status || 'scheduled',
    priority: inspection.priority || 'medium',
    scheduled_date: formatDateForInput(inspection.scheduled_date)
  });

  const handleSave = () => {
    onUpdate({ ...inspection, ...formData });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-[#1B2734] border border-[#2A3441] rounded-[16px] p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-inter text-[20px] font-semibold leading-[28px] tracking-[-0.02em] text-white">
            {isEditing ? 'Edit Inspection' : `Inspection Details - ${inspection.title}`}
          </h2>
          <div className="flex items-center gap-2">
            {!isEditing && (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-3 py-1.5 rounded-md bg-[#1D61E7] text-white text-sm hover:bg-[#1557D6]"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(inspection.id)}
                  className="px-3 py-1.5 rounded-md bg-[#D80027] text-white text-sm hover:bg-[#B8001F]"
                >
                  Delete
                </button>
              </>
            )}
            {isEditing && (
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 rounded-md text-gray-400 hover:text-white"
              >
                Cancel
              </button>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#2A3441] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M12 4L4 12M4 4L12 12" stroke="#8A8A91" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Title</label>
              {isEditing ? (
                <input
                  className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-3 py-2 text-white"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                />
              ) : (
                <p className="font-inter text-[16px] text-white">{inspection.title}</p>
              )}
            </div>

            <div>
              <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Property</label>
              <p className="font-inter text-[16px] text-white">{inspection.property?.name || 'N/A'}</p>
            </div>

            <div>
              <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Status</label>
              {isEditing ? (
                <select
                  className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-3 py-2 text-white"
                  value={formData.status}
                  onChange={e => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="scheduled">Scheduled</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              ) : (
                <p className="font-inter text-[16px] text-white capitalize">{inspection.status.replace('_', ' ')}</p>
              )}
            </div>

            <div>
              <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Priority</label>
              {isEditing ? (
                <select
                  className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-3 py-2 text-white"
                  value={formData.priority}
                  onChange={e => setFormData({ ...formData, priority: e.target.value })}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              ) : (
                <p className="font-inter text-[16px] text-white capitalize">{inspection.priority}</p>
              )}
            </div>

            <div>
              <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Scheduled Date</label>
              {isEditing ? (
                <input
                  type="datetime-local"
                  className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-3 py-2 text-white [color-scheme:dark]"
                  value={formData.scheduled_date}
                  onChange={e => setFormData({ ...formData, scheduled_date: e.target.value })}
                />
              ) : (
                <p className="font-inter text-[16px] text-white">{formatDate(inspection.scheduled_date)}</p>
              )}
            </div>

            {isEditing && (
              <button
                onClick={handleSave}
                className="w-full py-2 bg-[#1D61E7] text-white rounded-lg hover:bg-[#1557D6] font-medium"
              >
                Save Changes
              </button>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Description</label>
              {isEditing ? (
                <textarea
                  className="w-full bg-[#0C151F] border border-[#2A3441] rounded-lg px-3 py-2 text-white min-h-[100px]"
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                />
              ) : (
                <p className="font-inter text-[16px] text-white">{inspection.description || 'No description provided'}</p>
              )}
            </div>

            <div>
              <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Inspection Type</label>
              <p className="font-inter text-[16px] text-white">{inspection.inspection_type}</p>
            </div>

            <div>
              <label className="font-inter text-[14px] font-medium text-[#8A8A91] mb-2 block">Total Defects</label>
              <p className="font-inter text-[16px] text-white">{inspection.total_defects || 0}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
