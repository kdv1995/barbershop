"use client";

import { useEffect, useState } from "react";
import { getAnalytics, getLeads, AnalyticsData, Lead } from "@/lib/storage";
import { Users, Eye, TrendingUp, DollarSign, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function DashboardOverview() {
    const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
    const [recentLeads, setRecentLeads] = useState<Lead[]>([]);

    useEffect(() => {
        setAnalytics(getAnalytics());
        const leads = getLeads().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setRecentLeads(leads.slice(0, 5));
    }, []);

    if (!analytics) return <div className="text-white/50 animate-pulse">Loading analytics...</div>;

    const stats = [
        { name: "Total Page Views", value: analytics.pageViews, icon: Eye, color: "text-blue-500", bg: "bg-blue-500/10" },
        { name: "Total Leads", value: analytics.bookingsCreated, icon: Users, color: "text-[#FFE600]", bg: "bg-[#FFE600]/10" },
        { name: "Conversion Rate", value: analytics.pageViews > 0 ? `${Math.round((analytics.bookingsCreated / analytics.pageViews) * 100)}%` : "0%", icon: TrendingUp, color: "text-green-500", bg: "bg-green-500/10" },
        { name: "Pipeline Value", value: `$${analytics.totalRevenuePotential.toLocaleString()}`, icon: DollarSign, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    ];

    return (
        <div className="space-y-10">
            <div>
                <h1 className="text-3xl font-black mb-2">Dashboard Overview</h1>
                <p className="text-white/50">Welcome back. Here's what's happening today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            key={stat.name}
                            className="glass-panel p-6 rounded-2xl border border-white/5"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                                    <Icon className="w-6 h-6" />
                                </div>
                            </div>
                            <div className="text-3xl font-black mb-1">{stat.value}</div>
                            <div className="text-white/50 text-sm font-medium">{stat.name}</div>
                        </motion.div>
                    );
                })}
            </div>

            <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                    <h2 className="text-xl font-bold">Recent Bookings</h2>
                    <a href="/dashboard/leads" className="text-sm font-medium text-[#FFE600] hover:text-[#FFE600]/80">View all</a>
                </div>

                {recentLeads.length === 0 ? (
                    <div className="p-10 text-center text-white/40 flex flex-col items-center">
                        <Calendar className="w-10 h-10 mb-3 opacity-50" />
                        <p>No recent bookings found.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-white/5">
                        {recentLeads.map(lead => (
                            <div key={lead.id} className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                                <div>
                                    <div className="font-bold text-lg">{lead.name}</div>
                                    <div className="text-white/50 text-sm">{lead.service} — {lead.date} at {lead.time}</div>
                                </div>
                                <div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${lead.status === 'new' ? 'bg-blue-500/20 text-blue-400' :
                                            lead.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                                                lead.status === 'cancelled' ? 'bg-red-500/20 text-red-400' :
                                                    'bg-white/10 text-white/60'
                                        }`}>
                                        {lead.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
