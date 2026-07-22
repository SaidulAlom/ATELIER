import React, { createContext, useContext, useState, useEffect } from 'react';

interface EstimatorContextType {
  isOpen: boolean;
  openEstimator: () => void;
  closeEstimator: () => void;
}

const EstimatorContext = createContext<EstimatorContextType | undefined>(undefined);

export const EstimatorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openEstimator = () => setIsOpen(true);
  const closeEstimator = () => setIsOpen(false);

  // Global Keyboard Shortcuts Listener ('e' to open estimator, 'Escape' to close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeElement = document.activeElement;
      const isInputActive =
        activeElement &&
        (activeElement.tagName === 'INPUT' ||
          activeElement.tagName === 'TEXTAREA' ||
          activeElement.tagName === 'SELECT' ||
          (activeElement as HTMLElement).isContentEditable);

      if (e.key === 'Escape') {
        setIsOpen(false);
      } else if (
        (e.key === 'e' || e.key === 'E') &&
        !isInputActive &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey
      ) {
        setIsOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <EstimatorContext.Provider value={{ isOpen, openEstimator, closeEstimator }}>
      {children}
    </EstimatorContext.Provider>
  );
};

export const useEstimator = () => {
  const context = useContext(EstimatorContext);
  if (context === undefined) {
    throw new Error('useEstimator must be used within an EstimatorProvider');
  }
  return context;
};
