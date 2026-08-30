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
  title: "Legal Notice",
  description: "Operator identification for Password Generator under Romanian e-commerce rules.",
  alternates: { canonical: "/legal" },
};

export default function LegalNoticePage() {
  return (
    <LegalDocument
      path="/legal"
      title="Legal Notice"
      description="Identification of the service provider, hosting, intellectual property, and how to send a notice about the public pages."
    >
      <div lang="en" className="space-y-10">
        <LegalArticle id="en-provider" title="1. Service provider">
          <p>
            This notice is published to meet Article 5 of Directive 2000/31/EC and Article 4 of
            Romanian Law no. 365/2002 on electronic commerce.
          </p>
          <LegalTable
            caption="Identification of the provider"
            headers={["Item", "Information"]}
            rows={[
              ["Legal name", LEGAL.operatorLegalName],
              ["Public name", LEGAL.operatorPublicName],
              ["Product / trade name", LEGAL.productName],
              ["Legal form", "Natural person. No company is registered for this Service."],
              ["Country of establishment", LEGAL.operatorCountry],
              [
                "Email",
                <LegalLink key="email" href={`mailto:${LEGAL.contactEmail}`}>
                  {LEGAL.contactEmail}
                </LegalLink>,
              ],
              [
                "Service URL",
                <LegalLink key="service" href={LEGAL.serviceUrl}>
                  {LEGAL.serviceUrl}
                </LegalLink>,
              ],
              [
                "Default host URL",
                <LegalLink key="host" href={LEGAL.defaultHostUrl}>
                  {LEGAL.defaultHostUrl}
                </LegalLink>,
              ],
              [
                "Portfolio",
                <LegalLink key="portfolio" href={LEGAL.portfolioUrl}>
                  {LEGAL.portfolioUrl}
                </LegalLink>,
              ],
              ["Telephone", "Not published. Use email."],
              [
                "Trade register / CUI",
                "Not applicable. This Service is not offered by a registered company.",
              ],
              [
                "Supervisory authority for personal data",
                `${LEGAL.anspdcpName}, ${LEGAL.anspdcpAddress}, ${LEGAL.anspdcpEmail}, ${LEGAL.anspdcpUrl}`,
              ],
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-nature" title="2. Nature of the Service">
          <p>
            {LEGAL.productName} is a free browser-local password generator. There is no price,
            subscription, or paid contract attached to the public tool.
          </p>
        </LegalArticle>

        <LegalArticle id="en-hosting" title="3. Hosting">
          <p>
            The published static artifact is hosted by {LEGAL.hostName} at {LEGAL.serviceUrl} and{" "}
            {LEGAL.defaultHostUrl}. Privacy information:{" "}
            <LegalLink href={LEGAL.hostPrivacyUrl}>{LEGAL.hostPrivacyUrl}</LegalLink>.
          </p>
        </LegalArticle>

        <LegalArticle id="en-ip" title="4. Intellectual property">
          <p>
            © {new Date().getFullYear()} {LEGAL.operatorLegalName}. All rights reserved, except
            rights granted by third-party licences (including font licences).
          </p>
          <p>
            Passphrase mode uses the {LEGAL.effWordlistName} by the {LEGAL.effAttribution}, licensed
            under {LEGAL.effLicenseName}. Wordlist:{" "}
            <LegalLink href={LEGAL.effWordlistUrl}>{LEGAL.effWordlistUrl}</LegalLink>. Licence:{" "}
            <LegalLink href={LEGAL.effLicenseUrl}>{LEGAL.effLicenseUrl}</LegalLink>. Attribution
            page: <LegalLink href={LEGAL.effCopyrightUrl}>{LEGAL.effCopyrightUrl}</LegalLink>.
          </p>
        </LegalArticle>

        <LegalArticle id="en-notice" title="5. Notices">
          <p>
            The Service does not host user secrets. If you believe the public pages infringe your
            rights, write to{" "}
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
          </p>
        </LegalArticle>

        <LegalArticle id="en-related" title="6. Related documents">
          <LegalList
            items={[
              <LegalLink key="p" href="/privacy">
                Privacy Policy
              </LegalLink>,
              <LegalLink key="t" href="/terms">
                Terms of Use
              </LegalLink>,
              <LegalLink key="c" href="/cookies">
                Cookie Policy
              </LegalLink>,
            ]}
          />
        </LegalArticle>
      </div>

      <LegalTranslation title="Mențiuni legale">
        <LegalArticle id="ro-provider" title="1. Prestatorul">
          <p>
            Prestatorul este {LEGAL.operatorLegalName} ({LEGAL.operatorPublicName}), persoană fizică
            din România. Serviciu: {LEGAL.productName},{" "}
            <LegalLink href={LEGAL.serviceUrl}>{LEGAL.serviceUrl}</LegalLink>. URL implicit de
            hosting: <LegalLink href={LEGAL.defaultHostUrl}>{LEGAL.defaultHostUrl}</LegalLink>.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-ip" title="2. Proprietate intelectuală">
          <p>
            Modul passphrase folosește {LEGAL.effWordlistName} de la {LEGAL.effAttribution}, licență{" "}
            {LEGAL.effLicenseName}:{" "}
            <LegalLink href={LEGAL.effWordlistUrl}>{LEGAL.effWordlistUrl}</LegalLink>,{" "}
            <LegalLink href={LEGAL.effLicenseUrl}>{LEGAL.effLicenseUrl}</LegalLink>,{" "}
            <LegalLink href={LEGAL.effCopyrightUrl}>{LEGAL.effCopyrightUrl}</LegalLink>.
          </p>
        </LegalArticle>
      </LegalTranslation>
    </LegalDocument>
  );
}
