import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { publicApi } from '../services/api';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [bootstrap, setBootstrap] = useState({
    settings: {},
    navigation: [],
    seo: {},
    loading: true,
  });

  const refreshBootstrap = useCallback(async () => {
    try {
      const data = await publicApi.getBootstrap();
      setBootstrap({
        settings: data.settings || {},
        navigation: data.navigation || [],
        seo: data.seo || {},
        loading: false,
      });
    } catch {
      setBootstrap((prev) => ({ ...prev, loading: false }));
    }
  }, []);

  useEffect(() => {
    refreshBootstrap();
  }, [refreshBootstrap]);

  return (
    <SiteContext.Provider value={{ ...bootstrap, refreshBootstrap }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
