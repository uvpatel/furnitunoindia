import { FlatIcon, type IconProps } from "./types";

export function CloseIcon(props: IconProps) {
  return (
    <FlatIcon {...props}>
      <path d="M18.36 5.64a1.25 1.25 0 0 0-1.77 0L12 10.23 7.41 5.64a1.25 1.25 0 0 0-1.77 1.77L10.23 12l-4.59 4.59a1.25 1.25 0 1 0 1.77 1.77L12 13.77l4.59 4.59a1.25 1.25 0 0 0 1.77-1.77L13.77 12l4.59-4.59a1.25 1.25 0 0 0 0-1.77Z" />
    </FlatIcon>
  );
}
