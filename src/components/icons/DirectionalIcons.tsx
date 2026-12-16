import { FlatIcon, type IconProps } from "./types";

export function ArrowRightIcon(props: IconProps) {
  return (
    <FlatIcon {...props}>
      <path d="M13.59 5.34a1.15 1.15 0 0 0 0 1.62L17.48 10.85H4.15a1.15 1.15 0 1 0 0 2.3h13.33l-3.89 3.89a1.15 1.15 0 1 0 1.62 1.62l5.85-5.85a1.15 1.15 0 0 0 0-1.62l-5.85-5.85a1.15 1.15 0 0 0-1.62 0Z" />
    </FlatIcon>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <FlatIcon {...props}>
      <path d="M10.41 5.34a1.15 1.15 0 0 1 0 1.62L6.52 10.85h13.33a1.15 1.15 0 1 1 0 2.3H6.52l3.89 3.89a1.15 1.15 0 1 1-1.62 1.62l-5.85-5.85a1.15 1.15 0 0 1 0-1.62l5.85-5.85a1.15 1.15 0 0 1 1.62 0Z" />
    </FlatIcon>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <FlatIcon {...props}>
      <path d="M8.5 5.75a1.15 1.15 0 0 0 0 2.3h5.82l-8.46 8.46a1.15 1.15 0 1 0 1.63 1.63l8.46-8.46V15.5a1.15 1.15 0 1 0 2.3 0V6.9A1.15 1.15 0 0 0 17.1 5.75H8.5Z" />
    </FlatIcon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <FlatIcon {...props}>
      <path d="M6.2 8.7a1.15 1.15 0 0 0 0 1.62l5 5a1.15 1.15 0 0 0 1.6 0l5-5a1.15 1.15 0 1 0-1.62-1.62L12 12.88 7.82 8.7a1.15 1.15 0 0 0-1.62 0Z" />
    </FlatIcon>
  );
}
