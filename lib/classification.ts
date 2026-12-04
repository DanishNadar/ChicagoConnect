import type { Category } from "@/lib/types";
const rules: Array<[Category, RegExp]> = [
  ["AI / Machine Learning", /\b(ai|artificial intelligence|machine learning|llms?|data science|generative|ai agents?)\b/i],
  ["Cloud / DevOps", /\b(cloud|aws|azure|gcp|devops|kubernetes|platform engineering)\b/i],
  ["Software Engineering", /\b(software|developers?|engineering|engineers?|coding|typescript|web|hackathons?)\b/i],
  ["Cybersecurity", /\b(cyber\w*|security|infosec|hacking|privacy|data breach(es)?)\b/i],
  ["Robotics", /\b(robot\w*|autonomous|drones?)\b/i],
  ["Startups", /\b(startups?|founders?|incubators?|accelerators?|pitch(es)?)\b/i],
  ["Entrepreneurship", /\b(entrepreneur\w*|small business(es)?|business owners?)\b/i],
  ["Career / Recruiting", /\b(careers?|recruit\w*|job fairs?|hiring|resumes?)\b/i],
  ["Finance / Venture Capital", /\b(venture|vcs?|investors?|fundraising|finance|fintech|valuation)\b/i],
  ["Academic / Research", /\b(university|research|lectures?|colloquium|seminars?)\b/i],
  ["Business Networking", /\b(network(ing)?|mixers?|meet ?ups?|connect|professionals?|industry)\b/i],
];
export function classify(text: string): Category[] { const found = rules.filter(([,r]) => r.test(text)).map(([c]) => c); return found.length ? found : ["Other"]; }
export function scoreEvent(input: { title: string; description: string | null; categories: string[]; isFree: boolean | null; organizer: string | null; startDate: Date }) { const text = `${input.title} ${input.description ?? ""}`; const network = /network|mixer|meet|career|recruit|founder|investor|pitch|professional/i.test(text) ? 25 : 8; const technical = input.categories.some(c => ["AI / Machine Learning","Cloud / DevOps","Software Engineering","Cybersecurity","Robotics"].includes(c)) ? 30 : 12; const quality = (input.description ? 10 : 3) + (input.organizer ? 10 : 2); const days = Math.max(0, (input.startDate.getTime() - Date.now()) / 864e5); const recency = Math.max(0, 15 - Math.min(15, days / 4)); const access = (input.isFree ? 7 : 3) + 3; return Math.min(100, Math.round(network + technical + quality + recency + access)); }
