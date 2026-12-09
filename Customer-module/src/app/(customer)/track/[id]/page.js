"use client";
import {useEffect,useState} from "react";
import {useParams} from "next/navigation";
import {customerApi} from "@/lib/api";
export default function TrackBooking(){
 const {id}=useParams();const [data,setData]=useState(null),[location,setLocation]=useState(null),[error,setError]=useState("");
 useEffect(()=>{if(!id||id==="current")return;let active=true;
  const load=async()=>{try{const r=await customerApi.order(id);if(active)setData(r.data);if(r.data?.status==="IN_TRANSIT"){const t=await customerApi.tracking(id);if(active)setLocation(t.data);}}catch(e){if(active)setError(e.message);}};
  load();const timer=setInterval(load,15000);return()=>{active=false;clearInterval(timer);};
 },[id]);
 return <><div className="page-head"><div><div className="eyebrow">SHIPMENT TRACKING</div><h1>Track booking</h1><p className="muted">Booking status and latest GPS update.</p></div></div><div className="card">{data?<><div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10}}><div><div className="muted">Booking reference</div><h2>{data.booking_number||id}</h2></div><span className="status">{data.status}</span></div><div className="timeline">{(data.status_history||[]).map((x,i)=><div className="timeline-item" key={i}><b>{x.status}</b><div className="muted">{x.created_at?new Date(x.created_at).toLocaleString():""}</div><small>{x.description||"Booking status updated"}</small></div>)}</div>{data.status==="IN_TRANSIT"&&<section style={{marginTop:24,padding:16,border:"1px solid var(--line)",borderRadius:12}}><h3>Live location</h3>{location?.latitude!=null?<><p className="muted">Latest GPS coordinates · {location.recorded_at?new Date(location.recorded_at).toLocaleString():"Just updated"}</p><p>Latitude: {location.latitude} · Longitude: {location.longitude}</p><a target="_blank" rel="noreferrer" href={`https://www.google.com/maps?q=${location.latitude},${location.longitude}`}>View on Google Maps ↗</a></>:<p className="muted">Waiting for the transporter to share GPS location.</p>}</section>}</>:<div className="empty">{id==="current"?"Open a booking from My Orders to track it.":error||"Loading tracking details…"}</div>}</div></>;
}