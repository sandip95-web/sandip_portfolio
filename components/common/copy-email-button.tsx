"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";

interface CopyEmailButtonProps {
  email?: string;
  className?: string;
  showLabel?: boolean;
}

export function CopyEmailButton({
  email = "sandipmaharjan95@gmail.com",
  className,
  showLabel = true,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      toast({
        title: "Email copied",
        description: `${email} copied to your clipboard.`,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy email address ${email}`}
      className={cn(
        "inline-flex items-center gap-1.5 transition-colors hover:text-foreground",
        className
      )}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-500" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      {showLabel && <span>{copied ? "Copied!" : email}</span>}
    </button>
  );
}
