export function Avatar({
  name,
  image,
  className = "size-9",
}: {
  name: string;
  image?: string | null;
  className?: string;
}) {
  if (image) {
    // eslint-disable-next-line @next/next/no-img-element -- avatars come from imgBB, so next/image would need extra host config
    return <img src={image} alt="" className={`${className} shrink-0 rounded-full object-cover`} />;
  }
  return (
    <span
      aria-hidden
      className={`${className} grid shrink-0 place-items-center rounded-full bg-secondary font-semibold text-secondary-foreground`}
    >
      {name.trim().charAt(0).toUpperCase() || "?"}
    </span>
  );
}
