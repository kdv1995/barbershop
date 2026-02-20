"use client";

import { useState } from "react";
import { Save } from "lucide-react";

export default function SettingsPage() {
    const [saving, setSaving] = useState(false);

    const handleSave = () => {
        setSaving(true);
        setTimeout(() => setSaving(false), 1000);
    };

    return (
        <div className="space-y-8 max-w-2xl">
            <div>
                <h1 className="text-3xl font-black mb-2">Platform Settings</h1>
                <p className="text-white/50">Configure your barbershop platform preferences.</p>
            </div>

            <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-6">
                <h2 className="text-xl font-bold border-b border-white/10 pb-4">General Information</h2>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-white/60">Shop Name</label>
                        <input
                            defaultValue="NANO Barbers"
                            type="text"
                            className="w-full bg-black/50 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-[#FFE600] transition-colors"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-white/60">Contact Email</label>
                        <input
                            defaultValue="hello@nanobarbers.com"
                            type="email"
                            className="w-full bg-black/50 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-[#FFE600] transition-colors"
                        />
                    </div>

                    <div className="space-y-2 flex items-center justify-between">
                        <div>
                            <div className="font-medium">Accept New Bookings</div>
                            <div className="text-sm text-white/50">Allow customers to book via landing page</div>
                        </div>
                        <div className="w-12 h-6 bg-[#FFE600] rounded-full relative cursor-pointer">
                            <div className="absolute right-1 top-1 w-4 h-4 bg-black rounded-full" />
                        </div>
                    </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-6 py-3 bg-[#FFE600] hover:bg-[#FFE600]/90 text-black font-bold rounded-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
                    >
                        {saving ? "Saving..." : <><Save className="w-4 h-4" /> Save Settings</>}
                    </button>
                </div>
            </div>
        </div>
    );
}
