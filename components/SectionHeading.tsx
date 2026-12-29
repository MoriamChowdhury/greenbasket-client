import { Leaf, Sprout } from "lucide-react";

type Props = {
  eyebrow: string;
  title: string;
  before: string;
  mark: string;
  after: string;
  text: string;
  dark?: boolean;
};

export default function SectionHeading({ eyebrow, title, before, mark, after, text, dark }: Props) {
  return (
    <div className="mb-12 text-center">
      <p className={`mb-4 flex items-center justify-center gap-3 text-sm font-semibold uppercase tracking-[0.15em] ${dark ? "text-[#C4D9B8]" : "text-[#4F7144]"}`}>
        • <Sprout size={20} aria-hidden /> {eyebrow} <Sprout size={20} aria-hidden className="-scale-x-100" /> •
      </p>
      <h2 className={`section-title ${dark ? "text-white" : "text-[#1F4029]"}`}>
        {title}{" "}
        <span className={`italic ${dark ? "text-[#A8D5A2]" : "text-[#3B7A4B]"}`}>
          {before}
          <span className="relative inline-block">
            {mark}
            <Leaf aria-hidden className="absolute left-[30%] top-[0.02em] h-[0.35em] w-[0.35em] fill-current" />
          </span>
          {after}
        </span>
      </h2>
      <p className={`mx-auto mt-4 max-w-2xl text-lg ${dark ? "text-[#D5DED2]" : "text-[#4A5E4D]"}`}>{text}</p>
    </div>
  );
}