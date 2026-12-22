interface CheckoutStepperProps {
  activeStep: 2 | 3 | 4;
  maxWidthClass?: string;
}

const STEPS = [
  { num: 1, title: 'Chọn sản phẩm' },
  { num: 2, title: 'Thông tin đặt hàng' },
  { num: 3, title: 'Thanh toán QR' },
  { num: 4, title: 'Hoàn tất' },
];

export function CheckoutStepper({ activeStep, maxWidthClass = '' }: CheckoutStepperProps) {
  return (
    <nav
      aria-label="Tiến trình đặt hàng"
      className={`${maxWidthClass} w-full mx-auto bg-surface border border-outline-variant rounded-lg px-gutter-lg py-gutter-md`}
    >
      <ol className="max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-gutter-md items-center">
        {STEPS.map((step) => {
          const isCompleted = step.num < activeStep || (activeStep === 4 && step.num === 4);
          const isActive = step.num === activeStep && activeStep !== 4;

          return (
            <li
              key={step.num}
              className="flex items-center gap-gutter-sm"
              aria-current={step.num === activeStep ? 'step' : undefined}
            >
              {isCompleted ? (
                <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    check
                  </span>
                </span>
              ) : isActive ? (
                <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-md tabular-nums shrink-0 ring-4 ring-primary-tint">
                  {step.num}
                </span>
              ) : (
                <span className="w-8 h-8 rounded-full bg-surface-alt border border-outline text-on-surface-variant flex items-center justify-center font-label text-label-md tabular-nums shrink-0">
                  {step.num}
                </span>
              )}

              <div className="flex flex-col">
                <span
                  className={`font-label text-label-sm ${
                    isCompleted || isActive ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  Bước {step.num}
                </span>
                <span
                  className={
                    isActive
                      ? 'font-title text-label-lg text-primary whitespace-nowrap'
                      : isCompleted
                        ? 'font-label text-label-md text-on-surface whitespace-nowrap'
                        : 'font-body text-label-md text-on-surface-variant whitespace-nowrap'
                  }
                >
                  {step.title}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
