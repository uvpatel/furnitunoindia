import { FlatIcon, type IconProps } from "./types";

export function UserIcon(props: IconProps) {
  return (
    <FlatIcon {...props}>
      <circle cx="12" cy="7.5" r="4" />
      <path d="M4.5 19.75a7.5 7.5 0 0 1 15 0 1.25 1.25 0 0 1-1.25 1.25H5.75a1.25 1.25 0 0 1-1.25-1.25Z" />
    </FlatIcon>
  );
}
