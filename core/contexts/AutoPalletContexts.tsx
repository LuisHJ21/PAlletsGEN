import { createContext, ReactNode, useContext, useState } from "react";

interface PropsContext {
  cargando: boolean;
  palletCarga: string;
  setPalletCarga: (palletCaga: string) => void;
  clearPalletCarga: () => void;
}

const ContextAutoPallet = createContext<PropsContext | undefined>(undefined);

export const ContextAutoStoreProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [cargando, setCargando] = useState<boolean>(false);
  const [pallet, setPallet] = useState<string>("");

  const setPalletCarga = (pallet: string | null) => {
    setCargando(true);
    setPalletCarga(pallet);
  };

  const clearPalletCarga = () => {
    setCargando(false);
    setPalletCarga(null);
  };

  return (
    <ContextAutoPallet.Provider
      value={{
        cargando,
        palletCarga: pallet,
        setPalletCarga: setPallet,
        clearPalletCarga: clearPalletCarga,
      }}
    >
      {children}
    </ContextAutoPallet.Provider>
  );
};

export const useAutoPalletContext = () => {
  const context = useContext(ContextAutoPallet);

  if (!context) {
    throw new Error(
      "useAutoPalletContext debe usarse dentro de ContextAutoPalletProvider",
    );
  }

  return context;
};
