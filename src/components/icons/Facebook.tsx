import type { SVGProps } from "react";
import { memo } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgFacebook = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={9}
    height={16}
    fill="none"
    viewBox="0 0 9 16"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <path
      fill="#fff"
      d="M8.329 9.241H6.13v6.563h-2.93V9.24H.8V6.546h2.403v-2.08c0-2.344 1.406-3.662 3.545-3.662 1.025 0 2.109.205 2.109.205v2.314H7.655c-1.172 0-1.524.703-1.524 1.465v1.758H8.74z"
    />
  </svg>
);
const Memo = memo(SvgFacebook);
export default Memo;
