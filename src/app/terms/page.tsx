import type { Metadata } from "next";
import {
  LegalArticle,
  LegalDocument,
  LegalLink,
  LegalList,
  LegalTranslation,
} from "@/components/legal/LegalDocument";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Acceptable use and warranty terms for Password Generator.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalDocument
      path="/terms"
      title="Terms of Use"
      description="These Terms govern access to Password Generator. They include acceptable use, disclaimers, and liability limits that respect mandatory consumer law."
    >
      <div lang="en" className="space-y-10">
        <LegalArticle id="en-agreement" title="1. Agreement">
          <p>
            These Terms of Use (“Terms”) are a contract between you and{" "}
            <strong className="text-text">{LEGAL.operatorLegalName}</strong>, acting as{" "}
            {LEGAL.operatorPublicName}, for {LEGAL.productName} at{" "}
            <LegalLink href={LEGAL.serviceUrl}>{LEGAL.serviceUrl}</LegalLink>.
          </p>
          <p>
            By using the Service you agree to these Terms and to the{" "}
            <LegalLink href="/privacy">Privacy Policy</LegalLink>. If you do not agree, do not use
            the Service. Mandatory consumer protections in the EU/EEA prevail over any clause that
            would restrict them.
          </p>
        </LegalArticle>

        <LegalArticle id="en-service" title="2. The Service">
          <p>
            The Service is a free, browser-local password and passphrase generator. It is not a
            password manager, vault, or account service. An optional breach check can run in this
            browser against {LEGAL.hibpName} without sending the password.
          </p>
          <LegalList
            items={[
              "generation runs only in this browser using crypto.getRandomValues;",
              "there are no accounts, payments, or API keys;",
              "generated secrets are not uploaded;",
              "the optional breach check sends only a five-character SHA-1 prefix, never the secret;",
              "output strength depends on the policy you choose and on your device’s CSPRNG;",
              "we do not promise that a password will be accepted by a third-party site.",
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-use" title="3. Acceptable use">
          <p>You may use the Service to generate secrets for your own accounts and systems. You must not:</p>
          <LegalList
            items={[
              "attack, scrape, or overload the host;",
              "use the Service to facilitate crime;",
              "misrepresent the operator or claim that generated secrets were issued by us as credentials.",
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-ip" title="4. Intellectual property">
          <p>
            © {new Date().getFullYear()} {LEGAL.operatorLegalName}. All rights reserved, except
            third-party licences (including font licences and the EFF wordlist, CC BY 3.0 US). Use
            of the public pages is not a licence to copy the software except as needed to display
            them in a standard browser.
          </p>
        </LegalArticle>

        <LegalArticle id="en-warranty" title="5. Warranty and liability">
          <p>
            The Service is provided “as is”. We do not warrant uninterrupted availability, a
            particular entropy number across every browser, or fitness for a high-assurance system.
            To the extent permitted by mandatory law, we are not liable for loss arising from a
            secret you generate, copy, or reuse, or from a compromised device.
          </p>
        </LegalArticle>

        <LegalArticle id="en-law" title="6. Law">
          <p>
            The Service is operated from {LEGAL.operatorCountry}. Romanian law and applicable EU law
            govern the operator’s information duties. Contact:{" "}
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
          </p>
        </LegalArticle>
      </div>

      <LegalTranslation title="Termeni de utilizare">
        <LegalArticle id="ro-agreement" title="1. Acord">
          <p>
            Acești termeni sunt un contract între tine și {LEGAL.operatorLegalName} pentru{" "}
            {LEGAL.productName}. Protecțiile obligatorii ale consumatorilor din UE/SEE prevalează.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-service" title="2. Serviciul">
          <p>
            Este un generator local de parole, nu un manager de parole. Secretele nu sunt încărcate.
            Verificarea opțională de breșe trimite către {LEGAL.hibpName} doar un prefix SHA-1, nu
            parola. Folosești Serviciul pe riscul tău, în limitele legii obligatorii.
          </p>
        </LegalArticle>
      </LegalTranslation>
    </LegalDocument>
  );
}
