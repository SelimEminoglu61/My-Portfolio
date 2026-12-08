export function getDriveTrailer(shareUrl) {
  if (!shareUrl) return null;

  try {
    const sharedFile = new URL(shareUrl);
    if (sharedFile.origin !== "https://drive.google.com") return null;

    const filePath = sharedFile.pathname.match(/^\/file\/d\/([\w-]+)(?:\/|$)/);
    const fileId = filePath?.[1]
      ?? (sharedFile.pathname === "/open" ? sharedFile.searchParams.get("id") : null);
    if (!fileId || !/^[\w-]+$/.test(fileId)) return null;

    const view = new URL(`/file/d/${fileId}/view`, sharedFile.origin);
    const resourceKey = sharedFile.searchParams.get("resourcekey");
    if (resourceKey) view.searchParams.set("resourcekey", resourceKey);
    const preview = new URL(view);
    preview.pathname = `/file/d/${fileId}/preview`;

    return { view: view.href, preview: preview.href };
  } catch {
    return null;
  }
}
