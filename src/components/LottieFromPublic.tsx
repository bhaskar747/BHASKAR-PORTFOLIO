"use client";

import { useEffect, useState } from "react";
import Lottie from "lottie-react";

type LottieJSON = Record<string, unknown>;

type Props = { src: string; className?: string; loop?: boolean };

export default function LottieFromPublic({ src, className, loop = true }: Props) {
  const [data, setData] = useState<LottieJSON | null>(null);

  useEffect(() => {
    let on = true;
    fetch(src)
      .then((r) => r.json() as Promise<LottieJSON>)
      .then((json) => {
        if (on) setData(json);
      })
      .catch(() => setData(null));
    return () => {
      on = false;
    };
  }, [src]);

  if (!data) return null;
  return <Lottie animationData={data} loop={loop} className={className} />;
}
