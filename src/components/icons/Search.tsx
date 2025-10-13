import type { SVGProps } from "react";
import { memo } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgSearch = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={17}
    fill="none"
    viewBox="0 0 16 17"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <path
      fill="#212025"
      fillRule="evenodd"
      d="M7.048.707a7.054 7.054 0 1 0 4.403 12.565l3.435 3.435 1.108-1.108-3.435-3.435A7.054 7.054 0 0 0 7.048.707M1.56 7.761a5.486 5.486 0 1 1 10.973 0 5.486 5.486 0 0 1-10.973 0"
      clipRule="evenodd"
    />
  </svg>
);
const Memo = memo(SvgSearch);
export default Memo;
