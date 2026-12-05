"use client";

import React from "react";
import { trackWhatsAppClick } from "@/lib/gtm";

interface TrackedWhatsAppLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  location: string;
}

export function TrackedWhatsAppLink({
  location,
  onClick,
  href,
  children,
  ...props
}: TrackedWhatsAppLinkProps) {
  return (
    <a
      href={href}
      onClick={(e) => {
        trackWhatsAppClick({ location, destination_url: href });
        onClick?.(e);
      }}
      {...props}
    >
      {children}
    </a>
  );
}
