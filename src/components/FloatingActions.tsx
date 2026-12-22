import { COMPANY_INFO } from '../data/catalog';

interface FloatingActionsProps {
  onZaloClick: () => void;
}

export function FloatingActions({ onZaloClick }: FloatingActionsProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-gutter-sm">
      <button
        type="button"
        onClick={onZaloClick}
        aria-label="Chat Zalo tư vấn kỹ thuật"
        className="w-14 h-14 rounded-full bg-zalo-blue text-on-zalo-blue flex items-center justify-center border-2 border-surface shadow-md hover:opacity-90 transition-opacity duration-state-change ease-state-change cursor-pointer"
      >
        <span className="font-headline text-label-lg">Zalo</span>
      </button>
      <a
        href={`tel:${COMPANY_INFO.hotlineRaw}`}
        aria-label={`Gọi Hotline ${COMPANY_INFO.hotline}`}
        className="w-14 h-14 rounded-full bg-safety-orange hover:bg-safety-orange-hover text-on-safety-orange flex items-center justify-center border-2 border-surface shadow-md transition-colors duration-state-change ease-state-change"
      >
        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
          call
        </span>
      </a>
    </div>
  );
}
