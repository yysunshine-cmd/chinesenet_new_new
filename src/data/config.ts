export const OBJECT_STORAGE_BASE_PATH = 'https://images.unsplash.com';

/**
 * Resolves a relative asset path with the global object storage base path.
 * If the path is already a fully qualified URL, it is returned untouched.
 */
export function resolveAssetUrl(relativePath: string): string {
  if (!relativePath) return '';
  if (
    relativePath.startsWith('http://') ||
    relativePath.startsWith('https://') ||
    relativePath.startsWith('data:')
  ) {
    return relativePath;
  }
  const base = OBJECT_STORAGE_BASE_PATH.endsWith('/')
    ? OBJECT_STORAGE_BASE_PATH.slice(0, -1)
    : OBJECT_STORAGE_BASE_PATH;
  const relative = relativePath.startsWith('/') ? relativePath : '/' + relativePath;
  return `${base}${relative}`;
}
