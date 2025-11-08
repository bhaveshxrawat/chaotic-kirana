import { cn } from "@/utils/utils";

export default function Button({children, className, ...props}: React.ComponentProps<"button">) {
  return (
    <button className={cn("inline-flex justify-center items-center px-2 py-1.5", className)} {...props}>{children}</button>
  )
};
