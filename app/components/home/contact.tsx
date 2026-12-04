"use client";

import React, { useState } from "react";
import { DATA } from "@/app/data";

const FUN_ALIASES = DATA.contact.aliases;

interface ClientTelemetry {
    timezone: string;
    localTime: string;
    screen: string;
    viewport: string;
    pixelRatio: string;
    orientation: string;
    colorScheme: string;
    language: string;
    languages: string;
    platform: string;
    deviceModel: string;
    osVersion: string;
    architecture: string;
    cpuCores: string;
    deviceMemoryGb: string;
    touchPoints: string;
    gpu: string;
    connection: string;
    cookiesEnabled: boolean;
    webdriver: boolean;
    timeOnPageSec: number;
    historyLength: number;
    referrer: string;
    pageUrl: string;
}

function getWebGlRenderer(): string {
    try {
        const canvas = document.createElement("canvas");
        const gl =
            canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
        if (!gl || !("getExtension" in gl)) return "";
        const webgl = gl as WebGLRenderingContext;
        const ext = webgl.getExtension("WEBGL_debug_renderer_info");
        if (!ext) return "";
        const renderer = webgl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
        return typeof renderer === "string" ? renderer.trim().slice(0, 100) : "";
    } catch {
        return "";
    }
}

async function collectClientTelemetry(): Promise<ClientTelemetry> {
    const nav = navigator as Navigator & {
        deviceMemory?: number;
        connection?: {
            effectiveType?: string;
            downlink?: number;
            rtt?: number;
            saveData?: boolean;
        };
        userAgentData?: {
            getHighEntropyValues?: (hints: string[]) => Promise<{
                model?: string;
                platformVersion?: string;
                architecture?: string;
                bitness?: string;
            }>;
        };
    };

    let deviceModel = "";
    let osVersion = "";
    let architecture = "";

    try {
        if (nav.userAgentData?.getHighEntropyValues) {
            const hints = await Promise.race([
                nav.userAgentData.getHighEntropyValues([
                    "model",
                    "platformVersion",
                    "architecture",
                    "bitness",
                ]),
                new Promise<null>((resolve) => setTimeout(() => resolve(null), 250)),
            ]);
            if (hints) {
                deviceModel = hints.model?.trim() || "";
                osVersion = hints.platformVersion?.trim() || "";
                architecture = [hints.architecture, hints.bitness ? `${hints.bitness}-bit` : ""]
                    .filter(Boolean)
                    .join(" ");
            }
        }
    } catch {
        // ignore unsupported UA Client Hints
    }

    const conn = nav.connection;
    const connectionParts = conn
        ? [
              conn.effectiveType?.toUpperCase(),
              typeof conn.downlink === "number" ? `${conn.downlink} Mbps` : "",
              typeof conn.rtt === "number" ? `${conn.rtt}ms RTT` : "",
              conn.saveData ? "Data Saver" : "",
          ].filter(Boolean)
        : [];

    let localTime = "";
    try {
        localTime = new Intl.DateTimeFormat("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        }).format(new Date());
    } catch {
        localTime = new Date().toISOString();
    }

    return {
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
        localTime,
        screen: `${window.screen.width}x${window.screen.height}`,
        viewport: `${window.innerWidth}x${window.innerHeight}`,
        pixelRatio: `${window.devicePixelRatio || 1}x`,
        orientation: window.screen.orientation?.type || "",
        colorScheme: window.matchMedia?.("(prefers-color-scheme: dark)")?.matches
            ? "Dark"
            : "Light",
        language: nav.language || "",
        languages: Array.isArray(nav.languages)
            ? nav.languages.slice(0, 4).join(", ")
            : "",
        platform: nav.platform || "",
        deviceModel,
        osVersion,
        architecture,
        cpuCores:
            typeof nav.hardwareConcurrency === "number"
                ? `${nav.hardwareConcurrency} cores`
                : "",
        deviceMemoryGb:
            typeof nav.deviceMemory === "number" ? `~${nav.deviceMemory} GB` : "",
        touchPoints:
            typeof nav.maxTouchPoints === "number"
                ? nav.maxTouchPoints > 0
                    ? `Touch (${nav.maxTouchPoints} pts)`
                    : "Pointer / Non-touch"
                : "",
        gpu: getWebGlRenderer(),
        connection: connectionParts.join(" · "),
        cookiesEnabled: Boolean(nav.cookieEnabled),
        webdriver: Boolean(nav.webdriver),
        timeOnPageSec:
            typeof performance !== "undefined"
                ? Math.max(0, Math.round(performance.now() / 1000))
                : 0,
        historyLength: window.history.length || 1,
        referrer: document.referrer || "",
        pageUrl: window.location.href || "",
    };
}

export const Contact: React.FC = () => {
    const [isAnonymous, setIsAnonymous] = useState(false);
    const [aliasIndex, setAliasIndex] = useState(0);
    const [aliasShuffles, setAliasShuffles] = useState(0);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [errors, setErrors] = useState<{
        name?: string;
        email?: string;
        message?: string;
    }>({});

    const [touched, setTouched] = useState<{
        name?: boolean;
        email?: boolean;
        message?: boolean;
    }>({});

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [honeypot, setHoneypot] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submittedType, setSubmittedType] = useState<"standard" | "anonymous">(
        "standard"
    );

    const currentAlias = FUN_ALIASES[aliasIndex % FUN_ALIASES.length];

    const handleShuffleAlias = () => {
        setAliasIndex((prev) => (prev + 1) % FUN_ALIASES.length);
        setAliasShuffles((prev) => prev + 1);
    };

    const validate = (fieldValues = formData, anonymousMode = isAnonymous) => {
        const newErrors: { name?: string; email?: string; message?: string } = {};

        if (!anonymousMode) {
            if (!fieldValues.name.trim()) {
                newErrors.name = "Please enter your name.";
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!fieldValues.email.trim() || !emailRegex.test(fieldValues.email)) {
                newErrors.email = "Please enter a valid email.";
            }
        }

        if (!fieldValues.message.trim()) {
            newErrors.message = anonymousMode
                ? "Please enter your message."
                : "Tell me a little about the project.";
        }

        return newErrors;
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        const updated = { ...formData, [name]: value };
        setFormData(updated);

        if (touched[name as keyof typeof touched]) {
            const validationErrors = validate(updated);
            setErrors((prev) => ({
                ...prev,
                [name]: validationErrors[name as keyof typeof validationErrors],
            }));
        }
    };

    const handleBlur = (
        e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
        const validationErrors = validate();
        setErrors((prev) => ({
            ...prev,
            [name]: validationErrors[name as keyof typeof validationErrors],
        }));
    };

    const handleToggleAnonymous = () => {
        const nextMode = !isAnonymous;
        setIsAnonymous(nextMode);
        setSubmitError(null);
        const newErrors = validate(formData, nextMode);
        setErrors(newErrors);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitError(null);

        setTouched({
            name: true,
            email: true,
            message: true,
        });

        const validationErrors = validate();
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        setIsSubmitting(true);

        try {
            const clientMeta = await collectClientTelemetry();
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    isAnonymous,
                    alias: isAnonymous ? currentAlias : "",
                    name: isAnonymous ? "" : formData.name.trim(),
                    email: isAnonymous ? "" : formData.email.trim(),
                    message: formData.message.trim(),
                    website: honeypot,
                    meta: {
                        ...clientMeta,
                        aliasShuffles: isAnonymous ? aliasShuffles : 0,
                    },
                }),
            });

            const data = (await response.json().catch(() => null)) as
                | { ok?: boolean; error?: string }
                | null;

            if (!response.ok || !data?.ok) {
                setSubmitError(
                    data?.error ||
                        "Failed to send your message. Please try again in a moment."
                );
                return;
            }

            setSubmittedType(isAnonymous ? "anonymous" : "standard");
            setIsSubmitted(true);
            setHoneypot("");
        } catch {
            setSubmitError(
                "Network error while sending your message. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleReset = () => {
        setFormData({ name: "", email: "", message: "" });
        setHoneypot("");
        setAliasShuffles(0);
        setSubmitError(null);
        setErrors({});
        setTouched({});
        setIsSubmitted(false);
    };

    return (
        <div className="content-container border-l border-r border-black/20 !py-8 sm:!py-12">
            {isSubmitted ? (
                <div className="bg-white dark:bg-[#1a1a1f] rounded-2xl p-8 sm:p-10 border border-black/10 dark:border-white/10 shadow-[0px_4px_20px_rgba(0,0,0,0.04)] text-center flex flex-col items-center max-w-xl mx-auto">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-3xl mb-5 shadow-sm">
                        {submittedType === "anonymous" ? "🕶️" : "🚀"}
                    </div>

                    <h3 className="text-2xl font-bold text-[#222222] dark:text-white mb-2">
                        {submittedType === "anonymous"
                            ? "Secret Note Dispatched!"
                            : "Message Sent Successfully!"}
                    </h3>

                    <p className="text-[#666666] dark:text-[#a1a1aa] text-[15px] max-w-md leading-relaxed mb-6">
                        {submittedType === "anonymous" ? (
                            <>
                                Your anonymous message as <b>{currentAlias}</b> was delivered
                                straight to Joynal&apos;s desk with 100% privacy. No trace left
                                behind!
                            </>
                        ) : (
                            <>
                                Thanks for reaching out, <b>{formData.name}</b>! I have received
                                your message and will get back to you as soon as possible.
                            </>
                        )}
                    </p>

                    <button
                        type="button"
                        onClick={handleReset}
                        data-cursor-text="Reset"
                        className="px-6 py-2.5 rounded-full bg-[#222222] hover:bg-black dark:bg-white dark:text-[#18181b] dark:hover:bg-gray-100 text-white text-[14px] font-medium transition-all shadow-sm active:scale-95"
                    >
                        Send Another Message
                    </button>
                </div>
            ) : (
                <div className="w-full">
                    {/* Top Description */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                        <p className="text-[#555555] dark:text-[#a1a1aa] text-[15px] sm:text-[16px] leading-relaxed max-w-xl font-normal">
                            Whether it&apos;s a collaboration, an opportunity, or just a
                            conversation, I&apos;m always open. Tell me what&apos;s on your
                            mind.
                        </p>

                        {/* Fun Anonymous Mode Toggle */}
                        <button
                            type="button"
                            onClick={handleToggleAnonymous}
                            data-cursor-text="Toggle"
                            className={`w-max shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all duration-200 border ${
                                isAnonymous
                                    ? "bg-[#222222] text-white border-[#222222] dark:bg-white dark:text-[#18181b] dark:border-white shadow-sm"
                                    : "bg-white text-[#666666] border-black/15 hover:border-black/30 hover:text-[#222222] dark:bg-[#1a1a1f] dark:text-[#a1a1aa] dark:border-white/10 dark:hover:border-white/20 dark:hover:text-white"
                            }`}
                            title="Toggle Anonymous Mode"
                        >
                            <span>{isAnonymous ? "🕶️" : "🎭"}</span>
                            <span>{isAnonymous ? "Incognito Active" : "Anonymous Mode"}</span>
                            <span
                                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                                    isAnonymous ? "bg-emerald-400" : "bg-black/20 dark:bg-white/30"
                                }`}
                            />
                        </button>
                    </div>

                    {/* Anonymous Fun Banner when active */}
                    {isAnonymous && (
                        <div className="mb-6 p-3.5 sm:p-4 rounded-xl bg-[#222222] dark:bg-[#18181b] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm border border-white/10 animate-fadeIn">
                            <div className="flex items-center gap-2.5">
                                <span className="text-xl">🕵️‍♂️</span>
                                <div>
                                    <div className="text-[13px] font-semibold text-white/90">
                                        Incognito Note Active
                                    </div>
                                    <div className="text-[12px] text-white/60">
                                        Sending as:{" "}
                                        <span className="text-white font-medium">
                                            {currentAlias}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleShuffleAlias}
                                data-cursor-text="Shuffle"
                                className="self-start sm:self-auto text-[12px] font-medium px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center gap-1.5"
                                title="Generate another alias"
                            >
                                <span>🎲</span>
                                <span>Shuffle Alias</span>
                            </button>
                        </div>
                    )}

                    {/* The Contact Form */}
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                        {/* Honeypot anti-spam field (hidden from users) */}
                        <input
                            type="text"
                            name="website"
                            value={honeypot}
                            onChange={(e) => setHoneypot(e.target.value)}
                            tabIndex={-1}
                            autoComplete="off"
                            aria-hidden="true"
                            className="hidden"
                        />
                        {/* NAME & EMAIL ROW */}
                        <div
                            className={`grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 transition-opacity duration-200 ${
                                isAnonymous ? "opacity-60" : "opacity-100"
                            }`}
                        >
                            {/* NAME FIELD */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label
                                        htmlFor="contact-name"
                                        className="text-[11px] sm:text-[12px] font-bold text-[#666666] dark:text-[#a1a1aa] tracking-[0.06em] uppercase block"
                                    >
                                        Name
                                    </label>
                                    {isAnonymous && (
                                        <span className="text-[10px] uppercase font-semibold text-gray-500">
                                            Optional
                                        </span>
                                    )}
                                </div>
                                <input
                                    id="contact-name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    disabled={isAnonymous}
                                    placeholder={isAnonymous ? currentAlias : "Your name"}
                                    className={`w-full bg-white dark:bg-[#1a1a1f] rounded-md px-4 py-3 sm:py-3.5 text-[15px] text-[#222222] dark:text-white placeholder:text-[#9ca3af] dark:placeholder:text-zinc-500 border transition-colors duration-150 outline-none ${
                                        errors.name
                                            ? "border-[#f43f5e] dark:border-[#f43f5e] focus:border-[#f43f5e]"
                                            : "border-black/15 dark:border-white/15 hover:border-black/30 dark:hover:border-white/30 focus:border-[#222222] dark:focus:border-white"
                                    } ${isAnonymous ? "bg-gray-50 dark:bg-zinc-900 cursor-not-allowed" : ""}`}
                                />
                                {errors.name && (
                                    <p className="mt-1.5 text-[13px] text-[#f43f5e] dark:text-[#f43f5e]">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* EMAIL FIELD */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label
                                        htmlFor="contact-email"
                                        className="text-[11px] sm:text-[12px] font-bold text-[#666666] dark:text-[#a1a1aa] tracking-[0.06em] uppercase block"
                                    >
                                        Email
                                    </label>
                                    {isAnonymous && (
                                        <span className="text-[10px] uppercase font-semibold text-gray-500">
                                            Hidden &amp; Optional
                                        </span>
                                    )}
                                </div>
                                <input
                                    id="contact-email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    disabled={isAnonymous}
                                    placeholder={
                                        isAnonymous ? "stealth@incognito.dev" : "you@company.com"
                                    }
                                    className={`w-full bg-white dark:bg-[#1a1a1f] rounded-md px-4 py-3 sm:py-3.5 text-[15px] text-[#222222] dark:text-white placeholder:text-[#9ca3af] dark:placeholder:text-zinc-500 border transition-colors duration-150 outline-none ${
                                        errors.email
                                            ? "border-[#f43f5e] dark:border-[#f43f5e] focus:border-[#f43f5e]"
                                            : "border-black/15 dark:border-white/15 hover:border-black/30 dark:hover:border-white/30 focus:border-[#222222] dark:focus:border-white"
                                    } ${isAnonymous ? "bg-gray-50 dark:bg-zinc-900 cursor-not-allowed" : ""}`}
                                />
                                {errors.email && (
                                    <p className="mt-1.5 text-[13px] text-[#f43f5e] dark:text-[#f43f5e]">
                                        {errors.email}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* PROJECT / MESSAGE FIELD */}
                        <div>
                            <label
                                htmlFor="contact-message"
                                className="text-[11px] sm:text-[12px] font-bold text-[#666666] dark:text-[#a1a1aa] tracking-[0.06em] uppercase mb-2 block"
                            >
                                {isAnonymous ? "Anonymous Message" : "PROJECT / MESSAGE"}
                            </label>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows={4}
                                value={formData.message}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder={
                                    isAnonymous
                                        ? "Got a hot take, secret feedback, friendly roast, or random idea? Say whatever you want anonymously..."
                                        : "Tell me a bit about the project, role, or idea."
                                }
                                className={`w-full bg-white dark:bg-[#1a1a1f] rounded-md px-4 py-3 sm:py-3.5 text-[15px] text-[#222222] dark:text-white placeholder:text-[#9ca3af] dark:placeholder:text-zinc-500 border transition-colors duration-150 outline-none resize-y min-h-[140px] ${
                                    errors.message
                                        ? "border-[#f43f5e] dark:border-[#f43f5e] focus:border-[#f43f5e]"
                                        : "border-black/15 dark:border-white/15 hover:border-black/30 dark:hover:border-white/30 focus:border-[#222222] dark:focus:border-white"
                                }`}
                            />
                            {errors.message && (
                                <p className="mt-1.5 text-[13px] text-[#f43f5e] dark:text-[#f43f5e]">
                                    {errors.message}
                                </p>
                            )}
                        </div>

                        {submitError && (
                            <p
                                role="alert"
                                className="text-[13px] font-medium text-[#f43f5e] dark:text-[#f43f5e]"
                            >
                                {submitError}
                            </p>
                        )}

                        {/* SUBMIT BUTTON */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                data-cursor-text={isSubmitting ? "Sending" : "Send"}
                                className="w-full py-3.5 sm:py-4 px-6 rounded-full bg-[#222222] hover:bg-black dark:bg-white dark:text-[#18181b] dark:hover:bg-zinc-200 text-white font-medium text-[15px] transition-all duration-200 shadow-sm active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 select-none"
                            >
                                {isSubmitting ? (
                                    <>
                                        <svg
                                            className="animate-spin -ml-1 mr-2 h-4 w-4 text-white dark:text-[#18181b]"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            />
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                            />
                                        </svg>
                                        <span>Sending...</span>
                                    </>
                                ) : isAnonymous ? (
                                    <span>Send Secret Message 💌</span>
                                ) : (
                                    <span>Send Message</span>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};
