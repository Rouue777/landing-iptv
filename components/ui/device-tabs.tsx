
"use client";

import { motion } from "motion/react";
import { Monitor, Smartphone, Tv } from "lucide-react";

import type { DeviceType } from "@/data/product-experience";

interface DeviceTabsProps {
  activeDevice: DeviceType;
  onDeviceChange: (device: DeviceType) => void;
}

const devices = [
  {
    id: "tv",
    label: "TV",
    icon: Tv,
  },
  {
    id: "mobile",
    label: "Celular",
    icon: Smartphone,
  },
  {
    id: "desktop",
    label: "Desktop",
    icon: Monitor,
  },
] as const;

export function DeviceTabs({
  activeDevice,
  onDeviceChange,
}: DeviceTabsProps) {
  return (
    <div
      className="mx-auto flex w-fit max-w-full items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1 sm:gap-1.5 sm:p-1.5"
      role="tablist"
      aria-label="Escolha seu dispositivo"
    >
      {devices.map((device) => {
        const Icon = device.icon;
        const isActive = activeDevice === device.id;

        return (
          <button
            key={device.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onDeviceChange(device.id)}
            className={`relative flex min-w-0 items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-xs font-medium transition-colors duration-300 sm:gap-2 sm:px-5 sm:py-3 sm:text-sm ${
              isActive
                ? "text-white"
                : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="active-device-tab"
                className="absolute inset-0 rounded-full border border-sky-300/30 bg-gradient-to-r from-sky-500 to-blue-600 shadow-[0_0_25px_rgba(56,189,248,0.25)]"
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 30,
                }}
              />
            )}

            <Icon
              size={16}
              className="relative z-10 shrink-0 sm:h-[17px] sm:w-[17px]"
            />

            <span className="relative z-10 whitespace-nowrap">
              {device.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
