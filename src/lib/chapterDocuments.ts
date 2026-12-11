export function formatFileSize(bytes: number) {
  if (!bytes) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function isPdf(fileType: string, fileName: string) {
  return fileType === "application/pdf" || fileName.toLowerCase().endsWith(".pdf");
}

export function fileLabel(fileType: string, fileName: string) {
  return isPdf(fileType, fileName) ? "PDF" : "Word";
}

/** Link that opens the document in the browser. Word files use Office's online viewer. */
export function viewUrl(url: string, fileType: string, fileName: string) {
  if (isPdf(fileType, fileName) || !/^https?:\/\//.test(url)) return url;
  return `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(url)}`;
}

/** Link that downloads the document. Supabase public URLs honour ?download=<name>. */
export function downloadUrl(url: string, fileName: string) {
  if (url.includes("/storage/v1/object/public/")) {
    const sep = url.includes("?") ? "&" : "?";
    return `${url}${sep}download=${encodeURIComponent(fileName)}`;
  }
  return url;
}
