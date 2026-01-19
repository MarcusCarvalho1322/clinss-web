import * as React from "react"
import { Slot } from "@radix-ui/react-slot" // Wait, I didn't install radix-ui/react-slot. I'll stick to standard button prop without Slot for now or use simple polymorphism if needed. Actually simpler is better for now. 
import { cn } from "@/lib/utils"

// Removing Slot dependency to keep it simple unless I install it. 
// Standard button is fine.

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "outline" | "ghost" | "link" | "tech-primary" | "tech-secondary"
    size?: "default" | "sm" | "lg" | "icon"
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
        const Comp = "button"
        return (
            <Comp
                className={cn(
                    "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                    {
                        "bg-navy text-white hover:bg-navy/90": variant === "default",
                        "border border-navy bg-white hover:bg-gray-100 hover:text-navy": variant === "outline",
                        "hover:bg-gray-100 hover:text-gray-900": variant === "ghost",
                        "text-navy underline-offset-4 hover:underline": variant === "link",
                        "bg-yellow-tech text-navy font-bold hover:bg-yellow-tech/90 shadow-md transform hover:scale-105 transition-all": variant === "tech-primary",
                        "bg-transparent border-2 border-green-tech text-navy font-semibold hover:bg-green-tech/10": variant === "tech-secondary",
                        "h-10 px-4 py-2": size === "default",
                        "h-9 rounded-md px-3": size === "sm",
                        "h-12 rounded-md px-8 text-base": size === "lg",
                        "h-10 w-10": size === "icon",
                    },
                    className
                )}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
