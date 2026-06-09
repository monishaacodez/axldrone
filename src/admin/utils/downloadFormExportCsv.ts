function getAdminToken(): string | null {
  const fromLocalStorage = localStorage.getItem('jwtToken');
  if (fromLocalStorage) {
    return JSON.parse(fromLocalStorage) as string;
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

export async function downloadFormExportCsv(
  path: string,
  filename: string,
): Promise<void> {
  const backendURL = window.strapi.backendURL;
  const url = `${backendURL}${path.startsWith('/') ? path : `/${path}`}`;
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
