import type { SVGProps } from "react";

export function LineIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="currentColor"
      {...props}
    >
      <path d="M218.7,113.1a80.3,80.3,0,0,0-50-48.4,79.9,79.9,0,1,0-81.4,123.7,3.1,3.1,0,0,0,1.4,1.4l.1.1,19.3,13.2a3.2,3.2,0,0,0,4.2-.8,63.9,63.9,0,0,1,85.3-70.6,3.2,3.2,0,0,0,3.3-1.6l10-18.4A3.2,3.2,0,0,0,218.7,113.1ZM168,144a16,16,0,1,1,16-16A16,16,0,0,1,168,144Zm-56,0a16,16,0,1,1,16-16A16,16,0,0,1,112,144Z" />
    </svg>
  );
}
