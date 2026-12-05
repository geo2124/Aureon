export function pageMeta(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — AUREON VOS` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — AUREON VOS` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
