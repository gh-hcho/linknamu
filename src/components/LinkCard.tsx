type LinkCardProps = {
  title: string;
  url: string;
};

export default function LinkCard({ title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-2xl border-2 border-stone-900 bg-white px-5 py-4 text-center text-base font-semibold text-stone-900 shadow-[0_4px_0_0_rgb(28,25,23)] transition hover:-translate-y-0.5 hover:bg-emerald-50 active:translate-y-1 active:shadow-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
    >
      {title}
    </a>
  );
}
