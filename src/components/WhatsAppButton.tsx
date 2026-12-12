import { MessageSquare } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/contact';

interface WhatsAppButtonProps {
  phone: string;
  message?: string;
  label?: string;
  variant?: 'primary' | 'outline' | 'subtle';
  className?: string;
}

export function WhatsAppButton({
  phone,
  message,
  label = 'WhatsApp Enquiry',
  variant = 'outline',
  className = '',
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(phone, message);

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#174A7E] text-white hover:bg-[#10264A] border border-transparent'
      : variant === 'subtle'
        ? 'bg-[#F5F7FA] text-[#10264A] hover:bg-[#E7EEF6] border border-[#10264A]/15'
        : 'bg-white text-[#10264A] hover:bg-[#F5F7FA] border border-[#10264A]/25';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${variantClasses} ${className}`}
    >
      <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
