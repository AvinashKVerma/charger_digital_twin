"use client";

import { statusClasses } from "../../utils/utils";

export default function StatusBox({
  label,
  variant = "inactive",
  className = "",
}: {
  label: string;
  variant?: keyof typeof statusClasses;
  className?: string;
}) {
  return (
    <div
      className={`font-dm-sans font-medium text-xs rounded-[5.56px]
        flex items-center justify-center ${statusClasses[variant]} ${className}`}
    >
      {label}
    </div>
  );
}
