import data from "@/lib/data/bd-locations.json";

// Source: github.com/nuhil/bangladesh-geocode
const locations: { name: string; upazilas: string[] }[] = data;

export const DISTRICTS = locations.map((d) => d.name);

export function getUpazilas(district: string): string[] {
  return locations.find((d) => d.name === district)?.upazilas ?? [];
}
