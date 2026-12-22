import { COMPANY_INFO } from '../data/catalog';

interface FloatingActionsProps {
  onZaloClick: () => void;
}

export function FloatingActions({ onZaloClick }: FloatingActionsProps) {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-center gap-gutter-sm">
      <button
        type="button"
        onClick={onZaloClick}
        aria-label="Chat Zalo tư vấn kỹ thuật"
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-zalo-blue text-on-zalo-blue flex items-center justify-center border-2 border-surface shadow-md hover:scale-105 active:scale-95 transition-transform duration-state-change ease-state-change cursor-pointer"
      >
        <span className="font-headline text-label-md sm:text-label-lg">Zalo</span>
      </button>
      <a
        href={`tel:${COMPANY_INFO.hotlineRaw}`}
        aria-label={`Gọi Hotline ${COMPANY_INFO.hotline}`}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-safety-orange hover:bg-safety-orange-hover text-on-safety-orange flex items-center justify-center border-2 border-surface shadow-md hover:scale-105 active:scale-95 transition-all duration-state-change ease-state-change"
      >
        <span className="material-symbols-outlined text-title-lg sm:text-headline-md" aria-hidden="true">
          call
        </span>
      </a>
    </div>
  );
}
