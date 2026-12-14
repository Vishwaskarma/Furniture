/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },

  // Next.js only supports a dynamic segment when it is the WHOLE folder name, so the old
  // folder "carpenter-in-[location]" never matched real URLs like /carpenter-in-andheri (404s).
  // The page now lives in app/locations/[location] and these rules keep the public URLs as
  // /carpenter-in-<area> (what the sitemap and Google already use).
  async rewrites() {
    return [{ source: '/carpenter-in-:location', destination: '/locations/:location' }];
  },
  async redirects() {
    // Stop the internal path from being indexed as a duplicate.
    return [{ source: '/locations/:location', destination: '/carpenter-in-:location', permanent: true }];
  },
};

export default nextConfig;
