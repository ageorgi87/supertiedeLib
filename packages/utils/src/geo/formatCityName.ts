export function formatCityName(city: string): string {
  return city
    .toLowerCase()
    .replace(/(^|[\s-])(\S)/g, (_, sep, char) => sep + char.toUpperCase())
}
