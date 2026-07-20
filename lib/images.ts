/**
 * Verified free-to-use Unsplash photo IDs (rice fields, grains, bowls, sacks).
 * Build a sized, auto-formatted URL for use with next/image.
 */
export function unsplash(id: string, w = 1400, q = 80): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

export const PHOTOS = {
  heroField: "1621394988863-117a9fc6e77f",
  fieldTerrace: "1520052203542-d3095f1b6cf0",
  fieldGreen: "1602989106211-81de671c23a9",
  fieldWide: "1609412058473-c199497c3c5d",
  fieldMist: "1505471768190-275e2ad7b3f9",
  grainsMacro: "1586201375761-83865001e31c",
  grainsScoop: "1592997572594-34be01bc36c7",
  grainsBowl: "1643622357625-c013987d90e7",
  grainsPile: "1686820740687-426a7b9b2043",
  bowlSteam: "1536304993881-ff6e9eefa2a6",
  bowlWhite: "1516684732162-798a0062be99",
  bowlHerb: "1602881916963-5daf2d97c06e",
  bowlDark: "1602881917445-0b1ba001addf",
  bowlGold: "1628521061262-19b5cdb7eee5",
  bowlServe: "1606756790138-261d2b21cd75",
  sack: "1645331465778-eb409d112198",
} as const;
