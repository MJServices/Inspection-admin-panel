'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';

interface SubscriptionPlan {
    id: string;
    name: string;
    display_name: string;
    description: string;
    price_monthly: number;
    price_yearly: number;
    max_inspections: number;
    max_properties: number;
    max_users: number;
    has_ar_measurement: boolean;
    has_ai_mold_detection: boolean;
    has_priority_support: boolean;
    storage_gb: number;
}

interface Subscription {
    id: string;
    plan_id: string;
    status: string;
    billing_cycle: string;
    current_period_end: string;
    plan: SubscriptionPlan;
}

interface Invoice {
    id: string;
    invoice_number: string;
    amount: number;
    status: string;
    created_at: string;
    due_date: string;
    paid_at?: string;
}

interface BillingStats {
    mrr: number;
    activeSubscriptions: number;
    pendingInvoices: number;
}

export default function BillingClient({
    initialPlans,
    initialSubscription,
    initialInvoices,
    initialStats
}: {
    initialPlans: SubscriptionPlan[];
    initialSubscription: Subscription | null;
    initialInvoices: Invoice[];
    initialStats: BillingStats;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [editPlanOpen, setEditPlanOpen] = useState(false);
    const [plans] = useState<SubscriptionPlan[]>(initialPlans);
    const [subscription] = useState<Subscription | null>(initialSubscription);
    const [invoices] = useState<Invoice[]>(initialInvoices);
    const [stats] = useState<BillingStats>(initialStats);

    const router = useRouter();
    const supabase = createClient();

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'paid':
            case 'active':
                return '#5EE83B';
            case 'overdue':
            case 'past_due':
                return '#D80027';
            case 'pending':
                return '#FFA500';
            default:
                return '#8A8A91';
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

                        {/* Subscription & Billing - Active */}
                        <div className="flex items-center gap-[12px] p-[12px] bg-[#1D61E7] rounded-[8px] shadow-[0px_0px_0px_1px_rgba(55,93,251,1),0px_1px_4px_0px_rgba(37,62,167,0.5)]">
                            <div className="w-[24px] h-[24px] flex items-center justify-center shrink-0">
                                <Image src="/images/billing-icon.svg" alt="Billing" width={24} height={24} />
                            </div>
                            <span className="font-inter text-[16px] sm:text-[20px] font-medium leading-[24px] sm:leading-[28px] tracking-[-0.02em] text-white">Subscription & Billing</span>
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
                        {/* This Month Dropdown */}
                        <div className="hidden sm:flex items-center gap-2 bg-[#1B2734] border border-[#2A3441] rounded-[8px] px-3 py-2">
                            <span className="font-inter text-[14px] font-medium text-white">This Month</span>
                            <Image src="/images/dropdown-arrow.svg" alt="Dropdown" width={12} height={12} />
                        </div>

                        {/* Export Button */}
                        <button className="hidden sm:flex items-center gap-2 bg-[#1D61E7] hover:bg-[#1557D6] text-white px-4 py-2 rounded-[8px] font-inter text-[14px] font-medium transition-colors">
                            <span>Export</span>
                            <Image src="/images/export-icon.svg" alt="Export" width={16} height={16} />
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
                    {/* Header Section */}
                    <div className="mb-6 sm:mb-8">
                        <h1 className="font-inter text-[20px] sm:text-[24px] lg:text-[28px] font-semibold leading-[28px] sm:leading-[32px] lg:leading-[36px] tracking-[-0.02em] text-white">
                            Subscription & Billing
                        </h1>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
                        {/* Monthly Recurring Revenue */}
                        <div className="bg-[#1D61E7] rounded-[12px] p-4 sm:p-6">
                            <div className="mb-2">
                                <h3 className="font-inter text-[14px] sm:text-[16px] font-medium leading-[20px] sm:leading-[24px] tracking-[-0.01em] text-white opacity-90">
                                    Monthly Recurring Revenue
                                </h3>
                            </div>
                            <div className="flex items-baseline gap-2 mb-2">
                                <span className="font-inter text-[28px] sm:text-[32px] font-bold leading-[36px] sm:leading-[40px] tracking-[-0.02em] text-white">
                                    {formatCurrency(stats.mrr)}
                                </span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Image src="/images/arrow-up-icon.svg" alt="Up" width={12} height={12} />
                                <span className="font-inter text-[12px] sm:text-[14px] font-medium leading-[16px] sm:leading-[20px] tracking-[-0.01em] text-white opacity-90">
                                    +8.0%
                                </span>
                            </div>
                        </div>

                        {/* Active Subscriptions */}
                        <div className="bg-[#1D61E7] rounded-[12px] p-4 sm:p-6">
                            <div className="mb-2">
                                <h3 className="font-inter text-[14px] sm:text-[16px] font-medium leading-[20px] sm:leading-[24px] tracking-[-0.01em] text-white opacity-90">
                                    Active Subscriptions
                                </h3>
                            </div>
                            <div className="flex items-baseline gap-2 mb-2">
                                <span className="font-inter text-[28px] sm:text-[32px] font-bold leading-[36px] sm:leading-[40px] tracking-[-0.02em] text-white">
                                    {stats.activeSubscriptions}
                                </span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Image src="/images/arrow-up-icon.svg" alt="Up" width={12} height={12} />
                                <span className="font-inter text-[12px] sm:text-[14px] font-medium leading-[16px] sm:leading-[20px] tracking-[-0.01em] text-white opacity-90">
                                    +12
                                </span>
                            </div>
                        </div>

                        {/* Pending Invoices */}
                        <div className="bg-[#1D61E7] rounded-[12px] p-4 sm:p-6 sm:col-span-2 lg:col-span-1">
                            <div className="mb-2">
                                <h3 className="font-inter text-[14px] sm:text-[16px] font-medium leading-[20px] sm:leading-[24px] tracking-[-0.01em] text-white opacity-90">
                                    Pending Invoices
                                </h3>
                            </div>
                            <div className="flex items-baseline gap-2 mb-2">
                                <span className="font-inter text-[28px] sm:text-[32px] font-bold leading-[36px] sm:leading-[40px] tracking-[-0.02em] text-white">
                                    {formatCurrency(stats.pendingInvoices)}
                                </span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Image src="/images/arrow-up-icon.svg" alt="Up" width={12} height={12} />
                                <span className="font-inter text-[12px] sm:text-[14px] font-medium leading-[16px] sm:leading-[20px] tracking-[-0.01em] text-white opacity-90">
                                    +6.0
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Current Plan */}
                    {subscription && (
                        <div className="bg-[#1B2734] border border-[#2A3441] rounded-[12px] sm:rounded-[16px] p-4 sm:p-6 mb-6 sm:mb-8">
                            <h3 className="font-inter text-[16px] sm:text-[18px] font-semibold leading-[22px] sm:leading-[24px] tracking-[-0.02em] text-white mb-4">
                                Current Plan
                            </h3>
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div>
                                    <h4 className="font-inter text-[18px] sm:text-[20px] font-bold leading-[24px] sm:leading-[28px] tracking-[-0.02em] text-white mb-1">
                                        {subscription.plan.display_name}
                                    </h4>
                                    <p className="font-inter text-[14px] leading-[20px] tracking-[-0.01em] text-[#8A8A91] mb-2">
                                        {subscription.plan.description}
                                    </p>
                                    <p className="font-inter text-[16px] font-medium leading-[22px] tracking-[-0.01em] text-white">
                                        {formatCurrency(subscription.billing_cycle === 'monthly' ? subscription.plan.price_monthly : subscription.plan.price_yearly)}
                                        <span className="text-[#8A8A91] text-[14px]">/{subscription.billing_cycle}</span>
                                    </p>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setEditPlanOpen(true)}
                                        className="bg-[#1D61E7] hover:bg-[#1557D6] text-white px-4 py-2 rounded-[8px] font-inter text-[14px] font-medium transition-colors"
                                    >
                                        Change Plan
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Available Plans */}
                    <div className="bg-[#1B2734] border border-[#2A3441] rounded-[12px] sm:rounded-[16px] p-4 sm:p-6 mb-6 sm:mb-8">
                        <h3 className="font-inter text-[16px] sm:text-[18px] font-semibold leading-[22px] sm:leading-[24px] tracking-[-0.02em] text-white mb-4 sm:mb-6">
                            Available Plans
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {plans.map((plan) => (
                                <div
                                    key={plan.id}
                                    className={`bg-[#0C151F] border rounded-[12px] p-6 ${subscription?.plan_id === plan.id
                                            ? 'border-[#1D61E7]'
                                            : 'border-[#2A3441]'
                                        }`}
                                >
                                    <h4 className="font-inter text-[18px] font-bold leading-[24px] tracking-[-0.02em] text-white mb-2">
                                        {plan.display_name}
                                    </h4>
                                    <p className="font-inter text-[14px] leading-[20px] tracking-[-0.01em] text-[#8A8A91] mb-4">
                                        {plan.description}
                                    </p>
                                    <div className="mb-4">
                                        <span className="font-inter text-[28px] font-bold leading-[36px] tracking-[-0.02em] text-white">
                                            {formatCurrency(plan.price_monthly)}
                                        </span>
                                        <span className="font-inter text-[14px] leading-[20px] tracking-[-0.01em] text-[#8A8A91]">/month</span>
                                    </div>
                                    <ul className="space-y-2 mb-6">
                                        <li className="flex items-center gap-2 text-[14px] text-white">
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <path d="M13 4L6 11L3 8" stroke="#5EE83B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            {plan.max_inspections === -1 ? 'Unlimited' : plan.max_inspections} inspections
                                        </li>
                                        {plan.has_ar_measurement && (
                                            <li className="flex items-center gap-2 text-[14px] text-white">
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                    <path d="M13 4L6 11L3 8" stroke="#5EE83B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                AR Measurement
                                            </li>
                                        )}
                                        {plan.has_ai_mold_detection && (
                                            <li className="flex items-center gap-2 text-[14px] text-white">
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                    <path d="M13 4L6 11L3 8" stroke="#5EE83B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                AI Mold Detection
                                            </li>
                                        )}
                                        {plan.has_priority_support && (
                                            <li className="flex items-center gap-2 text-[14px] text-white">
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                    <path d="M13 4L6 11L3 8" stroke="#5EE83B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                Priority Support
                                            </li>
                                        )}
                                        <li className="flex items-center gap-2 text-[14px] text-white">
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <path d="M13 4L6 11L3 8" stroke="#5EE83B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            {plan.storage_gb}GB Storage
                                        </li>
                                    </ul>
                                    {subscription?.plan_id === plan.id ? (
                                        <button
                                            disabled
                                            className="w-full bg-[#2A3441] text-[#8A8A91] px-4 py-2 rounded-[8px] font-inter text-[14px] font-medium cursor-not-allowed"
                                        >
                                            Current Plan
                                        </button>
                                    ) : (
                                        <button
                                            className="w-full bg-[#1D61E7] hover:bg-[#1557D6] text-white px-4 py-2 rounded-[8px] font-inter text-[14px] font-medium transition-colors"
                                        >
                                            Upgrade
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Billing History */}
                    <div className="bg-[#1B2734] border border-[#2A3441] rounded-[12px] sm:rounded-[16px] p-4 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 gap-2">
                            <h3 className="font-inter text-[16px] sm:text-[18px] font-semibold leading-[22px] sm:leading-[24px] tracking-[-0.02em] text-white">
                                Billing History
                            </h3>
                            <button className="bg-[#1D61E7] hover:bg-[#1557D6] text-white px-4 py-2 rounded-[8px] font-inter text-[14px] font-medium transition-colors flex items-center gap-2 w-fit">
                                <span>Export</span>
                                <Image src="/images/export-icon.svg" alt="Export" width={16} height={16} />
                            </button>
                        </div>

                        {/* Desktop Table View */}
                        <div className="hidden sm:block overflow-x-auto">
                            {/* Table Header */}
                            <div className="grid grid-cols-5 gap-4 p-3 sm:p-4 bg-[#0C151F] rounded-t-[8px] sm:rounded-t-[12px] border border-[#2A3441]">
                                <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                                    Invoice ID
                                </div>
                                <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                                    Date
                                </div>
                                <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                                    Amount
                                </div>
                                <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                                    Due Date
                                </div>
                                <div className="font-inter text-[13px] sm:text-[14px] font-medium leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-[#8A8A91]">
                                    Status
                                </div>
                            </div>

                            {/* Table Rows */}
                            {invoices.map((invoice) => (
                                <div key={invoice.id} className="grid grid-cols-5 gap-4 p-3 sm:p-4 border-l border-r border-b border-[#2A3441] hover:bg-[#0C151F] transition-colors last:rounded-b-[8px] sm:last:rounded-b-[12px]">
                                    <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                                        {invoice.invoice_number}
                                    </div>
                                    <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                                        {formatDate(invoice.created_at)}
                                    </div>
                                    <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                                        {formatCurrency(invoice.amount)}
                                    </div>
                                    <div className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] text-white">
                                        {formatDate(invoice.due_date)}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getStatusColor(invoice.status) }}></div>
                                        <span className="font-inter text-[13px] sm:text-[14px] leading-[18px] sm:leading-[20px] tracking-[-0.01em] capitalize" style={{ color: getStatusColor(invoice.status) }}>
                                            {invoice.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Mobile List View */}
                        <div className="block sm:hidden space-y-3">
                            {invoices.map((invoice) => (
                                <div key={invoice.id} className="bg-[#0C151F] border border-[#2A3441] rounded-[8px] p-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <p className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-white mb-1">
                                                {invoice.invoice_number}
                                            </p>
                                            <p className="font-inter text-[12px] leading-[16px] tracking-[-0.01em] text-[#8A8A91]">
                                                {formatDate(invoice.created_at)}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-inter text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-white mb-1">
                                                {formatCurrency(invoice.amount)}
                                            </p>
                                            <div className="flex items-center justify-end gap-1">
                                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getStatusColor(invoice.status) }}></div>
                                                <span className="font-inter text-[12px] leading-[16px] tracking-[-0.01em] capitalize" style={{ color: getStatusColor(invoice.status) }}>
                                                    {invoice.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
