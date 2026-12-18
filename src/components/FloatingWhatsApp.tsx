import { Bot, MessageCircle } from 'lucide-react';
import { BRAND_CONTACT } from '../data/treatments';

interface FloatingWhatsAppProps {
  label: string;
  aiGuideLabel: string;
  onOpenAiGuide: () => void;
}

export function FloatingWhatsApp({
  label,
  aiGuideLabel,
  onOpenAiGuide,
}: FloatingWhatsAppProps) {
  return (
    <div className="fixed right-3 bottom-3 z-40 flex items-center gap-2 sm:right-4 sm:bottom-4 rtl:right-auto rtl:left-3 rtl:sm:left-4">
      <button
        type="button"
        onClick={onOpenAiGuide}
        aria-label="Open MedBridge AI Travel Guide"
        className="inline-flex items-center gap-1.5 rounded-full border border-[#0F766E] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F766E] shadow-md hover:bg-slate-50 transition-transform duration-150 hover:-translate-y-0.5 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
      >
        <Bot className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">{aiGuideLabel}</span>
      </button>

      <a
        href={BRAND_CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${BRAND_CONTACT.brandName} on WhatsApp (${BRAND_CONTACT.phoneDisplay})`}
        className="inline-flex items-center gap-2 rounded-full border border-[#16A34A] bg-[#25D366] px-4 py-2.5 text-sm font-bold text-slate-950 shadow-md hover:bg-[#20BD5A] transition-transform duration-150 hover:-translate-y-0.5 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
      >
        <MessageCircle className="h-5 w-5 text-slate-950" aria-hidden="true" />
        <span className="whitespace-nowrap">{label}</span>
      </a>
    </div>
  );
}

