const assets = import.meta.glob<string>("../assets/{icons,images}/figma-*", {
  eager: true,
  import: "default",
  query: "?url",
});

export function assetUrl(filename: string) {
  const folder = filename.endsWith(".svg") ? "icons" : "images";
  const url = assets[`../assets/${folder}/figma-${filename}`];
  if (!url) throw new Error(`Missing Figma asset: ${filename}`);
  return url;
}
