import { describe, expect, it } from "vitest";
import { classify } from "@/lib/classification";
import { exclusionReason } from "@/lib/filtering";
import { cleanText } from "@/lib/normalization";
import type { NetworkingEvent } from "@/lib/types";

function makeEvent(title: string, description: string | null = null): NetworkingEvent {
  return { canonicalKey: title, title, description, organizer: null, startDate: new Date(Date.now() + 864e5), endDate: null, timezone: "America/Chicago", venueName: null, streetAddress: null, neighborhood: null, city: "Chicago", state: "IL", latitude: null, longitude: null, categories: classify(`${title} ${description ?? ""}`), tags: [], isFree: null, priceMin: null, priceMax: null, currency: null, registrationUrl: "https://example.com", sourceUrl: "https://example.com", sourceName: "Test", imageUrl: null, relevanceScore: 50, status: "active", extractionConfidence: 90, sourceId: "test" };
}

describe("professional event filtering", () => {
  it.each([
    "Chicago AI & Tech Industry Professionals Networking Event",
    "Startup Holiday Mixer: Celebrate with Chicago's Founders and Investors",
    "Chicago Women in Business Social Networking Event",
    "Camp IT: Data Breaches: Defense and Response",
    "Chicago Quantum Summit",
    "ISACA Annual General Meeting",
    "Social Impact Summit",
  ])("keeps %s", title => expect(exclusionReason(makeEvent(title))).toBeNull());

  it.each([
    "Application Deadline: Global New Venture Challenge (GNVC)",
    "HackerX - Chicago (AI) - Employer Ticket - 1/14",
    "Tech The Halls Holiday Party",
    "Chicago Cyber Community Holiday Party",
    "Retro Gaming Night",
    "Tech Trivia at the Pub",
    "Board Game Social",
    "Saturday Brunch Hangout",
  ])("drops %s", title => expect(exclusionReason(makeEvent(title))).not.toBeNull());

  it("keeps a casual title when the description promises professional networking", () => {
    expect(exclusionReason(makeEvent("Holiday Greetings!", "An evening of networking with Chicago entrepreneurs and professionals."))).toBeNull();
  });

  it("matches plural and -ing forms when classifying", () => {
    expect(classify("Chicago Entrepreneurs Networking Night")).toEqual(expect.arrayContaining(["Entrepreneurship", "Business Networking"]));
  });

  it("decodes HTML entities in cleaned text", () => expect(cleanText("AI &amp; Tech &#8212; Chicago")).toBe("AI & Tech — Chicago"));
});
