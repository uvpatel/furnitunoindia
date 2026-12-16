import { FlatIcon, type IconProps } from "./types";

export function YouTubeIcon(props: IconProps) {
  return (
    <FlatIcon {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21.56 7.18a2.76 2.76 0 0 0-1.94-1.95C17.9 4.75 12 4.75 12 4.75s-5.9 0-7.62.48a2.76 2.76 0 0 0-1.94 1.95C2 8.92 2 12 2 12s0 3.08.44 4.82a2.76 2.76 0 0 0 1.94 1.95c1.72.48 7.62.48 7.62.48s5.9 0 7.62-.48a2.76 2.76 0 0 0 1.94-1.95C22 15.08 22 12 22 12s0-3.08-.44-4.82ZM10 15.1V8.9L15.4 12 10 15.1Z"
      />
    </FlatIcon>
  );
}
