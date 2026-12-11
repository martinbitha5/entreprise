import type { SocialNetwork } from "@/content/leadership";

export const NETWORKS: SocialNetwork[] = ["linkedin", "facebook", "threads", "instagram", "x", "tiktok"];

/** Une ligne par compte : « instagram https://www.instagram.com/… ». */
export function parseSocial(text: string): { links: { network: SocialNetwork; url: string }[] } | { error: string } {
  const links: { network: SocialNetwork; url: string }[] = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const [network, url] = line.split(/\s+/, 2);
    const n = network.toLowerCase() as SocialNetwork;
    if (!NETWORKS.includes(n)) return { error: `Réseau inconnu : « ${network} ». Réseaux possibles : ${NETWORKS.join(", ")}.` };
    if (!url || !/^https:\/\/\S+$/.test(url)) return { error: `Lien invalide pour ${network} : il doit commencer par https://.` };
    links.push({ network: n, url });
  }
  return { links };
}

export function formatSocial(links: { network: string; url: string }[] | null) {
  return (links ?? []).map((l) => `${l.network} ${l.url}`).join("\n");
}
