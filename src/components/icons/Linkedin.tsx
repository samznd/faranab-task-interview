import type { SVGProps } from "react";
import { memo } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgLinkedin = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={15}
    height={14}
    fill="none"
    viewBox="0 0 15 14"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <path
      fill="#fff"
      d="M3.865 13.929H1.14v-8.76h2.725zM2.488 3.997c-.85 0-1.553-.732-1.553-1.611 0-.85.703-1.553 1.553-1.553.879 0 1.582.703 1.582 1.553 0 .879-.703 1.611-1.582 1.611m11.543 9.932h-2.695V9.68c0-1.026-.03-2.315-1.436-2.315S8.29 8.45 8.29 9.593v4.336H5.564v-8.76h2.608V6.37H8.2c.38-.674 1.26-1.406 2.578-1.406 2.754 0 3.281 1.816 3.281 4.16v4.805z"
    />
  </svg>
);
const Memo = memo(SvgLinkedin);
export default Memo;
