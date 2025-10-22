import { createContext, useContext, useEffect, useState } from "react";
import contents from "../data/content.json"; // statik veri (mock)
type ContentMap = Record<string, string>;

const ContentContext = createContext<ContentMap>({});

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<ContentMap>({});

  useEffect(() => {
    // API çağrısı simülasyonu (ileride burada axios gelecek)
    setTimeout(() => setData(contents), 200);
  }, []);

  return (
    <ContentContext.Provider value={data}>{children}</ContentContext.Provider>
  );
}

// içerikleri kısaca almak için custom hook
export function useContent(key: string): string {
  const ctx = useContext(ContentContext);
  return ctx[key] || "";
}
