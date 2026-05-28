import { useState } from "react";
import { Gauge, Zap, Fuel, ChevronRight } from "lucide-react";

interface MotoCardProps {
  name: string;
  brand: string;
  displacement: string;
  power: string;
  fuelType: string;
  description: string;
  price: string;
  imageUrl: string;
  badge?: string;
  badgeColor?: "red" | "orange";
  onVerMas?: () => void;
}

export function MotoCard({
  name,
  brand,
  displacement,
  power,
  fuelType,
  description,
  price,
  imageUrl,
  badge,
  badgeColor = "red",
  onVerMas,
}: MotoCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className="group relative flex flex-col overflow-hidden border border-border bg-card transition-all duration-300"
      style={{
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 20px 60px rgba(229, 0, 26, 0.15)"
          : "0 0 0 transparent",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-secondary" style={{ height: 240 }}>
        <img
          src={imageUrl}
          alt={`${brand} ${name}`}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? "scale(1.06)" : "scale(1)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(9,9,9,0.85) 0%, rgba(9,9,9,0.1) 60%, transparent 100%)",
          }}
        />
        {badge && (
          <span
            className="absolute top-3 left-3 px-2 py-0.5 text-xs text-white uppercase tracking-widest"
            style={{
              background: badgeColor === "orange" ? "#ff5c00" : "#e5001a",
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700,
              letterSpacing: "0.12em",
            }}
          >
            {badge}
          </span>
        )}
        <p
          className="absolute bottom-3 left-4 text-white/50 uppercase tracking-widest"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 11, fontWeight: 600 }}
        >
          {brand}
        </p>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3
          className="text-foreground uppercase leading-tight"
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.02em",
          }}
        >
          {name}
        </h3>

        {/* Specs row */}
        <div className="flex gap-4 border-t border-border pt-3">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Gauge size={13} />
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, fontWeight: 600 }}>
              {displacement}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Zap size={13} />
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, fontWeight: 600 }}>
              {power}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Fuel size={13} />
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 13, fontWeight: 600 }}>
              {fuelType}
            </span>
          </div>
        </div>

        <p
          className="text-muted-foreground leading-relaxed flex-1"
          style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, fontWeight: 400 }}
        >
          {description}
        </p>

        {/* Price + CTA */}
        <div className="flex items-end justify-between border-t border-border pt-4 mt-auto">
          <div>
            <p
              className="text-muted-foreground uppercase"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: "0.12em" }}
            >
              Precio
            </p>
            <p
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 26,
                fontWeight: 800,
                color: "#e5001a",
                lineHeight: 1.1,
              }}
            >
              {price}
            </p>
          </div>
          <button
            onClick={onVerMas}
            className="flex items-center gap-1 px-4 py-2.5 text-white uppercase transition-colors duration-200"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.1em",
              background: hovered ? "#ff5c00" : "#e5001a",
              border: "none",
              cursor: "pointer",
            }}
          >
            Ver más <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
