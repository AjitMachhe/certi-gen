components/Certificate.tsx"use client";

import { CertData } from "@/lib/types";

interface CertificateProps {
  data: CertData;
  recipientName?: string;
}

export default function Certificate({ data, recipientName = "Recipient Name" }: CertificateProps) {
  if (data.template === "custom") {
    return <CustomCertificate data={data} recipientName={recipientName} />;
  }
  if (data.template === "management") {
    return <ManagementCertificate data={data} recipientName={recipientName} />;
  }
  return <WorkshopCertificate data={data} recipientName={recipientName} />;
}

// function WorkshopCertificate({ data, recipientName }: CertificateProps) {
//   return (
//     <div className="cert-page workshop-bg" style={{ fontFamily: data.fontFamily, fontSize: `${data.fontSize}px` }}>
//       <div className="cert-container workshop-template">
//         {/* Corner Geometric Shapes */}
//         <div className="corner-shape top-left"></div>
//         <div className="corner-shape top-right"></div>
//         <div className="corner-shape bottom-left"></div>
//         <div className="corner-shape bottom-right"></div>

//         {/* Top Ribbon */}
//         <div className="ribbon ribbon-top">
//           <div className="ribbon-navy"></div>
//           <div className="ribbon-gold-line"></div>
//           <div className="ribbon-gold-line thin"></div>
//         </div>

//         {/* Main Content */}
//         <div className="cert-content">
//           {/* Header */}
//           <div className="cert-header">
//             {data.logoUrl && (
//               <img src={data.logoUrl} alt="Logo" className="cert-logo" />
//             )}
//             <div className="uni-name" style={{ color: data.accent }}>{data.uniWordmark}</div>
//             <div className="uni-line2">{data.uniLine2}</div>
//             <div className="uni-line3">{data.uniLine3}</div>
//             <div className="uni-line4">{data.uniLine4}</div>
//             <div className="uni-line5">{data.uniLine5}</div>
//             <div className="tagline">{data.tagline}</div>
//           </div>

//           {/* School Name */}
//           <div className="school-name">{data.school}</div>

//           {/* Title */}
//           <div className="cert-title-section">
//             <h1 className="cert-title" style={{ color: data.accent }}>{data.certTitle}</h1>
//             <div className="cert-subtitle">{data.certSubtitle}</div>
//           </div>

//           {/* Recipient */}
//           <div className="recipient-section">
//             <div className="lead-line">{data.leadLine}</div>
//             <div className="recipient-name">{recipientName}</div>
//             <div className="body-text">{data.bodyText}</div>
//           </div>

