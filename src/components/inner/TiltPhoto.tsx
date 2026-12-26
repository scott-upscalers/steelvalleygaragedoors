"use client";

import Image from "next/image";
import type { PointerEvent } from "react";
import type { Photo } from "@/content/photos";

/** How many pixels of pointer travel make one pixel of drift. */
const DAMPING = 15;
const DEGREES_PER_PX = 0.4;

/** Photo tile that leans toward the pointer and settles back when it leaves. */
export default function TiltPhoto({ photo }: { photo: Photo }) {
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const tile = event.currentTarget;
    const box = tile.getBoundingClientRect();
    const x = (event.clientX - (box.left + box.width / 2)) / DAMPING;
    const y = (event.clientY - (box.top + box.height / 2)) / DAMPING;
    tile.dataset.tilting = "";
    tile.style.setProperty("--tilt", `translate3d(${x}px, ${y}px, 0) rotateY(${x * DEGREES_PER_PX}deg) rotateX(${-y * DEGREES_PER_PX}deg) scale(1.12)`);
  };
  const onPointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    delete event.currentTarget.dataset.tilting;
    event.currentTarget.style.removeProperty("--tilt");
  };

  return (
    <div className="service-detail__visual" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <Image className="service-detail__photo" src={photo.image} alt={photo.alt} fill sizes="(max-width: 768px) 92vw, 480px" placeholder="blur" />
    </div>
  );
}
