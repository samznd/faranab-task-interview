import type { SVGProps } from "react";
import { memo } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgHamburger = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={33}
    height={9}
    fill="none"
    viewBox="0 0 33 9"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <path stroke="#212025" strokeWidth={2} d="M1 1.5h32M.787 7.5h32" />
  </svg>
);
const Memo = memo(SvgHamburger);
export default Memo;
