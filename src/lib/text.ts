/** Troca marcadores como {start}; marcador sem valor fica visível no texto. */
export function fillTemplate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (marker, key: string) =>
    Object.hasOwn(values, key) ? String(values[key]) : marker,
  );
}
