import type { SVGProps } from "react";
import { memo } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgGrayMarker = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={48}
    height={60}
    fill="none"
    viewBox="0 0 48 60"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <path
      fill="#F2F2F2"
      d="M48 24c0 13.255-24 36-24 36S0 37.255 0 24 10.745 0 24 0s24 10.745 24 24"
    />
    <path fill="#212025" d="M24 31a7 7 0 1 0 0-14 7 7 0 0 0 0 14" />
  </svg>
);
const Memo = memo(SvgGrayMarker);
export default Memo;
