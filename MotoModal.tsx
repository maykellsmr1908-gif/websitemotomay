import { useEffect } from "react";
import { X, Gauge, Zap, Fuel, Phone, CreditCard, ChevronRight } from "lucide-react";

export interface MotoData {
  id: number;
  brand: string;
  name: string;
  categoria: string;
  displacement: string;
  power: string;
  fuelType: string;
  description: string;
  price: string;
  imageUrl: string;
  badge?: string;
  badgeColor?: "red" | "orange";
}

interface MotoModalProps {
  moto: MotoData;
  onClose: () => void;
  onContacto: () => void;
  onFinanciacion: () => void;
}

const SPECS_EXTRA: Record<number, { label: string; value: string }[]> = {
  1: [
    { label: "Cilindros", value: "4 en línea" },
    { label: "Torque máx.", value: "112 Nm @ 11.500 rpm" },
    { label: "Peso en seco", value: "172 kg" },
    { label: "Depósito", value: "16 litros" },
    { label: "Velocidad máx.", value: "+300 km/h" },
    { label: "0–100 km/h", value: "2.9 s" },
  ],
  2: [
    { label: "Cilindros", value: "4 en línea" },
    { label: "Torque máx.", value: "113 Nm @ 11.400 rpm" },
    { label: "Peso en seco", value: "201 kg" },
    { label: "Depósito", value: "17 litros" },
    { label: "Velocidad máx.", value: "+299 km/h" },
    { label: "0–100 km/h", value: "3.0 s" },
  ],
  3: [
    { label: "Cilindros", value: "4 en línea" },
    { label: "Torque máx.", value: "113 Nm @ 11.000 rpm" },
    { label: "Peso en seco", value: "197 kg" },
    { label: "Depósito", value: "16.5 litros" },
    { label: "Velocidad máx.", value: "+299 km/h" },
    { label: "0–100 km/h", value: "3.1 s" },
  ],
  4: [
    { label: "Cilindros", value: "4 en línea" },
    { label: "Torque máx.", value: "112.4 Nm @ 11.500 rpm" },
    { label: "Peso en seco", value: "200 kg" },
    { label: "Depósito", value: "17 litros" },
    { label: "Velocidad máx.", value: "+299 km/h" },
    { label: "0–100 km/h", value: "3.0 s" },
  ],
  5: [
    { label: "Cilindros", value: "4 en línea" },
    { label: "Torque máx.", value: "114 Nm @ 12.500 rpm" },
    { label: "Peso en seco", value: "201 kg" },
    { label: "Depósito", value: "16.1 litros" },
    { label: "Velocidad máx.", value: "+299 km/h" },
    { label: "0–100 km/h", value: "2.9 s" },
  ],
  6: [
    { label: "Cilindros", value: "V-twin LC8" },
    { label: "Torque máx.", value: "140 Nm @ 8.000 rpm" },
    { label: "Peso en seco", value: "189 kg" },
    { label: "Depósito", value: "16 litros" },
    { label: "Velocidad máx.", value: "+270 km/h" },
    { label: "0–100 km/h", value: "3.2 s" },
  ],
  7: [
    { label: "Cilindros", value: "Boxer 2-cil." },
    { label: "Torque máx.", value: "143 Nm @ 6.250 rpm" },
    { label: "Peso en seco", value: "249 kg" },
    { label: "Depósito", value: "30 litros" },
    { label: "Velocidad máx.", value: "220 km/h" },
    { label: "0–100 km/h", value: "4.5 s" },
  ],
  8: [
    { label: "Cilindros", value: "V4 90°" },
    { label: "Torque máx.", value: "123 Nm @ 9.500 rpm" },
    { label: "Peso en seco", value: "178 kg" },
    { label: "Depósito", value: "16.5 litros" },
    { label: "Velocidad máx.", value: "+299 km/h" },
    { label: "0–100 km/h", value: "3.0 s" },
  ],
  9: [
    { label: "Cilindros", value: "2 cilindros CP2" },
    { label: "Torque máx.", value: "68 Nm @ 6.500 rpm" },
    { label: "Peso en seco", value: "204 kg" },
    { label: "Depósito", value: "16 litros" },
    { label: "Velocidad máx.", value: "180 km/h" },
    { label: "0–100 km/h", value: "5.8 s" },
  ],
};

