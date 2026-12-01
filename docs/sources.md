# Source viability

| Source | Mechanism | Authentication | Status |
| --- | --- | --- | --- |
| Chicago InfoSec Events | Public Google Calendar ICS | None | Implemented; live feed URL is fetched at sync time |
| 47Hz Chicago Tech & Startup Events | Public ICS subscription feed | None | Implemented; public Chicago tech/startup calendar feed |
| DePaul University Events | Official public calendar JSON API | None | Implemented; relevant upcoming career, technology, business, and networking events |
| Ticketmaster Discovery API | Official JSON API | Free developer API key | Implemented, optional; 5,000 calls/day and 5 req/s documented by Ticketmaster |
| University of Chicago Events | Feed builder supports RSS, ICAL, JSON | None | Documented candidate; organizer/filter URL must be selected before enabling |
| Meetup | Official GraphQL API (`gql-ext`) | Meetup Pro OAuth/JWT access token + authorized Pro network | Implemented, optional; fetches configured network’s upcoming events |
| Eventbrite | Public event-search API discontinued | N/A | Not implemented |
| Luma | Organizer-specific/public pages vary | Varies | Not implemented |

The Chicago InfoSec calendar is the verified no-key integration. Its discovery window is 60 days. No adapter bypasses bot protection, authentication, or a site’s access restrictions.
