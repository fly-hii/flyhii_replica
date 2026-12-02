export interface TrustEntry {
  id: string;
  name: string;
  logoSrc: string | null;
  kind: "client" | "product";
  statusNote?: string;
}

export interface TrustBarContent {
  sectionAriaLabel: string;
  claimText: string;
  clientsHeading: string;
  clients: TrustEntry[];
  productsHeading: string;
  products: TrustEntry[];
}

export const trustBarContent: TrustBarContent = {
  sectionAriaLabel: "Clients and Flyhii Products",
  claimText: "[CONFIRM: real verified trust statement]",
  clientsHeading: "Our Clients",
  clients: [
    {
      id: "client-1",
      name: "[CONFIRM: verified client 1 with permission]",
      logoSrc: null,
      kind: "client",
    },
    {
      id: "client-2",
      name: "[CONFIRM: verified client 2 with permission]",
      logoSrc: null,
      kind: "client",
    },
    {
      id: "client-3",
      name: "[CONFIRM: verified client 3 with permission]",
      logoSrc: null,
      kind: "client",
    },
    {
      id: "client-4",
      name: "[CONFIRM: verified client 4 with permission]",
      logoSrc: null,
      kind: "client",
    },
  ],
  productsHeading: "Our Products",
  products: [
    {
      id: "product-yhii",
      name: "Yhii",
      logoSrc: null,
      kind: "product",
      statusNote: "Flyhii Product",
    },
    {
      id: "product-agentai",
      name: "AgentAI",
      logoSrc: null,
      kind: "product",
      statusNote: "Flyhii Product",
    },
    {
      id: "product-confirm-1",
      name: "[CONFIRM: additional Flyhii product 1]",
      logoSrc: null,
      kind: "product",
      statusNote: "Flyhii Product",
    },
    {
      id: "product-confirm-2",
      name: "[CONFIRM: additional Flyhii product 2]",
      logoSrc: null,
      kind: "product",
      statusNote: "Flyhii Product",
    },
  ],
};
