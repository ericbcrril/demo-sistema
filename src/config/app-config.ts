import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "Banco de pantallas BuboLabs",
  url: "https://bubolabs-demo.example",
  repository: "https://github.com/arhamkhnz/next-shadcn-admin-dashboard",
  version: packageJson.version,
  copyright: `© ${currentYear}, Studio Admin.`,
  meta: {
    title: "Banco de pantallas BuboLabs",
    description: "Demos ficticias de CRM, punto de venta, facturas, productos y usuarios.",
  },
};
