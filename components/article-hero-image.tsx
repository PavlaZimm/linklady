import Image from "next/image";

export default function ArticleHeroImage({
  src,
  alt,
  className = "mb-12",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={630}
        sizes="(max-width: 860px) 90vw, 780px"
        className="w-full h-auto"
      />
    </figure>
  );
}
