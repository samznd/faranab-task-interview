import type { SVGProps } from "react";
import { memo } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgMessages = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={35}
    height={34}
    fill="none"
    viewBox="0 0 35 34"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2.077}
      d="M24.423 12.937c0 5.359-4.652 9.693-10.384 9.693l-1.288 1.55-.762.914c-.65.776-1.897.61-2.326-.318L7.808 20.69c-2.52-1.772-4.154-4.583-4.154-7.754 0-5.358 4.652-9.692 10.385-9.692 4.181 0 7.795 2.312 9.415 5.636a8.94 8.94 0 0 1 .97 4.056"
    />
    <path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2.077}
      d="M31.346 18.282c0 3.171-1.634 5.982-4.154 7.754l-1.855 4.085c-.43.928-1.675 1.108-2.326.318l-2.05-2.464c-3.35 0-6.341-1.482-8.21-3.794l1.287-1.55c5.733 0 10.385-4.335 10.385-9.693a8.94 8.94 0 0 0-.97-4.057c4.529 1.038 7.893 4.86 7.893 9.401M10.577 12.938H17.5"
    />
  </svg>
);
const Memo = memo(SvgMessages);
export default Memo;
