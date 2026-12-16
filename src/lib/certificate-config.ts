// Details printed on every certificate. Edit here; no other code changes needed.

export const COMPANY = {
  legalName: "The Coding Science Private Limited",
  /** Corporate Identification Number. Leave the env var empty to hide the line. */
  cin: process.env.CERT_COMPANY_CIN?.trim() || "",
  /** Udyam (MSME) registration number. Leave the env var empty to hide it. */
  udyam: process.env.CERT_UDYAM_NUMBER?.trim() || "",
};

export type Signatory = {
  name: string;
  title: string;
  /**
   * Transparent PNG of the real signature in assets/certificate/signatures/.
   * If the file is missing, the certificate shows a blank signature line.
   */
  signature: string;
};

// Left to right. The seal sits between the first and second signatory.
export const SIGNATORIES: Signatory[] = [
  { name: "Er. Aaqib Rashid", title: "Chief Executive Officer", signature: "ceo.png" },
  { name: "Aamir Hameed Mir", title: "Chief Operating Officer", signature: "coo.png" },
  { name: "Muzamil Aslam", title: "Managing Director", signature: "md.png" },
];
