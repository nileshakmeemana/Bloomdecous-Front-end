import { LucideProps } from "lucide-react";
import { forwardRef } from "react";

const TiktokIcon = forwardRef<SVGSVGElement, LucideProps>(
  ({ size = 24, strokeWidth = 1.5, color = "currentColor", className, ...props }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M16 3h-2.5v11.5a3.5 3.5 0 1 1-3.5-3.5c.32 0 .63.04.93.12V8.56A7 7 0 1 0 18 15.5V8a7.5 7.5 0 0 0 4.5 1.5V7a5 5 0 0 1-4.5-4 H16z" />
    </svg>
  )
);

TiktokIcon.displayName = "TiktokIcon";
export default TiktokIcon;