import { chicagoInfosecAdapter } from "@/lib/extraction/adapters/chicagoInfosec";
import { chicagoTechIcsAdapter } from "@/lib/extraction/adapters/chicagoTechIcs";
import { depaulAdapter } from "@/lib/extraction/adapters/depaul";
import { configuredJsonLdAdapters } from "@/lib/extraction/adapters/jsonLd";
import { meetupAdapter } from "@/lib/extraction/adapters/meetup";
import { ticketmasterAdapter } from "@/lib/extraction/adapters/ticketmaster";
export const adapters = [chicagoInfosecAdapter, chicagoTechIcsAdapter, depaulAdapter, ...configuredJsonLdAdapters(), ...(process.env.MEETUP_ACCESS_TOKEN && process.env.MEETUP_PRO_NETWORK_URLNAME ? [meetupAdapter] : []), ...(process.env.TICKETMASTER_API_KEY ? [ticketmasterAdapter] : [])];
