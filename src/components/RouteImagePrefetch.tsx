"use client";

import { useEffect } from "react";
import { getImageProps, type StaticImageData } from "next/image";
import kickoffWs from "../../public/assets/images/kickoff-ws2627.jpg";
import kickoffSs from "../../public/assets/images/kickoff-ss26.jpg";
import warsaw from "../../public/assets/images/warsaw-night.jpg";
import { WIDE_IMAGE_SIZES } from "@/components/ui/PageHero";

// The first photo of each main page. Keep `sizes` identical to the page's <Image> so the
// browser picks the same candidate and the warmed cache entry is reused on navigation.
const HERO_IMAGES: { src: StaticImageData; sizes: string }[] = [
  { src: kickoffWs, sizes: "100vw" }, // home, apply
  { src: kickoffWs, sizes: WIDE_IMAGE_SIZES }, // about us
  { src: kickoffSs, sizes: WIDE_IMAGE_SIZES }, // people
  { src: warsaw, sizes: WIDE_IMAGE_SIZES }, // partners
];

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/** Once the current page is idle, quietly fetch the other pages' hero photos so they are
 *  already cached when the visitor clicks through. Skipped on data saver and slow networks. */
export default function RouteImagePrefetch() {
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    if (connection?.saveData || /2g/.test(connection?.effectiveType ?? "")) return;

    const warm = () => {
      for (const { src, sizes } of HERO_IMAGES) {
        const { props } = getImageProps({ src, sizes, alt: "", fill: true });
        const img = new window.Image();
        img.fetchPriority = "low";
        img.sizes = props.sizes ?? sizes;
        if (props.srcSet) img.srcset = props.srcSet;
        img.src = props.src;
      }
    };

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(warm, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(warm, 2500);
    return () => clearTimeout(id);
  }, []);

  return null;
}
