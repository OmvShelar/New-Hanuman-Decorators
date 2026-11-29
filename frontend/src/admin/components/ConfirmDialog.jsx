import { AlertTriangle } from 'lucide-react';

export default function ConfirmDialog({
  open,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmLabel = 'Delete',
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FDFBF7] border border-[#C5A15B] max-w-md w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-[#681C35] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-2xl text-[#4A1026]">{title}</h3>
            <p className="text-sm text-[#171514]/75 mt-1">{message}</p>
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs uppercase tracking-wider border border-[#E8D7B5] text-[#171514] hover:bg-[#F3EBDD]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 text-xs uppercase tracking-wider bg-[#681C35] text-white hover:bg-[#4A1026]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
