import {useEffect, useState} from 'react';
import {Check, Copy, ExternalLink, MessageCircle, X} from 'lucide-react';
import {
  buildWhatsAppMessage,
  buildWhatsAppOrderUrl,
  formatCurrency,
  OrderDraft,
  WHATSAPP_DISPLAY_NUMBER,
} from '../data/teslaModels';

interface WhatsAppOrderSheetProps {
  order: OrderDraft | null;
  onClose: () => void;
}

export function WhatsAppOrderSheet({order, onClose}: WhatsAppOrderSheetProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [order]);

  useEffect(() => {
    if (!order) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [order, onClose]);

  if (!order) return null;

  const messageText = buildWhatsAppMessage(order);
  const whatsappUrl = buildWhatsAppOrderUrl(order);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-sheet-title"
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm md:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full md:max-w-lg bg-white rounded-t-3xl md:rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Mobile grab handle */}
        <div className="md:hidden pt-3 pb-1 flex justify-center">
          <span className="w-10 h-1.5 rounded-full bg-black/15" aria-hidden="true" />
        </div>

        <div className="px-5 sm:px-6 py-4 border-b border-black/8 flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[#15803D] font-semibold">
              Order Ref · {order.referenceId}
            </p>
            <h2 id="wa-sheet-title" className="font-display text-lg font-bold text-[#111318]">
              {order.source === 'test-drive'
                ? 'Confirm Test Drive on WhatsApp'
                : 'Send Tesla Order to WhatsApp'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close WhatsApp order sheet"
            className="min-h-[44px] min-w-[44px] rounded-full hover:bg-black/5 flex items-center justify-center text-[#525866] hover:text-[#111318] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
          <div className="rounded-xl bg-[#F7F7F8] border border-black/8 p-4 space-y-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-display text-base font-bold text-[#111318]">
                Tesla {order.modelName} · {order.trimName}
              </span>
              {order.source !== 'test-drive' && (
                <span className="font-mono text-sm font-bold text-[#111318] tabular-nums">
                  {formatCurrency(order.totalPrice)}
                </span>
              )}
            </div>
            <p className="text-xs text-[#525866]">
              {order.paintName} · {order.interiorName}
              {order.stockCode ? ` · Stock ${order.stockCode}` : ''}
            </p>
            <p className="text-xs text-[#646A78]">
              Concierge Line: <span className="font-mono">{WHATSAPP_DISPLAY_NUMBER}</span>
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
                Pre-filled WhatsApp Brief
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-medium text-[#111318] hover:bg-black/5 inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy text</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-3.5 rounded-xl bg-[#FAFAFB] border border-black/10 text-xs font-mono text-[#1E222B] whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
              {messageText}
            </pre>
          </div>
        </div>

        <div className="p-5 sm:p-6 pt-3 border-t border-black/8 bg-white flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Open WhatsApp Chat</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] px-5 py-3 rounded-xl border border-black/15 hover:bg-black/5 text-sm font-medium text-[#111318] transition-colors cursor-pointer"
          >
            Edit Spec
          </button>
        </div>
      </div>
    </div>
  );
}
