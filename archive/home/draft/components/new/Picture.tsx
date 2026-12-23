import Image from "next/image";

type Props = { label: string; image: string; sizes: string };

/** Fills its (relative or absolute) parent with a photo, or shows the placeholder label. */
export function Picture({ label, image, sizes }: Props) {
  if (!image) return <>{label}</>;
  return <Image src={image} alt={label} fill sizes={sizes} className="object-cover" />;
}
