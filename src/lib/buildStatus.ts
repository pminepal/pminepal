export const BUILD_IN_PROGRESS_PATHS = [
  "/mentor-directory",
  "/speaker-opportunities",
  "/news",
  "/sponsorship",
] as const;

export function isBuildInProgressPath(path: string) {
  const pathname = path.split(/[?#]/, 1)[0].replace(/\/$/, "") || "/";
  return BUILD_IN_PROGRESS_PATHS.some(
    (blockedPath) =>
      pathname === blockedPath || pathname.startsWith(`${blockedPath}/`),
  );
}
