import { useWallet } from '@solana/wallet-adapter-react';
import { useWalletModal } from '@solana/wallet-adapter-react-ui';
import { useNavigate } from 'react-router-dom';
import { useCallback, ReactNode } from 'react';

interface WalletButtonProps {
  className?: string;
  children?: ReactNode;
  onClose?: () => void;
}

export function WalletButton({ className = '', children = 'Connect Wallet', onClose }: WalletButtonProps) {
  const { connected, publicKey } = useWallet();
  const { setVisible } = useWalletModal();
  const navigate = useNavigate();

  const handleClick = useCallback(() => {
    if (connected && publicKey) {
      navigate('/dashboard');
      return;
    }

    setVisible(true);
    if (onClose) {
      onClose();
    }
  }, [connected, publicKey, setVisible, navigate, onClose]);

  return (
    <button onClick={handleClick} className={className}>
      {children}
    </button>
  );
}
