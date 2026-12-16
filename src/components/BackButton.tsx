import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface BackButtonProps {
  onClick?: () => void;
  ariaLabel?: string;
}

export function BackButton({
  onClick,
  ariaLabel = 'Voltar',
}: BackButtonProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
      return;
    }

    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/', { replace: true });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-all duration-150 hover:bg-white/20 active:scale-95"
    >
      <ChevronLeft className="h-5 w-5 -translate-x-[1px]" strokeWidth={1.9} />
    </button>
  );
}
