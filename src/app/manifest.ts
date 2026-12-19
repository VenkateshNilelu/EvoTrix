import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'EVOTRIX',
    short_name: 'EVOTRIX',
    description: "EVOTRIX — Building What's Next. Digital solutions, design, and software agency.",
    start_url: '/',
    display: 'standalone',
    background_color: '#101426',
    theme_color: '#101426',
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
