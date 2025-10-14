import type { SVGProps } from "react";
import { memo } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgVector = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={19}
    fill="none"
    viewBox="0 0 18 19"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <path
      stroke="#909090"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M1 9.399h8m0 0h8m-8 0v8m0-8v-8"
    />
  </svg>
);
const Memo = memo(SvgVector);
export default Memo;
