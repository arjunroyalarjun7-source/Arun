export interface RequestOptions extends RequestInit {
  token?: string | null;
}

export async function apiRequest<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (options.token) {
    headers.set('Authorization', `Bearer ${options.token}`);
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const contentType = response.headers.get('content-type') || '';
  const text = await response.text();
  let data: unknown = {};
  if (text.length > 0) {
    try {
      data = JSON.parse(text);
    } catch {
      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }
      throw new Error(
        contentType.includes('text/html')
          ? 'API endpoint returned HTML instead of JSON. Please ensure the backend API is running.'
          : 'Invalid response received from server.',
      );
    }
  }

  if (!response.ok) {
    const errObj = data as { error?: unknown };
    const message =
      typeof errObj?.error === 'string' && errObj.error.length > 0
        ? errObj.error
        : `Request failed (${response.status})`;
    throw new Error(message);
  }
  return data as T;
}
