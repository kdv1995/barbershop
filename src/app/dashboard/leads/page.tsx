"use client";

import { useEffect, useState } from "react";
import { getLeads, updateLeadStatus, deleteLead, Lead, LeadStatus } from "@/lib/storage";
import { Check, X, Trash2, Search, Filter } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LeadsPage() {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState<LeadStatus | "all">("all");

    const refreshLeads = () => {
        setLeads(getLeads().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    };

    useEffect(() => {
        refreshLeads();
    }, []);

    const handleStatusChange = (id: string, status: LeadStatus) => {
        updateLeadStatus(id, status);
        refreshLeads();
    };

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this lead?")) {
            deleteLead(id);
            refreshLeads();
        }
    };

    const filteredLeads = leads.filter(l => {
        const matchesSearch = l.name.toLowerCase().includes(search.toLowerCase()) ||
            l.email.toLowerCase().includes(search.toLowerCase()) ||
            l.service.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = statusFilter === "all" || l.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black mb-2">Leads Management</h1>
                    <p className="text-white/50">View and manage all booking requests.</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            type="text"
                            placeholder="Search leads..."
                            className="bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-[#FFE600] transition-colors"
                        />
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value as any)}
                            className="bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-8 text-sm focus:outline-none focus:border-[#FFE600] transition-colors appearance-none"
                        >
                            <option value="all">All Status</option>
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="glass-panel border border-white/10 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/10 bg-white/5">
                                <th className="p-4 font-semibold text-sm text-white/60">Client Details</th>
                                <th className="p-4 font-semibold text-sm text-white/60">Service</th>
                                <th className="p-4 font-semibold text-sm text-white/60">Appointment</th>
                                <th className="p-4 font-semibold text-sm text-white/60">Status</th>
                                <th className="p-4 font-semibold text-sm text-white/60 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence>
                                {filteredLeads.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="p-10 text-center text-white/40">
                                            No matching leads found.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredLeads.map(lead => (
                                        <motion.tr
                                            layout
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            key={lead.id}
                                            className="border-b border-white/5 hover:bg-white/[0.02] last:border-0"
                                        >
                                            <td className="p-4">
                                                <div className="font-bold">{lead.name}</div>
                                                <div className="text-xs text-white/50 mt-1">{lead.email} • {lead.phone}</div>
                                            </td>
                                            <td className="p-4">
                                                <div className="font-medium text-white/80">{lead.service}</div>
                                            </td>
                                            <td className="p-4">
                                                <div className="font-medium">{lead.date}</div>
                                                <div className="text-xs text-white/50 mt-1">{lead.time}</div>
                                            </td>
                                            <td className="p-4">
                                                <select
                                                    value={lead.status}
                                                    onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                                                    className={`text-xs font-bold uppercase px-2 py-1 rounded bg-transparent focus:outline-none focus:ring-1 focus:ring-white/20 cursor-pointer ${lead.status === 'new' ? 'text-blue-400' :
                                                            lead.status === 'completed' ? 'text-green-400' :
                                                                lead.status === 'cancelled' ? 'text-red-400' :
                                                                    'text-white/60'
                                                        }`}
                                                >
                                                    <option className="bg-black text-white" value="new">New</option>
                                                    <option className="bg-black text-white" value="contacted">Contacted</option>
                                                    <option className="bg-black text-white" value="completed">Completed</option>
                                                    <option className="bg-black text-white" value="cancelled">Cancelled</option>
                                                </select>
                                            </td>
                                            <td className="p-4 text-right space-x-2">
                                                {lead.status !== 'completed' && (
                                                    <button
                                                        onClick={() => handleStatusChange(lead.id, 'completed')}
                                                        className="p-2 hover:bg-green-500/20 text-green-500 rounded-lg transition-colors"
                                                        title="Mark Completed"
                                                    >
                                                        <Check className="w-4 h-4" />
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => handleDelete(lead.id)}
                                                    className="p-2 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors"
                                                    title="Delete Lead"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))
                                )}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
