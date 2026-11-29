import React from "react";
import { THEMES } from "./tokens";

/**
 * A "tela" de um desenho do kit: o escopo .lx do site com os tokens do tema pedido e a
 * largura de projeto. Quem desenha pergunta ao useFrame() se está no celular (m) e em que
 * tema, em vez de depender do tamanho da janela. Assim o mesmo desenho aparece no kit em
 * versão de computador e de celular lado a lado, e abre igual em tela cheia.
 */
const Ctx = React.createContext({ m: false, theme: "dark", w: 1280 });
export const useFrame = () => React.useContext(Ctx);
export const MOBILE_MAX = 720;

export const Screen = ({ theme = "dark", w = 1280, className = "", style, children }) => {
  const value = React.useMemo(() => ({ m: w < MOBILE_MAX, theme, w }), [w, theme]);
  return (
    <Ctx.Provider value={value}>
      <div className={`lx relative bg-background text-foreground ${className}`} style={{ ...THEMES[theme], colorScheme: theme, ...style }}>
        {children}
      </div>
    </Ctx.Provider>
  );
};

/** Uma ilha no tema contrário (a faixa de promoção e os blocos cheios): os mesmos tokens, invertidos. */
export const Invert = ({ className = "", style, children, force }) => {
  const frame = useFrame();
  const theme = force || (frame.theme === "dark" ? "light" : "dark");
  const value = React.useMemo(() => ({ ...frame, theme }), [frame, theme]);
  return (
    <Ctx.Provider value={value}>
      <div className={`bg-background text-foreground ${className}`} style={{ ...THEMES[theme], colorScheme: theme, ...style }}>
        {children}
      </div>
    </Ctx.Provider>
  );
};

/** A largura da janela, para as telas abertas sozinhas (fora do kit). */
export const useViewport = () => {
  const [w, setW] = React.useState(() => window.innerWidth);
  React.useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return w;
};
