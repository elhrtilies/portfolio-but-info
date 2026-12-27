import Image from "next/image";
import Todo from "./Todo";
import { core, shell } from "./ui";

type Props = { image?: { src: string; alt: string; w?: number; h?: number }; priority?: boolean; crop?: boolean; className?: string };

export default function Shot({ image, priority, crop, className = "" }: Props) {
  return (
    <div className={`${shell} ${className}`}>
      <div className={`overflow-hidden ${core}`}>
        {image ? (
          <Image src={image.src} alt={image.alt} width={image.w ?? 1920} height={image.h ?? 1080} priority={priority} className={crop ? "aspect-video w-full object-cover object-top" : "h-auto w-full"} sizes="(min-width: 1024px) 60vw, 100vw" />
        ) : (
          <div className="grid aspect-video place-items-center p-6"><Todo>capture d&apos;écran à ajouter</Todo></div>
        )}
      </div>
    </div>
  );
}
