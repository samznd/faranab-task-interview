import type { NextConfig } from 'next';
// import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_API_URL: '',
    NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN:
      'pk.eyJ1IjoiaGVzYW16biIsImEiOiJjbDNtc2F6YnMwN3ZkM2psZXk0bWs2OWZyIn0.MGXzh6e2ZjR8q440a2sBLg',
  },
  // async redirects() {
  //   return [
  //     {
  //       source: '/',
  //       destination: '/en',
  //       permanent: true,
  //     },
  //   ];
  // },
};
// const withNextIntl = createNextIntlPlugin();

// export default withNextIntl(nextConfig);
export default nextConfig;
