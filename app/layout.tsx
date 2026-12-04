import "./globals.css";
export const metadata = { title:"Chicago Connect · Event export", description:"Extract upcoming Chicago networking events to Excel" };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body><header className="shell"><nav className="nav"><span className="brand">Chicago <i>Connect</i></span></nav></header>{children}</body></html>; }
