import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  readCollectionIds,
  writeCollectionIds,
} from '../services/storage/collectionStorage';

type CollectionContextValue = {
  savedIds: string[];
  ready: boolean;
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
};

const CollectionContext = createContext<CollectionContextValue | null>(null);

export function CollectionProvider({children}: {children: React.ReactNode}) {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    readCollectionIds()
      .then(setSavedIds)
      .catch(error => {
        console.warn('Unable to restore collection', error);
        setSavedIds([]);
      })
      .finally(() => setReady(true));
  }, []);

  const toggleSaved = useCallback((id: string) => {
    setSavedIds(current => {
      const next = current.includes(id)
        ? current.filter(savedId => savedId !== id)
        : [id, ...current];
      writeCollectionIds(next).catch(error => {
        console.warn('Unable to update collection', error);
      });
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      savedIds,
      ready,
      isSaved: (id: string) => savedIds.includes(id),
      toggleSaved,
    }),
    [ready, savedIds, toggleSaved],
  );

  return (
    <CollectionContext.Provider value={value}>
      {children}
    </CollectionContext.Provider>
  );
}

export function useCollection() {
  const context = useContext(CollectionContext);
  if (!context) {
    throw new Error('useCollection must be used inside CollectionProvider');
  }
  return context;
}
