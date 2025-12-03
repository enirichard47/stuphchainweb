import { useWallet } from '@solana/wallet-adapter-react';
import { useWalletModal } from '@solana/wallet-adapter-react-ui';
import { useNavigate } from 'react-router-dom';
import { useCallback, useEffect } from 'react';

export function useWalletConnection() {
  const { connected, publicKey } = useWallet();
  const walletModal = useWalletModal();
  const navigate = useNavigate();

  useEffect(() => {
    if (connected && publicKey) {
      navigate('/dashboard');
    }
  }, [connected, publicKey, navigate]);

  const connectWallet = useCallback(async () => {
    try {
      if (connected && publicKey) {
        navigate('/dashboard');
        return;
      }

      console.log('Wallet modal state:', walletModal);
      console.log('Opening wallet modal...');

      if (walletModal && typeof walletModal.setVisible === 'function') {
        walletModal.setVisible(true);
      } else {
        console.warn('Wallet modal not available');
        alert('Wallet adapter not initialized. Please refresh the page.');
      }
    } catch (error) {
      console.error('Error in connectWallet:', error);
      alert(`Error: ${error instanceof Error ? error.message : String(error)}`);
    }
  }, [walletModal, connected, publicKey, navigate]);

  return {
    connected,
    publicKey,
    connectWallet,
  };
}
