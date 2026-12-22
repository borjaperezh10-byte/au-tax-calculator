import Image from 'next/image';

/* Vertical 1000 × 1500 infographic from /public/infographics. `unoptimized` keeps the plain
 * .webp URL in the HTML, the same one used for Pinterest pins and Google Images. */
export default function Infographic({ file, alt, caption }: { file: string; alt: string; caption: string }) {
  const src = `/infographics/${file}.webp`;
  return (
    <figure className="max-w-md mx-auto">
      <a href={src} target="_blank" rel="noopener" aria-label={`Open full size: ${caption}`}>
        <Image
          src={src}
          alt={alt}
          width={1000}
          height={1500}
          unoptimized
          className="w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700"
        />
      </a>
      <figcaption className="text-xs text-slate-500 dark:text-slate-400 mt-2 text-center">{caption}</figcaption>
    </figure>
  );
}
