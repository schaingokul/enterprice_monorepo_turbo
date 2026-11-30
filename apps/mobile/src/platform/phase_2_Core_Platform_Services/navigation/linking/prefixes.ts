export interface NavigationPrefixesConfig {
  prefixes?: readonly string[];
}

export function buildPrefixes(
  config?: NavigationPrefixesConfig,
): string[] {
  if (!config?.prefixes) {
    return [];
  }

  return config.prefixes.filter(
    prefix =>
      typeof prefix === 'string' &&
      prefix.trim().length > 0,
  );
}
