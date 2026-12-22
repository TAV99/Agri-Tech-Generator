import { RefObject } from 'react';

export function ZaloQrSvg() {
  return (
    <svg
      width="88"
      height="88"
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Mã QR Zalo OA Cửu Long Agri"
    >
      <rect width="88" height="88" fill="#FFFFFF" />
      <rect x="6" y="6" width="24" height="24" stroke="#1E242B" strokeWidth="4" />
      <rect x="13" y="13" width="10" height="10" fill="#1E242B" />
      <rect x="58" y="6" width="24" height="24" stroke="#1E242B" strokeWidth="4" />
      <rect x="65" y="13" width="10" height="10" fill="#1E242B" />
      <rect x="6" y="58" width="24" height="24" stroke="#1E242B" strokeWidth="4" />
      <rect x="13" y="65" width="10" height="10" fill="#1E242B" />
      <rect x="36" y="8" width="6" height="6" fill="#1E242B" />
      <rect x="46" y="8" width="6" height="6" fill="#1E242B" />
      <rect x="36" y="20" width="10" height="6" fill="#1E242B" />
      <rect x="8" y="36" width="8" height="6" fill="#1E242B" />
      <rect x="22" y="36" width="10" height="10" fill="#1E242B" />
      <rect x="38" y="36" width="12" height="12" fill="#157A3C" />
      <rect x="56" y="36" width="8" height="8" fill="#1E242B" />
      <rect x="70" y="36" width="12" height="6" fill="#1E242B" />
      <rect x="36" y="56" width="10" height="6" fill="#1E242B" />
      <rect x="52" y="56" width="14" height="6" fill="#1E242B" />
      <rect x="72" y="56" width="10" height="12" fill="#1E242B" />
      <rect x="36" y="70" width="8" height="12" fill="#1E242B" />
      <rect x="50" y="72" width="12" height="10" fill="#1E242B" />
      <rect x="68" y="74" width="14" height="8" fill="#1E242B" />
    </svg>
  );
}

interface VietQrSvgProps {
  orderCode: string;
  svgRef?: RefObject<SVGSVGElement | null>;
}

export function VietQrSvg({ orderCode, svgRef }: VietQrSvgProps) {
  return (
    <svg
      ref={svgRef}
      width="196"
      height="196"
      viewBox="0 0 196 196"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Mã VietQR thanh toán đơn hàng ${orderCode}`}
    >
      <rect width="196" height="196" fill="#FFFFFF" />
      <rect x="8" y="8" width="48" height="48" stroke="#1E242B" strokeWidth="6" />
      <rect x="20" y="20" width="24" height="24" fill="#1E242B" />
      <rect x="140" y="8" width="48" height="48" stroke="#1E242B" strokeWidth="6" />
      <rect x="152" y="20" width="24" height="24" fill="#1E242B" />
      <rect x="8" y="140" width="48" height="48" stroke="#1E242B" strokeWidth="6" />
      <rect x="20" y="152" width="24" height="24" fill="#1E242B" />
      <rect x="68" y="10" width="10" height="10" fill="#1E242B" />
      <rect x="88" y="10" width="12" height="10" fill="#1E242B" />
      <rect x="112" y="10" width="14" height="10" fill="#1E242B" />
      <rect x="68" y="28" width="18" height="10" fill="#1E242B" />
      <rect x="98" y="28" width="10" height="10" fill="#1E242B" />
      <rect x="118" y="28" width="10" height="18" fill="#1E242B" />
      <rect x="74" y="46" width="12" height="10" fill="#1E242B" />
      <rect x="96" y="46" width="16" height="10" fill="#1E242B" />
      <rect x="8" y="68" width="12" height="12" fill="#1E242B" />
      <rect x="28" y="68" width="18" height="10" fill="#1E242B" />
      <rect x="54" y="68" width="10" height="20" fill="#1E242B" />
      <rect x="142" y="68" width="14" height="10" fill="#1E242B" />
      <rect x="166" y="68" width="22" height="12" fill="#1E242B" />
      <rect x="12" y="90" width="20" height="10" fill="#1E242B" />
      <rect x="40" y="90" width="10" height="14" fill="#1E242B" />
      <rect x="140" y="90" width="10" height="16" fill="#1E242B" />
      <rect x="160" y="90" width="16" height="10" fill="#1E242B" />
      <rect x="8" y="114" width="14" height="12" fill="#1E242B" />
      <rect x="32" y="114" width="22" height="10" fill="#1E242B" />
      <rect x="148" y="114" width="18" height="12" fill="#1E242B" />
      <rect x="174" y="114" width="14" height="12" fill="#1E242B" />
      <rect
        x="74"
        y="74"
        width="48"
        height="48"
        rx="6"
        fill="#E8F5ED"
        stroke="#157A3C"
        strokeWidth="2"
      />
      <rect x="84" y="88" width="28" height="20" rx="3" fill="#157A3C" />
      <path
        d="M90 98L96 103L106 93"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="68" y="140" width="14" height="10" fill="#1E242B" />
      <rect x="92" y="140" width="18" height="10" fill="#1E242B" />
      <rect x="122" y="140" width="12" height="18" fill="#1E242B" />
      <rect x="146" y="140" width="16" height="10" fill="#1E242B" />
      <rect x="172" y="140" width="16" height="16" fill="#1E242B" />
      <rect x="72" y="160" width="16" height="10" fill="#1E242B" />
      <rect x="98" y="160" width="14" height="14" fill="#1E242B" />
      <rect x="140" y="160" width="20" height="10" fill="#1E242B" />
      <rect x="68" y="178" width="22" height="10" fill="#1E242B" />
      <rect x="104" y="178" width="18" height="10" fill="#1E242B" />
      <rect x="134" y="178" width="16" height="10" fill="#1E242B" />
      <rect x="162" y="178" width="26" height="10" fill="#1E242B" />
    </svg>
  );
}
