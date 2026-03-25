import { MetadataRoute } from 'next'

const Manifest = (): MetadataRoute.Manifest => ({
  name: 'Radar da Gestão',
  short_name: 'Radar da Gestão',
  description: `Radar da Gestão`,
  start_url: '/',
  display: 'standalone',
  background_color: '#fff',
  theme_color: '#756692',
  icons: [
    {
      src: '/metadata/og-512x512.png',
      sizes: '512x512',
      type: 'image/png',
      purpose: 'maskable',
    },
    {
      src: '/metadata/og-512x512.png',
      sizes: '512x512',
      type: 'image/png',
      purpose: 'any',
    },
  ],
})

export default Manifest
