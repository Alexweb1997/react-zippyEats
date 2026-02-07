import { CheckCircle, XCircle, Info, AlertCircle, X } from 'lucide-react';
import { useEffect } from 'react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastProps {
  message: string;
  type?: ToastType;
  duration?: number;
  onClose: () => void;
}

export default function Toast({ message, type = 'info', duration = 3000, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icons = {
    success: <CheckCircle className="size-5" />,
    error: <XCircle className="size-5" />,
    info: <Info className="size-5" />,
    warning: <AlertCircle className="size-5" />,
  };

  const styles = {
    success: 'bg-green-500 text-white',
    error: 'bg-red-500 text-white',
    info: 'bg-blue-500 text-white',
    warning: 'bg-yellow-500 text-white',
  };

  return (
    <div 
      className={`fixed top-20 left-4 right-4 max-w-md mx-auto ${styles[type]} rounded-2xl shadow-2xl p-4 flex items-center gap-3 animate-slide-down z-50`}
      role="alert"
    >
      {icons[type]}
      <p className="flex-1 font-medium">{message}</p>
      <button 
        onClick={onClose}
        className="hover:opacity-70 transition-opacity"
        aria-label="Close"
      >
        <X className="size-5" />
      </button>
    </div>
  );
}
