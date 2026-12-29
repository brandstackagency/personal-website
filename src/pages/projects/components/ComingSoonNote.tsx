import Reveal from '@/components/feature/Reveal';

interface ComingSoonNoteProps {
  brandName: string;
}

export default function ComingSoonNote({ brandName }: ComingSoonNoteProps) {
  return (
    <Reveal>
      <section className="py-14 sm:py-20 border-t border-silver-200">
        <div className="relative overflow-hidden bg-white border border-silver-200 rounded-2xl px-6 sm:px-12 py-12 sm:py-16 text-center">
          <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-silver-100 border border-silver-200">
            <i className="ri-quill-pen-line text-2xl text-silver-700"></i>
          </div>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-silver-100 border border-silver-200 text-[11px] tracking-[0.2em] uppercase text-silver-600 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-silver-500 animate-pulse"></span>
            In progress
          </span>

          <h2 className="font-display text-2xl sm:text-3xl text-silver-950 mb-4 max-w-2xl mx-auto leading-snug">
            The full {brandName} story is on its way
          </h2>

          <p className="text-sm sm:text-base text-silver-600 leading-relaxed max-w-xl mx-auto">
            Something genuinely special came out of this one, and the full case study is being written up right now. It will be updated very soon. In the meantime, take a look through the imagery below for a glimpse of the work.
          </p>
        </div>
      </section>
    </Reveal>
  );
}