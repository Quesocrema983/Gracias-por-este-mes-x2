"use client";

import React from "react";
import { useSounds } from "@/hooks/useSounds";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "active" | "danger" | "green";
  size?: "md" | "sm";
  sound?: boolean;
};

export function McButton({
  variant = "default",
  size = "md",
  sound = true,
  className = "",
  children,
  onClick,
  onMouseEnter,
  ...rest
}: Props) {
  const { play } = useSounds();
  const variantClass =
    variant === "active" ? "active" :
    variant === "danger" ? "mc-btn-danger" :
    variant === "green" ? "mc-btn-green" : "";
  const sizeClass = size === "sm" ? "mc-btn-sm" : "";

  return (
    <button
      className={`mc-btn ${variantClass} ${sizeClass} ${className}`}
      onClick={(e) => {
        if (sound) play("click");
        onClick?.(e);
      }}
      onMouseEnter={(e) => {
        if (sound) play("hover");
        onMouseEnter?.(e);
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