//           {/* Footer */}
//           <div className="cert-footer">
//             <div className="date-place">
//               <div className="date-block">
//                 <span className="label">{data.dateLabel}:</span>
//                 <span className="value">{data.date}</span>
//               </div>
//               <div className="place-block">
//                 <span className="label">{data.placeLabel}:</span>
//                 <span className="value">{data.place}</span>
//               </div>
//             </div>
//             <div className="signatures">
//               <div className="signature">
//                 <div className="sig-line"></div>
//                 <div className="sig-name">{data.sigLeft}</div>
//               </div>
//               <div className="signature">
//                 <div className="sig-line"></div>
//                 <div className="sig-name">{data.sigRight}</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Ribbon */}
//         <div className="ribbon ribbon-bottom">
//           <div className="ribbon-gold-line thin"></div>
//           <div className="ribbon-gold-line"></div>
//           <div className="ribbon-navy"></div>
//         </div>
//       </div>
//     </div>
//   );
// }
function WorkshopCertificate({ data, recipientName }: CertificateProps) {
  return (
    <div className="cert-page workshop-bg" style={{ fontFamily: data.fontFamily, fontSize: `${data.fontSize}px` }}>
      <div className="cert-container workshop-template">
        {/* Corner Geometric Shapes */}
        <div className="corner-shape top-left"></div>
        <div className="corner-shape top-right"></div>
        <div className="corner-shape bottom-left"></div>
        <div className="corner-shape bottom-right"></div>

        {/* Top Ribbon */}
        <div className="ribbon ribbon-top">
          <div className="ribbon-navy"></div>
          <div className="ribbon-gold-thick"></div>
          <div className="ribbon-gold-thin"></div>
        </div>

        {/* Main Content */}
        <div className="cert-content">
          {/* Header */}
          <div className="cert-header">
            {data.logoUrl && (
              <img src={data.logoUrl} alt="Logo" className="cert-logo" />
            )}
            <div className="uni-name" style={{ color: data.accent }}>{data.uniWordmark}</div>
            <div className="uni-line2">{data.uniLine2}</div>
            <div className="uni-line3">{data.uniLine3}</div>
            <div className="uni-line4">{data.uniLine4}</div>
            <div className="uni-line5">{data.uniLine5}</div>
            <div className="tagline">{data.tagline}</div>
          </div>

          {/* School Name */}
          <div className="school-name">{data.school}</div>

          {/* Title */}
          <div className="cert-title-section">
            <h1 className="cert-title" style={{ color: data.accent }}>{data.certTitle}</h1>
            <div className="cert-subtitle">{data.certSubtitle}</div>
          </div>

          {/* Recipient */}
          <div className="recipient-section">
            <div className="lead-line">{data.leadLine}</div>
            <div className="recipient-name">{recipientName}</div>
            <div className="body-text">{data.bodyText}</div>
          </div>

          {/* Footer */}
          <div className="cert-footer">
            <div className="date-place">
              <div className="date-block">
                <span className="label">{data.dateLabel}:</span>
                <span className="value">{data.date}</span>
              </div>
              <div className="place-block">
                <span className="label">{data.placeLabel}:</span>
                <span className="value">{data.place}</span>
              </div>
            </div>
            <div className="signatures">
              <div className="signature">
                <div className="sig-line"></div>
                <div className="sig-name">{data.sigLeft}</div>
              </div>
              <div className="signature">
                <div className="sig-line"></div>
                <div className="sig-name">{data.sigRight}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Ribbon */}
        <div className="ribbon ribbon-bottom">
          <div className="ribbon-gold-thin"></div>
          <div className="ribbon-gold-thick"></div>
          <div className="ribbon-navy"></div>
        </div>
      </div>
    </div>
  );
}
function ManagementCertificate({ data, recipientName }: CertificateProps) {
  return (
    <div className="cert-page" style={{ fontFamily: data.fontFamily, fontSize: `${data.fontSize}px` }}>
      <div className="cert-container management-template">
        {/* Geometric Corners */}
        <div className="corner-wedge top-left" style={{ backgroundColor: data.accent }}></div>
        <div className="corner-wedge top-right" style={{ backgroundColor: data.accent }}></div>
        <div className="corner-wedge bottom-left" style={{ backgroundColor: data.accent }}></div>
        <div className="corner-wedge bottom-right" style={{ backgroundColor: data.accent }}></div>

        {/* Gold Frame */}
        <div className="gold-frame"></div>

        {/* Content */}
        <div className="cert-content">
          <div className="cert-header">
            {data.logoUrl && (
              <img src={data.logoUrl} alt="Logo" className="cert-logo" />
            )}
            <div className="uni-name" style={{ color: data.accent }}>{data.uniWordmark}</div>
            <div className="uni-line2">{data.uniLine2}</div>
            <div className="uni-line3">{data.uniLine3}</div>
            <div className="uni-line4">{data.uniLine4}</div>
            <div className="uni-line5">{data.uniLine5}</div>
            <div className="school-name">{data.school}</div>
          </div>

          <div className="gold-divider">
            <div className="diamond"></div>
          </div>

          <div className="cert-title-section">
            <h1 className="cert-title" style={{ color: data.accent }}>{data.certTitle}</h1>
            <div className="cert-subtitle">{data.certSubtitle}</div>
          </div>

          <div className="program-section">
            <div className="program-title">{data.programTitle}</div>
            <div className="program-sub">{data.programSub}</div>
          </div>

          <div className="recipient-section">
            <div className="lead-line">{data.leadLine}</div>
            <div className="recipient-name dotted">{recipientName}</div>
            <div className="participation-line">{data.participationLine}</div>
          </div>

          <div className="cert-footer">
            <div className="date-place">
              <div className="date-block">
                <span className="label">{data.dateLabel}:</span>
                <span className="value">{data.date}</span>
              </div>
              <div className="place-block">
                <span className="label">{data.placeLabel}:</span>
                <span className="value">{data.place}</span>
              </div>
            </div>
            <div className="signatures three-sigs">
              <div className="signature">
                <div className="sig-line"></div>
                <div className="sig-name">{data.sig1Name}</div>
                <div className="sig-role">{data.sig1Role}</div>
              </div>
              <div className="signature">
                <div className="sig-line"></div>
                <div className="sig-name">{data.sig2Name}</div>
                <div className="sig-role">{data.sig2Role}</div>
              </div>
              <div className="signature">
                <div className="sig-line"></div>
                <div className="sig-name">{data.sig3Name}</div>
                <div className="sig-role">{data.sig3Role}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CustomCertificate({ data, recipientName }: CertificateProps) {
  const sigs = [
    { name: data.sig1Name, role: data.sig1Role },
    { name: data.sig2Name, role: data.sig2Role },
    { name: data.sig3Name, role: data.sig3Role },
  ].slice(0, data.sigCount || 2);
  const bg = data.bgStyle === "stripes"
    ? "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.02) 10px, rgba(0,0,0,0.02) 12px), white"
    : data.bgStyle === "tint" ? "#fdf8ec" : "white";
  const corner = (pos: React.CSSProperties, clip: string) => (
    <div style={{ position: "absolute", width: "42mm", height: "42mm", background: data.accent, clipPath: clip, zIndex: 1, ...pos }} />
  );
  return (
    <div className="cert-page" style={{ fontFamily: data.fontFamily, fontSize: `${data.fontSize}px`, background: bg }}>
      <div className="cert-container">
        {data.borderStyle === "gold" && (
          <div style={{ position: "absolute", top: "8mm", left: "8mm", right: "8mm", bottom: "8mm", border: `2px solid ${data.accent2}`, outline: `1px solid ${data.accent2}`, outlineOffset: "2mm", pointerEvents: "none", zIndex: 2 }} />
        )}
        {data.borderStyle === "corner" && (<>
          {corner({ top: 0, left: 0 }, "polygon(0 0, 100% 0, 0 100%)")}
          {corner({ top: 0, right: 0 }, "polygon(100% 0, 100% 100%, 0 0)")}
          {corner({ bottom: 0, left: 0 }, "polygon(0 100%, 100% 100%, 0 0)")}
          {corner({ bottom: 0, right: 0 }, "polygon(100% 100%, 0 100%, 100% 0)")}
        </>)}
        {data.borderStyle === "ribbon" && (
          <div style={{ height: "14mm", background: data.accent, borderBottom: `3mm solid ${data.accent2}`, flexShrink: 0 }} />
        )}
        <div className="cert-content">
          <div className="cert-header" style={{ width: "100%", textAlign: (data.logoAlign as any) || "center" }}>
            {data.logoUrl && <img src={data.logoUrl} alt="Logo" style={{ height: `${data.logoSize || 20}mm`, width: "auto", display: "inline-block", marginBottom: "2mm" }} />}
            <div className="uni-name" style={{ color: data.accent, textAlign: "center" }}>{data.uniWordmark}</div>
            <div className="uni-line2" style={{ textAlign: "center" }}>{data.uniLine2}</div>
            <div className="uni-line3" style={{ textAlign: "center" }}>{data.uniLine3}</div>
            <div className="uni-line4" style={{ textAlign: "center" }}>{data.uniLine4}</div>
            <div className="uni-line5" style={{ textAlign: "center" }}>{data.uniLine5}</div>
            <div className="tagline" style={{ color: data.accent2, textAlign: "center" }}>{data.tagline}</div>
          </div>
          <div className="school-name">{data.school}</div>
          <div className="cert-title-section">
            <h1 className="cert-title" style={{ color: data.accent, fontSize: `${3.2 * ((data.titleScale || 100) / 100)}em` }}>{data.certTitle}</h1>
            <div className="cert-subtitle">{data.certSubtitle}</div>
          </div>
          <div className="recipient-section">
            <div className="lead-line">{data.leadLine}</div>
            <div className="recipient-name" style={{ color: data.accent }}>{recipientName}</div>
            <div className="body-text">{data.bodyText}</div>
          </div>
          <div className="cert-footer">
            <div className="date-place">
              <div className="date-block"><span className="label">{data.dateLabel}:</span><span className="value">{data.date}</span></div>
              <div className="place-block"><span className="label">{data.placeLabel}:</span><span className="value">{data.place}</span></div>
            </div>
            <div className="signatures" style={{ gap: sigs.length > 2 ? "15mm" : "30mm" }}>
              {sigs.map((s, i) => (
                <div className="signature" key={i}>
                  <div className="sig-line"></div>
                  <div className="sig-name">{s.name}</div>
                  <div className="sig-role">{s.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {data.borderStyle === "ribbon" && (
          <div style={{ height: "14mm", background: data.accent, borderTop: `3mm solid ${data.accent2}`, flexShrink: 0, marginTop: "auto" }} />
        )}
      </div>
    </div>
  );
}
