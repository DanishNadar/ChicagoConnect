"use client";
import { RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
export function RefreshEvents(){const router=useRouter(),[loading,setLoading]=useState(false),[message,setMessage]=useState<string|null>(null);async function refresh(){setLoading(true);setMessage(null);const response=await fetch("/api/events/refresh",{method:"POST"});const body=await response.json();setLoading(false);if(!response.ok){setMessage(body.error);return}setMessage(`Updated ${body.data.events} events`);router.refresh()}return <span style={{display:"inline-flex",gap:8,alignItems:"center"}}><button className="button secondary" type="button" disabled={loading} onClick={refresh}><RefreshCw size={15} style={{verticalAlign:"-2px",marginRight:6}}/>{loading?"Scanning…":"Refresh live events"}</button>{message&&<small className="muted">{message}</small>}</span>}
