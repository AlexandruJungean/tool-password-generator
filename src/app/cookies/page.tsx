import type { Metadata } from "next";
import {
  LegalArticle,
  LegalDocument,
  LegalLink,
  LegalList,
  LegalTable,
  LegalTranslation,
} from "@/components/legal/LegalDocument";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Password Generator does not set first-party cookies or analytics storage.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalDocument
      path="/cookies"
      title="Cookie Policy"
      description="This policy explains cookies and similar technologies for Password Generator under GDPR and Romanian Law no. 506/2004."
    >
      <div lang="en" className="space-y-10">
        <LegalArticle id="en-who" title="1. Who we are">
          <p>
            This Cookie Policy is issued by {LEGAL.operatorLegalName} ({LEGAL.operatorPublicName})
            for {LEGAL.productName} at <LegalLink href={LEGAL.serviceUrl}>{LEGAL.serviceUrl}</LegalLink>.
            Contact: <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
          </p>
        </LegalArticle>

        <LegalArticle id="en-sets" title="2. Cookies this Service sets">
          <LegalTable
            caption="Cookie inventory for Password Generator application code"
            headers={["Name", "Type", "Purpose", "Duration", "Consent"]}
            rows={[
              [
                "None",
                "—",
                "The published application does not call document.cookie and does not set a first-party cookie.",
                "—",
                "Not applicable",
              ],
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-similar" title="3. Similar technologies">
          <LegalTable
            caption="Storage and similar technologies in application code"
            headers={["Technology", "Used by this Service?", "Detail"]}
            rows={[
              ["localStorage", "No", "Not written by the generator or the legal pages."],
              ["sessionStorage", "No", "Not written by the generator or the legal pages."],
              ["IndexedDB", "No", "Not used."],
              ["Service worker cache", "No", "The Service does not register a service worker."],
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-banner" title="4. Why there is no consent banner">
          <p>
            A banner is required when non-essential cookies or similar identifiers are used. This
            Service does not use those identifiers. Policy choices and the current secret stay in
            memory for the page session only.
          </p>
        </LegalArticle>

        <LegalArticle id="en-third" title="5. Third parties">
          <LegalList
            items={[
              `${LEGAL.hostName} delivers the static artifact and processes connection logs.`,
              "Google may crawl public pages as an independent search operator.",
              `${LEGAL.hibpName} receives a five-character SHA-1 prefix only if you click Check known breaches. That request is not a cookie on this origin.`,
              "alexjungean.com is a different site if you follow the portfolio or Other tools links.",
            ]}
          />
        </LegalArticle>
      </div>

      <LegalTranslation title="Politica de cookie-uri">
        <LegalArticle id="ro-sets" title="1. Cookie-uri">
          <p>
            Aplicația nu setează cookie-uri first-party și nu scrie localStorage, sessionStorage sau
            IndexedDB. Nu există banner de consimțământ, deoarece nu există cookie-uri neesențiale.
          </p>
        </LegalArticle>
      </LegalTranslation>
    </LegalDocument>
  );
}
