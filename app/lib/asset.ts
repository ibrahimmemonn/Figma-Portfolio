// next/image does not add basePath to string srcs, so public files need it.
export const asset = (path: string): string =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
