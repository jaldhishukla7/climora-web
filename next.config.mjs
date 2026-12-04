/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Fallback for old pre-split URLs (local dev / non-Netlify hosting).
  // On Netlify, netlify.toml handles these first with country detection.
  async redirects() {
    return [
      { source: "/contact", destination: "/us/contact", permanent: false },
      { source: "/products/:slug", destination: "/us/products/:slug", permanent: false },
    ]
  },
}

export default nextConfig
