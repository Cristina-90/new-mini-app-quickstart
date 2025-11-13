const ROOT_URL =
  process.env.NEXT_PUBLIC_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

/**
 * MiniApp configuration object. Must follow the Farcaster MiniApp specification.
 *
 * @see {@link https://miniapps.farcaster.xyz/docs/guides/publishing}
 */
export const minikitConfig = {
  accountAssociation: {
    "header": "eyJmaWQiOjEzMDgwMjEsInR5cGUiOiJjdXN0b2R5Iiwia2V5IjoiMHhGMzAyQzY4Y2FCRjViMGFkMDg2YjE1QjlCMDE0M0UxODQ3QTA4ZmRmIn0",
    "payload": "eyJkb21haW4iOiJuZXctbWluaS1hcHAtcXVpY2tzdGFydC1sYWMtZ2FtbWEudmVyY2VsLmFwcCJ9",
    "signature": "ZHOxr810bA9Ry5xgtnMgYlqlmuio2JUqblWLYZ1/G20HYkQYJImfOQPew2aNYBaTMdjdY5No/3qaWHtvCm/s0xw="
  },
  miniapp: {
    version: "1",
    name: "Cubey", 
    subtitle: "Your AI Ad Companion", 
    description: "Mint and manage your URBE NFT collection on Base. Create unique NFTs, track your collection, and experience the future of onchain marketing. Built for the URBE camp community with seamless wallet integration for Farcaster and traditional wallets.",
    screenshotUrls: [`${ROOT_URL}/screenshot-portrait.png`],
    iconUrl: `${ROOT_URL}/blue-icon.png`,
    splashImageUrl: `${ROOT_URL}/blue-hero.png`,
    splashBackgroundColor: "#000000",
    homeUrl: ROOT_URL,
    webhookUrl: `${ROOT_URL}/api/webhook`,
    primaryCategory: "social",
    tags: ["nft", "minting", "base", "urbe", "collection", "onchain", "web3"],
    heroImageUrl: `${ROOT_URL}/blue-hero.png`, 
    tagline: "Mint, collect, and manage your URBE NFTs on Base. Experience seamless NFT creation with AI-powered marketing tools.",
    ogTitle: "Cubey - Mint & Manage URBE NFTs on Base",
    ogDescription: "Create unique NFTs, track your collection, and experience the future of onchain marketing. Built for the URBE camp community with seamless wallet integration.",
    ogImageUrl: `${ROOT_URL}/blue-hero.png`,
  },
} as const;

