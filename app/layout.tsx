import type { Metadata } from "next"; import "./styles.css";
export const metadata:Metadata={title:"SafeChild AI Backend",description:"SafeChild AI REST API"}; export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
