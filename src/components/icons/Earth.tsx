import type { SVGProps } from "react";
import { memo } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgEarth = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={21}
    height={21}
    fill="none"
    viewBox="0 0 21 21"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <path
      stroke="#212025"
      strokeLinecap="square"
      strokeWidth={1.5}
      d="M10.787 18.208a7.708 7.708 0 1 0 0-15.416m0 15.416a7.708 7.708 0 0 1 0-15.416m0 15.416c-1.956 0-3.542-3.45-3.542-7.708 0-4.257 1.586-7.708 3.542-7.708m0 15.416c1.956 0 3.542-3.45 3.542-7.708 0-4.257-1.586-7.708-3.542-7.708m7.5 7.708h-15"
    />
  </svg>
);
const Memo = memo(SvgEarth);
export default Memo;
