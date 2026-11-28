const nextConfig = {
  async rewrites() {
    return [
      { source: '/', destination: '/index.html' },
      { source: '/api/:path*', destination: 'http://127.0.0.1:8000/api/:path*' },
    ]
  },
}

export default nextConfig
