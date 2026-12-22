"use client";
import { CertData } from "@/lib/types";
interface CertificateProps { data: CertData; recipientName?: string; }
export default function Certificate({data,recipientName="Recipient Name"}:CertificateProps){
 return data.template==="management" ? <ManagementCertificate data={data} recipientName={recipientName}/> : <WorkshopCertificate data={data} recipientName={recipientName}/>;
}
function Header({data}:{data:CertData}){
 return <div className="cert-header">{data.logoUrl && <img src={data.logoUrl} alt="Logo" className="cert-logo"/>}
 <div className="wordmark"><div className="wm1" style={{color:data.accent}}>{data.uniWordmark}</div><div className="wm2">{data.uniLine2}</div><div className="wm3">{data.uniLine3}</div><div className="wm4">— {data.uniLine4} —</div><div className="wm5">{data.uniLine5}</div><div className="tagline">{data.tagline}</div></div></div>;
}
function WorkshopCertificate({data,recipientName}:CertificateProps){
 return <div className="cert-page">
 <svg className="cert-bg" viewBox="0 0 1123 794" preserveAspectRatio="none"><rect width="1123" height="794" fill="#fff"/><rect width="1123" height="34" fill="#17365d"/><rect y="34" width="1123" height="7" fill="#d4af37"/><rect y="45" width="1123" height="3" fill="#d4af37"/><rect y="746" width="1123" height="3" fill="#d4af37"/><rect y="753" width="1123" height="7" fill="#d4af37"/><rect y="760" width="1123" height="34" fill="#17365d"/><polygon points="0,48 150,48 0,150" fill="#17365d"/><polygon points="1123,48 973,48 1123,150" fill="#17365d"/><polygon points="0,746 150,746 0,644" fill="#17365d"/><polygon points="1123,746 973,746 1123,644" fill="#17365d"/></svg>
 <div className="cert-content workshop-content"><Header data={data}/><div className="school-name">{data.school}</div><div className="gold-divider"><span/></div>
 <h1 className="cert-title" style={{color:data.accent}}>{data.certTitle}</h1><div className="cert-subtitle">{data.certSubtitle}</div>
 <div className="lead-line">{data.leadLine}</div><div className="recipient-name">{recipientName}</div><p className="body-text">{data.bodyText}</p>
 <div className="cert-footer"><div className="date-place"><div><b>{data.dateLabel} :</b> {data.date}</div><div><b>{data.placeLabel} :</b> {data.place}</div></div>
 <div className="signatures"><div className="signature"><div className="sig-name">{data.sigLeft}</div></div><div className="signature"><div className="sig-name">{data.sigRight}</div></div></div></div></div></div>;
}
function ManagementCertificate({data,recipientName}:CertificateProps){
 return <div className="cert-page">
 <svg className="cert-bg" viewBox="0 0 1123 794" preserveAspectRatio="none"><rect width="1123" height="794" fill="#fff"/>
 <polygon points="0,0 300,0 0,230" fill="#1e3f7c"/><polygon points="150,0 230,0 0,310 0,230" fill="#f0c419"/>
 <polygon points="1123,0 1123,230 823,0" fill="#1e3f7c"/><polygon points="1123,150 1123,230 893,0 973,0" fill="#f0c419"/>
 <polygon points="0,794 0,564 300,794" fill="#1e3f7c"/><polygon points="0,644 0,564 230,794 150,794" fill="#f0c419"/>
 <polygon points="1123,794 823,794 1123,564" fill="#1e3f7c"/><polygon points="1123,644 1123,564 893,794 973,794" fill="#f0c419"/>
 <rect x="70" y="55" width="983" height="684" fill="#fff"/><rect x="42" y="30" width="1039" height="734" fill="none" stroke="#c59b27" strokeWidth="1.5"/></svg>
 <div className="cert-content management-content"><Header data={data}/><div className="school-name">{data.school}</div><div className="gold-divider"><span/></div>
 <h1 className="cert-title" style={{color:data.accent}}>{data.certTitle}</h1><div className="cert-subtitle">{data.certSubtitle}</div>
 <div className="program-title">{data.programTitle}</div><div className="program-sub">{data.programSub}</div>
 <div className="lead-line">{data.leadLine}</div><div className="recipient-name dotted">{recipientName}</div><p className="body-text">{data.participationLine}</p>
 <div className="date-place left"><div><b>{data.dateLabel} :</b> {data.date}</div><div><b>{data.placeLabel} :</b> {data.place}</div></div>
 <div className="signatures three">
 <div className="signature"><div className="sig-name">{data.sig1Name}</div><div className="sig-role">{data.sig1Role}</div></div>
 <div className="signature"><div className="sig-name">{data.sig2Name}</div><div className="sig-role">{data.sig2Role}</div></div>
 <div className="signature"><div className="sig-name">{data.sig3Name}</div><div className="sig-role">{data.sig3Role}</div></div>
 </div></div></div>;
}
//https://github.com/AjitMachhe/certi-gen.git