export function MotoModal({ moto, onClose, onContacto, onFinanciacion }: MotoModalProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handler);
    };
  }, [onClose]);

  const specs = SPECS_EXTRA[moto.id] ?? [];
  const accentColor = moto.badgeColor === "orange" ? "#ff5c00" : "#e5001a";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(6px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row"
        style={{ background: "#0f0f0f", border: "1px solid rgba(255,255,255,0.08)" }}
      >
        {/* Cierre */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex items-center justify-center w-9 h-9 transition-colors duration-200"
          style={{ background: "rgba(0,0,0,0.6)", border: "1px solid rgba(255,255,255,0.12)", cursor: "pointer" }}
          onMouseEnter={(e) => ((e.currentTarget).style.background = "#e5001a")}
          onMouseLeave={(e) => ((e.currentTarget).style.background = "rgba(0,0,0,0.6)")}
        >
          <X size={16} color="#f2f2f2" />
        </button>

        {/* Imagen */}
        <div className="relative md:w-1/2 flex-shrink-0" style={{ minHeight: 280 }}>
          <img
            src={moto.imageUrl}
            alt={`${moto.brand} ${moto.name}`}
            className="w-full h-full object-cover"
            style={{ minHeight: 280 }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to right, transparent 60%, #0f0f0f 100%), linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)" }}
          />
          {/* Badge */}
          {moto.badge && (
            <span
              className="absolute top-4 left-4 px-3 py-1 text-white uppercase"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.15em",
                background: accentColor,
              }}
            >
              {moto.badge}
            </span>
          )}
          {/* Categoria */}
          <span
            className="absolute bottom-4 left-4 px-3 py-1 uppercase"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.15em",
              color: "#888",
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(0,0,0,0.5)",
            }}
          >
            {moto.categoria}
          </span>
        </div>

        {/* Contenido */}
        <div className="flex flex-col flex-1 p-8 gap-6 overflow-y-auto">
          {/* Encabezado */}
          <div>
            <p
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                color: accentColor,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              {moto.brand}
            </p>
            <h2
              className="text-foreground uppercase leading-none"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 900,
                letterSpacing: "-0.01em",
              }}
            >
              {moto.name}
            </h2>
          </div>

          {/* Specs principales */}
          <div
            className="grid grid-cols-3 gap-px"
            style={{ background: "rgba(255,255,255,0.06)" }}
          >
            {[
              { icon: <Gauge size={15} />, label: "Cilindrada", value: moto.displacement },
              { icon: <Zap size={15} />, label: "Potencia", value: moto.power },
              { icon: <Fuel size={15} />, label: "Combustible", value: moto.fuelType },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-1 py-4" style={{ background: "#161616" }}>
                <span style={{ color: accentColor }}>{s.icon}</span>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 16, fontWeight: 800, color: "#f2f2f2" }}>
                  {s.value}
                </span>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: "#666", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          {/* Descripción */}
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 400,
              color: "#aaa",
              lineHeight: 1.75,
            }}
          >
            {moto.description}
          </p>

          {/* Ficha técnica */}
          {specs.length > 0 && (
            <div>
              <p
                className="mb-3 uppercase"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 11,
                  fontWeight: 700,
                  color: accentColor,
                  letterSpacing: "0.2em",
                }}
              >
                Ficha Técnica
              </p>
              <div className="grid grid-cols-2 gap-px" style={{ background: "rgba(255,255,255,0.05)" }}>
                {specs.map((s) => (
                  <div key={s.label} className="flex items-center justify-between px-4 py-3" style={{ background: "#131313" }}>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#666" }}>{s.label}</span>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 14, fontWeight: 700, color: "#f2f2f2" }}>{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Precio + CTAs */}
          <div className="mt-auto pt-4 border-t border-border flex flex-col gap-4">
            <div className="flex items-end gap-3">
              <div>
                <p
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#666",
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                  }}
                >
                  Precio desde
                </p>
                <p
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 38,
                    fontWeight: 900,
                    color: accentColor,
                    lineHeight: 1,
                  }}
                >
                  {moto.price}
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => { onClose(); onContacto(); }}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 text-white uppercase transition-colors duration-200"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  background: "#e5001a",
                  border: "none",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => ((e.currentTarget).style.background = "#ff5c00")}
                onMouseLeave={(e) => ((e.currentTarget).style.background = "#e5001a")}
              >
                <Phone size={14} /> Quiero esta moto
              </button>
              <button
                onClick={() => { onClose(); onFinanciacion(); }}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 uppercase transition-all duration-200"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  color: "#f2f2f2",
                  border: "1px solid rgba(255,255,255,0.15)",
                  background: "transparent",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => { (e.currentTarget).style.borderColor = accentColor; (e.currentTarget).style.color = accentColor; }}
                onMouseLeave={(e) => { (e.currentTarget).style.borderColor = "rgba(255,255,255,0.15)"; (e.currentTarget).style.color = "#f2f2f2"; }}
              >
                <CreditCard size={14} /> Ver financiación <ChevronRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
