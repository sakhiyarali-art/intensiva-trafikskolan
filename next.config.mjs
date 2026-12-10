/** @type {import('next').NextConfig} */
const nextConfig = {
  // Gör att sajten fungerar fullt ut (meny, animationer) när den öppnas
  // på mobilen via datorns IP-adress under utveckling (npm run dev).
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],
};
export default nextConfig;
