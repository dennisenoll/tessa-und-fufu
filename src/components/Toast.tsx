import { ToastNotification } from '../types';

interface Props {
  toast: ToastNotification | null;
}

export function Toast({ toast }: Props) {
  if (!toast) return null;
  return (
    <div className="toast" key={toast.id}>
      <div className="toast-icon">★</div>
      <div className="toast-text">
        <div className="toast-title">Errungenschaft</div>
        <div className="toast-body">{toast.text}</div>
      </div>
    </div>
  );
}
