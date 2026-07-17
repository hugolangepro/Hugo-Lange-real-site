import { ReactNode } from "react";

// Remonté à chaque navigation → rejoue l'animation d'entrée de page.
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
