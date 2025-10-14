import type { SVGProps } from "react";
import { memo } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgTwitter = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={13}
    fill="none"
    viewBox="0 0 16 13"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <path
      fill="#fff"
      d="M14.388 3.257v.41c0 4.072-3.076 8.73-8.73 8.73-1.758 0-3.37-.498-4.717-1.376.234.029.468.058.732.058a6.2 6.2 0 0 0 3.809-1.318A3.06 3.06 0 0 1 2.61 7.622c.205.03.38.059.586.059.263 0 .556-.059.79-.118a3.08 3.08 0 0 1-2.46-3.017v-.03c.41.235.908.352 1.406.381A3.03 3.03 0 0 1 1.556 2.35c0-.586.146-1.114.41-1.553a8.93 8.93 0 0 0 6.358 3.223 3 3 0 0 1-.088-.704C8.236 1.616 9.613.24 11.312.24c.879 0 1.67.352 2.256.967A6.5 6.5 0 0 0 15.5.444a3 3 0 0 1-1.347 1.7 5.8 5.8 0 0 0 1.757-.47 6.5 6.5 0 0 1-1.523 1.583"
    />
  </svg>
);
const Memo = memo(SvgTwitter);
export default Memo;
