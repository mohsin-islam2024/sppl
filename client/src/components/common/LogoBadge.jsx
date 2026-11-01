/**
 * The SPPL crest in a round badge with a gold rim.
 *
 * The crest file has a lot of empty margin around the artwork, so at navbar size the
 * artwork alone came out about half the size of the box. The image is scaled up inside
 * a clipped disc so the crest fills the badge, and nudged down because the artwork
 * sits slightly above the centre of its canvas.
 */
export default function LogoBadge({ src, size = 44, className = '' }) {
  return (
    <span
      className={`inline-flex shrink-0 rounded-full bg-gold-sheen p-[2px] shadow-gold ${className}`}
      style={{ width: size, height: size }}
    >
      <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-navy-900">
        <img
          src={src}
          alt=""
          width={size}
          height={size}
          className="h-full w-full translate-y-[5%] scale-[1.55] object-contain"
        />
      </span>
    </span>
  );
}
