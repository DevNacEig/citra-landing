export function SplitTitle({
  before,
  accent,
  after,
}: {
  before: string;
  accent: string;
  after: string;
}) {
  return (
    <>
      {before} <em className="font-serif-accent">{accent}</em>
      {after}
    </>
  );
}
