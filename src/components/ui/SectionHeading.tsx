export function SectionHeading({
  eyebrow,
  title,
  primary,
}: {
  eyebrow: string;
  title: string;
  primary: boolean;
}) {
  const Heading = primary ? "h1" : "h2";
  return (
    <>
      <p className="eyebrow">
        <span aria-hidden="true" className="dash" />
        {eyebrow}
      </p>
      <Heading className="section-title">{title}</Heading>
    </>
  );
}
