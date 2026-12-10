/** @type {import('next').NextConfig} */

// Sätts av GitHub Actions när sajten byggs för GitHub Pages
// (sajten ligger då under /intensiva-trafikskolan).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  // Gör att sajten fungerar fullt ut (meny, animationer) när den öppnas
  // på mobilen via datorns IP-adress under utveckling (npm run dev).
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],
  ...(basePath && {
    output: "export",
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};
export default nextConfig;
