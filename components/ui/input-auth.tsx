"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface InputAuthProps extends React.InputHTMLAttributes<HTMLInputElement> {
  isPassword?: boolean;
}

const InputAuth = React.forwardRef<HTMLInputElement, InputAuthProps>(
  ({ className, type, isPassword, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false);

    return (
      <div className="relative group">
        <Input
          type={isPassword ? (showPassword ? "text" : "password") : type}
          className={cn(
            "h-12 bg-slate-50/50 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200 rounded-xl pr-12",
            className
          )}
          ref={ref}
          {...props}
        />
        {isPassword && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 text-slate-400 hover:text-indigo-600 transition-colors"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </Button>
        )}
      </div>
    );
  }
);
InputAuth.displayName = "InputAuth";

export { InputAuth };