"use client";

import type { ComponentProps } from "react";
import { Download, Globe, Mail } from "kubai-icons-react/line";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const ICONS = {
  download: <Download size={20} trigger="parent" />,
  globe: <Globe size={20} trigger="parent" />,
  mail: <Mail size={20} trigger="parent" />,
  github: <GithubIcon />,
  linkedin: <LinkedinIcon />,
};

type LinkButtonProps = ComponentProps<"a"> & {
  icon: keyof typeof ICONS;
  primary?: boolean;
};

export function LinkButton({ icon, primary, className, children, ...props }: LinkButtonProps) {
  const external = props.href?.startsWith("http");
  return (
    <a
      data-kubai-trigger
      className={cn("link-button", primary && "link-button-primary", className)}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    >
      {ICONS[icon]}
      {children}
    </a>
  );
}
