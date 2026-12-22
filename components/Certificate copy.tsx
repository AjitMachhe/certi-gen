"use client";

import { CertData } from "@/lib/types";

interface CertificateProps {
  data: CertData;
  recipientName?: string;
}

export default function Certificate({ data, recipientName = "Recipient Name" }: CertificateProps) {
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
// function ManagementCertificate({ data, recipientName }: CertificateProps) {
//   return (
//     <div className="cert-page" style={{ fontFamily: data.fontFamily, fontSize: `${data.fontSize}px` }}>
//       <div className="cert-container management-template">
//         {/* Geometric Corners */}
//         <div className="corner-wedge top-left" style={{ backgroundColor: data.accent }}></div>
//         <div className="corner-wedge top-right" style={{ backgroundColor: data.accent }}></div>
//         <div className="corner-wedge bottom-left" style={{ backgroundColor: data.accent }}></div>
//         <div className="corner-wedge bottom-right" style={{ backgroundColor: data.accent }}></div>

//         {/* Gold Frame */}
//         <div className="gold-frame"></div>

//         {/* Content */}
//         <div className="cert-content">
//           <div className="cert-header">
//             {data.logoUrl && (
//               <img src={data.logoUrl} alt="Logo" className="cert-logo" />
//             )}
//             <div className="uni-name" style={{ color: data.accent }}>{data.uniWordmark}</div>
//             <div className="uni-line2">{data.uniLine2}</div>
//             <div className="uni-line3">{data.uniLine3}</div>
//             <div className="uni-line4">{data.uniLine4}</div>
//             <div className="uni-line5">{data.uniLine5}</div>
//             <div className="school-name">{data.school}</div>
//           </div>

//           <div className="gold-divider">
//             <div className="diamond"></div>
//           </div>

//           <div className="cert-title-section">
//             <h1 className="cert-title" style={{ color: data.accent }}>{data.certTitle}</h1>
//             <div className="cert-subtitle">{data.certSubtitle}</div>
//           </div>

//           <div className="program-section">
//             <div className="program-title">{data.programTitle}</div>
//             <div className="program-sub">{data.programSub}</div>
//           </div>

//           <div className="recipient-section">
//             <div className="lead-line">{data.leadLine}</div>
//             <div className="recipient-name dotted">{recipientName}</div>
//             <div className="participation-line">{data.participationLine}</div>
//           </div>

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
//             <div className="signatures three-sigs">
//               <div className="signature">
//                 <div className="sig-line"></div>
//                 <div className="sig-name">{data.sig1Name}</div>
//                 <div className="sig-role">{data.sig1Role}</div>
//               </div>
//               <div className="signature">
//                 <div className="sig-line"></div>
//                 <div className="sig-name">{data.sig2Name}</div>
//                 <div className="sig-role">{data.sig2Role}</div>
//               </div>
//               <div className="signature">
//                 <div className="sig-line"></div>
//                 <div className="sig-name">{data.sig3Name}</div>
//                 <div className="sig-role">{data.sig3Role}</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
function ManagementCertificate({ data, recipientName }: CertificateProps) {
  return (
    <div
      className="cert-page management-bg"
      style={{ fontFamily: data.fontFamily, fontSize: `${data.fontSize}px` }}
    >
      {/* Exact SVG Frame matching screenshot */}
      <svg
        className="mgmt-svg-frame"
        viewBox="0 0 1123 794"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top-left dark navy wedge */}
        <polygon points="0,0 420,0 0,320" fill="#1e3f7c" />
        {/* Top-left yellow diagonal stripe */}
        <polygon points="210,0 330,0 0,430 0,310" fill="#f0c419" />

        {/* Top-right dark navy wedge */}
        <polygon points="1123,0 1123,240 760,0" fill="#1e3f7c" />
        {/* Top-right yellow stripe */}
        <polygon points="1123,140 1123,230 880,0 970,0" fill="#f0c419" />

        {/* Right-side vertical navy block (middle) */}
        <polygon points="1123,260 1123,550 1010,500 1010,310" fill="#1e3f7c" />
        {/* Right-side yellow slash */}
        <polygon points="1010,310 1030,310 1090,470 1070,470" fill="#f0c419" />

        {/* Bottom-left dark navy wedge */}
        <polygon points="0,794 0,490 310,794" fill="#1e3f7c" />
        {/* Bottom-left yellow stripe */}
        <polygon points="0,640 0,730 210,794 300,794" fill="#f0c419" />

        {/* Bottom-right dark navy wedge */}
        <polygon points="1123,794 700,794 1123,470" fill="#1e3f7c" />
        {/* Bottom-right yellow stripe */}
        <polygon points="1123,560 1123,650 910,794 820,794" fill="#f0c419" />

        {/* Inner thin gold border */}
        <rect
          x="26"
          y="24"
          width="1071"
          height="746"
          fill="none"
          stroke="#c59b27"
          strokeWidth="1.5"
        />
        {/* Inner white background panel */}
        <rect
          x="65"
          y="62"
          width="993"
          height="670"
          fill="#ffffff"
        />
      </svg>

      {/* Content positioned inside the white panel */}
      <div className="mgmt-content-wrapper">
        {/* Header centered */}
        <div className="mgmt-header">
          {data.logoUrl && (
            <img src={data.logoUrl} alt="Logo" className="mgmt-logo" />
          )}
          <div className="mgmt-wordmark">
            <div className="mgmt-wm1" style={{ color: data.accent }}>
              {data.uniWordmark}
            </div>
            <div className="mgmt-wm2">{data.uniLine2}</div>
            <div className="mgmt-wm3">{data.uniLine3}</div>
            <div className="mgmt-wm4">— {data.uniLine4} —</div>
            <div className="mgmt-wm5">{data.uniLine5}</div>
            <div className="mgmt-tagline">{data.tagline}</div>
          </div>
        </div>

        <div className="mgmt-school">{data.school}</div>

        {/* Gold divider with diamond */}
        <div className="mgmt-divider">
          <span className="mgmt-divider-line" />
          <span className="mgmt-diamond" />
          <span className="mgmt-divider-line" />
        </div>

        {/* CERTIFICATE */}
        <h1 className="mgmt-cert-title" style={{ color: data.accent }}>
          {data.certTitle}
        </h1>
        <div className="mgmt-cert-subtitle">{data.certSubtitle}</div>

        {/* Program */}
        <div className="mgmt-program-title">{data.programTitle}</div>
        <div className="mgmt-program-sub">{data.programSub}</div>

        {/* Awarded to */}
        <div className="mgmt-lead">{data.leadLine}</div>

        {/* Recipient dotted line */}
        <div className="mgmt-name-dotted">
          <span>{recipientName}</span>
        </div>

        {/* Participation text */}
        <div className="mgmt-participation">{data.participationLine}</div>

        {/* Date / Place left */}
        <div className="mgmt-meta">
          <div>
            <strong>{data.dateLabel} :</strong> {data.date}
          </div>
          <div>
            <strong>{data.placeLabel} :</strong> {data.place}
          </div>
        </div>

        {/* 3 signatures */}
        <div className="mgmt-sigs">
          <div className="mgmt-sig">
            <div className="mgmt-sig-name">{data.sig1Name}</div>
            <div className="mgmt-sig-role">{data.sig1Role}</div>
          </div>
          <div className="mgmt-sig">
            <div className="mgmt-sig-name">{data.sig2Name}</div>
            <div className="mgmt-sig-role">{data.sig2Role}</div>
          </div>
          <div className="mgmt-sig">
            <div className="mgmt-sig-name">{data.sig3Name}</div>
            <div className="mgmt-sig-role">{data.sig3Role}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
