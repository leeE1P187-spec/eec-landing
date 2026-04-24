type IconName =
  | "driveway"
  | "patio"
  | "decking"
  | "grass"
  | "roof"
  | "gutter"
  | "render"
  | "whatsapp"
  | "building"
  | "star"
  | "shield"
  | "check"
  | "arrow";

export default function Icon({ name, size = 28 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.25,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "driveway":
      return (
        <svg {...common}>
          <path d="M4 28 L12 4 L20 4 L28 28 Z" />
          <path d="M8 16 L24 16" />
          <path d="M10 10 L22 10" />
          <path d="M6 22 L26 22" />
        </svg>
      );
    case "patio":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="10" height="10" />
          <rect x="18" y="4" width="10" height="10" />
          <rect x="4" y="18" width="10" height="10" />
          <rect x="18" y="18" width="10" height="10" />
        </svg>
      );
    case "decking":
      return (
        <svg {...common}>
          <path d="M3 8 L29 8" />
          <path d="M3 14 L29 14" />
          <path d="M3 20 L29 20" />
          <path d="M3 26 L29 26" />
          <path d="M9 4 L9 28" />
          <path d="M23 4 L23 28" />
        </svg>
      );
    case "grass":
      return (
        <svg {...common}>
          <path d="M4 28 L4 18 L7 22 L10 14 L13 22 L16 12 L19 22 L22 14 L25 22 L28 18 L28 28 Z" />
        </svg>
      );
    case "roof":
      return (
        <svg {...common}>
          <path d="M4 16 L16 5 L28 16" />
          <path d="M7 16 L7 27 L25 27 L25 16" />
          <path d="M13 27 L13 20 L19 20 L19 27" />
        </svg>
      );
    case "gutter":
      return (
        <svg {...common}>
          <path d="M3 10 L29 10 L29 14 L3 14 Z" />
          <path d="M8 14 L8 22" />
          <path d="M8 22 A3 3 0 0 1 5 25" />
          <circle cx="22" cy="22" r="3" />
          <path d="M22 22 L22 19" />
        </svg>
      );
    case "render":
      return (
        <svg {...common}>
          <rect x="5" y="4" width="22" height="24" />
          <path d="M5 12 L27 12" />
          <path d="M5 20 L27 20" />
          <path d="M13 4 L13 12" />
          <path d="M19 12 L19 20" />
          <path d="M11 20 L11 28" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...common}>
          <path d="M16 3 A13 13 0 0 1 29 16 A13 13 0 0 1 16 29 C13.7 29 11.5 28.4 9.6 27.4 L4 29 L5.7 23.5 C4.6 21.3 4 18.7 4 16 A13 13 0 0 1 16 3 Z" />
          <path d="M11 11 C11 11 12 14 14 17 C16 20 19 21 19 21 L21 19 L19 17 L18 18 C18 18 16 17 15 15 C14 14 14 12 14 12 L15 11 L13 9 L11 11 Z" />
        </svg>
      );
    case "building":
      return (
        <svg {...common}>
          <rect x="5" y="4" width="14" height="24" />
          <rect x="19" y="12" width="8" height="16" />
          <path d="M8 9 L10 9" />
          <path d="M14 9 L16 9" />
          <path d="M8 15 L10 15" />
          <path d="M14 15 L16 15" />
          <path d="M8 21 L10 21" />
          <path d="M14 21 L16 21" />
          <path d="M22 16 L24 16" />
          <path d="M22 21 L24 21" />
        </svg>
      );
    case "star":
      return (
        <svg {...common}>
          <path d="M16 3 L19.5 12 L29 12.5 L21.5 18.5 L24 28 L16 22.5 L8 28 L10.5 18.5 L3 12.5 L12.5 12 Z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M16 3 L27 7 L27 17 C27 23 22 27 16 29 C10 27 5 23 5 17 L5 7 Z" />
          <path d="M11 16 L15 20 L22 12" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="12" />
          <path d="M11 16 L15 20 L22 12" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common}>
          <path d="M6 16 L26 16" />
          <path d="M20 10 L26 16 L20 22" />
        </svg>
      );
  }
}
