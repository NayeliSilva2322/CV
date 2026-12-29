import { useState } from "react";
import { useI18n } from "../../i18n";
import { getPalette, setPalette } from "../../styles/palette";
import "./PaletteToggle.css";

// Cambia entre las dos paletas; el círculo muestra los colores de la otra.
export default function PaletteToggle() {
  const { t } = useI18n();
  const [now, setNow] = useState(getPalette);
  const other = now === "neon" ? "rosa" : "neon";
  const label = other === "neon" ? t.palette.toNeon : t.palette.toRosa;
  return (
    <button type="button" className="palette" aria-label={label} title={label} onClick={() => { setPalette(other); setNow(other); }}>
      <span className={`palette__swatch palette__swatch--${other}`} />
    </button>
  );
}
