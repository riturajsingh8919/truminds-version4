import type { NextConfig } from "next";
import { validationCapabilities, validationCapabilityPath } from "./src/lib/validation-compliance";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 100],
  },
  async redirects() {
    return [
      { source: "/services/validation-compliance", destination: "/services#service-models", permanent: true },
      ...validationCapabilities.map((capability) => ({
        source: `/services/validation-compliance/${capability.slug}`,
        destination: validationCapabilityPath(capability),
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
