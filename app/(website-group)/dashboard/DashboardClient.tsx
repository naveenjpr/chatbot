"use client";
import { useState } from "react";
import { FaRobot, FaUser, FaKey, FaEyeSlash } from "react-icons/fa";
import React from "react";
import { IoEyeSharp } from "react-icons/io5";

export default function DashboardClient() {
    const [tab, setTab] = useState("business");

    return (
        <div className="min-h-screen bg-zinc-100 flex items-center justify-center p-6">
            <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl border">
                {/* Header */}
                <div className="flex items-center gap-4 p-6 border-b">
                    <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-white text-xl">
                        <FaRobot />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold">Chatbot Settings</h2>
                        <p className="text-sm text-zinc-500">
                            Configure your assistant's identity & access
                        </p>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-6 px-6 py-2">
                    <TabBtn
                        active={tab === "business"}
                        onClick={() => setTab("business")}
                        icon={<FaRobot />}
                        label="Business"
                    />
                    <TabBtn
                        active={tab === "persona"}
                        onClick={() => setTab("persona")}
                        icon={<FaUser />}
                        label="Persona"
                    />
                    <TabBtn
                        active={tab === "keys"}
                        onClick={() => setTab("keys")}
                        icon={<FaKey />}
                        label="API Keys"
                    />
                </div>

                {/* Content */}
                <div className="p-6">
                    {tab === "business" && <BusinessForm />}
                    {tab === "persona" && <PersonaForm />}
                    {tab === "keys" && <ApiForm />}
                </div>

                {/* Footer */}
                <div className="p-6 border-t flex justify-end">
                    <button className="bg-zinc-900 text-white px-6 py-3 rounded-xl hover:bg-zinc-800">
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ---------------- Tabs Button ---------------- */

type TabBtnProps = {
    active: boolean;
    onClick: () => void;
    icon: any;
    label: string;
};
function TabBtn({ active, onClick, icon, label }: TabBtnProps) {
    return (
        <button
            onClick={onClick}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border-b border-red-500 transition
      ${active ? "border-black text-black bg-white shadow" : "border-transparent text-zinc-500 hover:text-black"}`}
        >
            {icon} {label}
        </button>
    );
}

/* ---------------- Business ---------------- */
function BusinessForm() {
    return (
        <div className="grid md:grid-cols-2 gap-6">
            <Input label="Business Name *" placeholder="website developer" />
            <Input label="Industry *" placeholder="IT developer" />

            <div className="md:col-span-2">
                <Textarea
                    label="Business Description *"
                    placeholder="Describe your business..."
                />
            </div>
        </div>
    );
}

/* ---------------- Persona ---------------- */
function PersonaForm() {
    return (
        <div className="grid md:grid-cols-2 gap-6">
            <Input label="Bot Name *" placeholder="Naveen saini" />
            <Input label="Communication Tone *" placeholder="Friendly" />

            <div className="md:col-span-2">
                <Textarea
                    label="Personality Description *"
                    placeholder="Describe bot personality..."
                />
            </div>
        </div>
    );
}

/* ---------------- API KEYS ---------------- */
function ApiForm() {
    const [showKey, setShowKey] = useState(false);
    return (
        <div className="space-y-4">
            <label className="text-sm font-medium">API KEY *</label>

            <div className="relative">
                <input
                    type={showKey ? "text" : "password"}
                    className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
                    placeholder="••••••••••••••••••••••"
                />
                <span className="absolute right-4 top-3 text-zinc-500">
                    {showKey ? (
                        <FaEyeSlash onClick={() => setShowKey(false)} />
                    ) : (
                        <IoEyeSharp onClick={() => setShowKey(true)} />
                    )}
                </span>
            </div>
        </div>
    );
}

/* ---------------- Reusable Inputs ---------------- */
type InputProps = {
    label: string;
    placeholder?: string;
};

function Input({ label, placeholder }: InputProps) {
    return (
        <div className="space-y-1">
            <label className="text-sm font-medium">{label}</label>
            <input
                type="text"
                placeholder={placeholder}
                className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
            />
        </div>
    );
}

type TextareaProps = {
    label: string;
    placeholder?: string;
};

function Textarea({ label, placeholder }: TextareaProps) {
    return (
        <div className="space-y-1">
            <label className="text-sm font-medium">{label}</label>
            <textarea
                rows={4}
                placeholder={placeholder}
                className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
            />
        </div>
    );
}
