import Image from "next/image";
import clsx from "clsx";
import { POSE_PHOTOS } from "@/data/posePhotos";

interface Props {
  poseId: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function PosePhoto({ poseId, className, priority, sizes = "(min-width: 1024px) 400px, 50vw" }: Props) {
  const photo = POSE_PHOTOS[poseId];
  if (!photo) return null;

  return (
    <div className={clsx("overflow-hidden", className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
