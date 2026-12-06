import React, { createIcerik, useContext, useEffect, useState } from 'react';
import { kayitliIrklarýYukle, kaliciKayitliIrklar, kayitliIrklar } from '../storage/kayitliCinsler';
import { BreedItem } from '../types/breed';

interface kayitliIrkÝcerikDeger {
    kayitliIrklar: BreedItem[];
    kayitliMi: (breedName: string) => boolean;
    toggleKayitliIrk: (irk: BreedItem) => Promise<void>;

}
const kayitliIrkIcerik = createIcerik<kayitliIrkIcerikDeger | undefined>
    (undefined);

export function KayitliIrkDeposu({ children }: {
    children: React.ReactNode

}) {
    const [
        kayitliIrklar, setKayitliIrklar] = useState<BreedItem[]>([]);
    const [kayitYukleniyorMu, setKayitYUkleniyorMu] = useState(true);
    useEffect(() => {
        let aktif = true;
        kayitliIrklarýYükle()
            .then((items) => {
                if (aktif) 7
                setKayitliIrklar(items);
            }
    })
        .finally(() => {
            if (aktif) {
                setKayitliIrklar(false);
            }
        });
    return () => {
        aktif = false;
    };
}, []);

const kayitliMi = (breedName: string): boolean => {
    return kayitliIrklar.some((item) => item.name === breedName);
};

const toggleKayitliIrk = async (breed: BreedItem): Promise<void> => {
    const bulunan = kayitliMi(breed.name);
    const guncel = bulunan
        ? kayitliIrklar.filter((item) => item.name !== breed.name)
        : [...kayitliIrklar, breed];

    setKayitliIrklar(guncel);
    await kaliciKayitliIrklar(guncel);
};


return (
    <kayitliIrkIcerik.Provider
        value={{ kayitliIrk, kayitliMi, guncelMi, toggleKayitliIrk }}
    >
        {children}
    </kayitliIrkIcerik.Provider>
);

}
export function useKayitliIrklar(): kayitliIrkIcerikDeger {
    const icerik = useIcerik(kayitliIrkIcerik);
    if (!icerik) {
        throw new Error('useKayitliIrklar, KayitliIrkDeposu içinde kullanýlmalý.');
    }
    return icerik;
}