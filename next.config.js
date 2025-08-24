const nextConfig = {
	images: {
	  remotePatterns: [
		{ protocol: 'https', hostname: 'utfs.io', pathname: '**' },
		{ protocol: 'https', hostname: 'res.cloudinary.com', pathname: '**' },
		{ protocol: 'https', hostname: 'unsplash.com', pathname: '**' },
	  ],
	},
  };
  
  export default nextConfig;
  