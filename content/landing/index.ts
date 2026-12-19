import type { Locale } from "@/lib/i18n";
import type { LandingId } from "@/lib/landings";
import { belgiumFR, type Landing } from "./fr";
import { belgiumNL } from "./nl";

export type { Landing } from "./fr";

const dict: Record<LandingId, Partial<Record<Locale, Landing>>> = {
  belgium: { fr: belgiumFR, nl: belgiumNL },
};

export function getLanding(id: LandingId, lang: Locale): Landing | undefined {
  return dict[id][lang];
}
