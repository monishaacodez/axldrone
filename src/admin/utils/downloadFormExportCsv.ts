function getAdminToken(): string | null {
  const fromLocalStorage = localStorage.getItem('jwtToken');
  if (fromLocalStorage) {
    try {
      return JSON.parse(fromLocalStorage) as string;
    } catch {
      return fromLocalStorage;
    }
  }

  const match = document.cookie.match(/(?:^|;\s*)jwtToken=([^;]*)/);
  if (!match?.[1]) {
    return null;
  }

  try {
    return JSON.parse(decodeURIComponent(match[1])) as string;
  } catch {
    return decodeURIComponent(match[1]);
  }
}

function resolveExportUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const backendURL = window.strapi?.backendURL || window.location.origin;
  const base = backendURL.replace(/\/$/, '');
  return `${base}${normalizedPath}`;
}

export async function downloadFormExportCsv(
  path: string,
  filename: string,
): Promise<void> {
  const url = resolveExportUrl(path);
  const token = getAdminToken();

  const response = await fetch(url, {
    method: 'GET',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (!response.ok) {
    let message = 'Download failed';
    try {
      const body = (await response.json()) as {
        error?: { message?: string };
      };
      message = body.error?.message ?? message;
    } catch {
      // CSV or empty body — keep default message
    }
    throw new Error(message);
  }

  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(objectUrl);
}
