"use client";

import dynamic from "next/dynamic";
import { useThemeStore } from "web/store/useThemeStore";

const AuthSystem = dynamic(() => import("web/components/AuthSystem"), {
  loading: () => (
    <div className="w-full max-w-sm mx-auto p-8 bg-surface/30 border border-border/40 rounded-2xl animate-pulse">
      <div className="h-8 w-32 bg-border/40 rounded mb-4" />
      <div className="h-4 w-48 bg-border/30 rounded mb-8" />
      <div className="space-y-3">
        <div className="h-10 bg-border/30 rounded" />
        <div className="h-10 bg-border/30 rounded" />
        <div className="h-10 bg-primary/20 rounded" />
      </div>
    </div>
  ),
  ssr: false,
});

export default function LoginPage() {
  const { customImage } = useThemeStore();
  return (
    <div
      className="min-h-screen bg-background [background-image:linear-gradient(90deg,var(--surface-elevated)_1px,transparent_1px)] [background-size:96px_100%] text-text flex items-center justify-center p-4 relative overflow-hidden"
      style={
        customImage
          ? { backgroundImage: `url(${customImage})`, backgroundSize: "cover", backgroundPosition: "center" }
          : {}
      }
    >
      {customImage && <div className="absolute inset-0 bg-background/80 backdrop-blur-xl z-0" />}

      {/* Auth Form Container */}
      <div className="relative z-10 w-full flex justify-center py-8">
        <AuthSystem />
      </div>
    </div>
  );
}
