import React, { createContext, useContext, useEffect, useState } from 'react';
import { kaliciKayitliIrklar, kayitliIrklariYukle } from '../storage/kayitliCinsler';
import { BreedItem } from '../types/breed';

interface KayitliIrkIcerikDeger {
  kayitliIrklar: BreedItem[];
  kayitYukleniyorMu: boolean;
  kayitliMi: (irkAdi: string) => boolean;
  toggleKayitliIrk: (irk: BreedItem) => Promise<void>;
}

const KayitliIrkIcerik = createContext<KayitliIrkIcerikDeger | undefined>(undefined);

export function KayitliIrkDeposu({ children }: { children: React.ReactNode }) {
  const [kayitliIrklar, setKayitliIrklar] = useState<BreedItem[]>([]);
  const [kayitYukleniyorMu, setKayitYukleniyorMu] = useState(true);

  useEffect(() => {
    let aktif = true;
    kayitliIrklariYukle()
      .then((items) => {
        if (aktif) {
          setKayitliIrklar(items);
        }
      })
      .finally(() => {
        if (aktif) {
          setKayitYukleniyorMu(false);
        }
      });

    return () => {
      aktif = false;
    };
  }, []);

  const kayitliMi = (irkAdi: string): boolean => {
    return kayitliIrklar.some((item) => item.name === irkAdi);
  };

  const toggleKayitliIrk = async (irk: BreedItem): Promise<void> => {
    const bulunan = kayitliMi(irk.name);
    const guncel = bulunan
      ? kayitliIrklar.filter((item) => item.name !== irk.name)
      : [...kayitliIrklar, irk];

    setKayitliIrklar(guncel);
    await kaliciKayitliIrklar(guncel);
  };

  return (
    <KayitliIrkIcerik.Provider
      value={{ kayitliIrklar, kayitYukleniyorMu, kayitliMi, toggleKayitliIrk }}
    >
      {children}
    </KayitliIrkIcerik.Provider>
  );
}

export function useKayitliIrklar(): KayitliIrkIcerikDeger {
  const icerik = useContext(KayitliIrkIcerik);
  if (!icerik) {
    throw new Error('useKayitliIrklar, KayitliIrkDeposu içinde kullanılmalıdır.');
  }
  return icerik;
}