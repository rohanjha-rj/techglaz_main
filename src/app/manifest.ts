import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Techglaz Labs Private Limited",
    short_name: "Techglaz Labs",
    description: "High-End Engineering Professional Development & Training in CSE, IT, VLSI, IoT, Embedded Systems, and Mechanical Engineering.",
    start_url: "/",
    display: "standalone",
    background_color: "#030712",
    theme_color: "#030712",
    icons: [
      {
        src: "/logo.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
