'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

interface BlackFridayContextType {
  isIntroOpen: boolean;
  openIntro: () => void;
  closeIntro: () => void;
}

const BlackFridayContext = createContext<BlackFridayContextType | undefined>(undefined);

export const BlackFridayProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Opens first when the website loads, runs with background blur, then opens the main website
  const [isIntroOpen, setIsIntroOpen] = useState<boolean>(true);

  const openIntro = useCallback(() => {
    setIsIntroOpen(true);
  }, []);

  const closeIntro = useCallback(() => {
    setIsIntroOpen(false);
  }, []);

  return (
    <BlackFridayContext.Provider value={{ isIntroOpen, openIntro, closeIntro }}>
      {children}
    </BlackFridayContext.Provider>
  );
};

export const useBlackFriday = (): BlackFridayContextType => {
  const ctx = useContext(BlackFridayContext);
  if (!ctx) {
    throw new Error('useBlackFriday must be used within a BlackFridayProvider');
  }
  return ctx;
};
