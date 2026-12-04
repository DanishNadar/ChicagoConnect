import type { NetworkingEvent } from "@/lib/types";

export type ExcludedEvent = { title: string; startDate: Date; sourceName: string; reason: string };

// Listings that are not attendable events (deadlines, closures, employer-only tickets)
const notAnEvent = /\b(application deadline|deadline:|registration closes|submissions? due|(employer|sponsor|exhibitor|vendor) (ticket|registration)|cancell?ed|postponed)\b/i;

// Recreation in the title is never a professional event
const recreational = /\b(gaming|gamers?|video ?games?|board ?games?|game night|esports?|lan party|trivia|bingo|poker|karaoke|cosplay|anime|dungeons|d&d|tabletop rpg|bar crawl|pub crawl|concert|live music|comedy|stand-?up|open mic|movie night|film screening|watch party|paint (and|&|n) sip|speed dating|singles|yoga|run club|5k|fitness|dance party|rave|drag (show|brunch))\b/i;

// Casual formats that only count when they explicitly promise professional networking
const casual = /\b(party|parties|holiday|celebration|celebrate|social(?! (impact|media|enterprise|innovation|good))|happy hour|brunch|greetings|potluck|gala|cocktails?|drinks|hangout|games?)\b/i;
const explicitNetworking = /\b(network(ing)?|professionals?|founders?|investors?|entrepreneurs?|career|recruit(ing|ers?)?|hiring|pitch(es)?|industry leaders|executives?|business owners|conference|summit|workshop|panel|forum)\b/i;

// At least one of these must appear for an event to count as professional
const professional = /\b(network(ing)?|professionals?|career|recruit(ing|ers?)?|hiring|jobs?|business(es)?|startups?|founders?|investors?|entrepreneur(s|ship)?|venture|pitch(es)?|industry|conference|summit|forum|symposium|expo|panel|workshop|seminar|lecture|roundtable|bootcamp|lab|hackathon|demo day|accelerator|incubator|leadership|executives?|association|chapter|members?|(annual|general|chapter|board) meeting|isaca|isc2|issa|owasp|infragard|aitp|ieee|acm|tech(nology)?|ai|artificial intelligence|machine learning|data|cyber|security|infosec|cloud|devops|software|engineering|developers?|product|design|quantum|biotech|healthtech|fintech|innovation)\b/i;

export function exclusionReason(event: NetworkingEvent): string | null {
  const title = event.title;
  const text = `${title} ${event.description ?? ""}`;
  if (notAnEvent.test(title)) return "Not an attendable event (deadline, cancelled, or employer-only)";
  const recreationalMatch = title.match(recreational);
  if (recreationalMatch) return `Gaming / entertainment (“${recreationalMatch[0]}”)`;
  const casualMatch = title.match(casual);
  if (casualMatch && !explicitNetworking.test(text)) return `Casual / social only (“${casualMatch[0]}”)`;
  if (!professional.test(text) && event.categories.every(category => category === "Other")) return "No professional or networking focus";
  return null;
}

export function filterProfessionalEvents(events: NetworkingEvent[]) {
  const kept: NetworkingEvent[] = [];
  const excluded: ExcludedEvent[] = [];
  for (const event of events) {
    const reason = exclusionReason(event);
    if (reason) excluded.push({ title: event.title, startDate: event.startDate, sourceName: event.sourceName, reason });
    else kept.push(event);
  }
  kept.sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
  return { kept, excluded };
}
