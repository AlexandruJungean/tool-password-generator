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
  title: "Privacy Policy",
  description:
    "How Password Generator handles personal data. Generated secrets stay in this browser. There is no upload or analytics event with a password.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalDocument
      path="/privacy"
      title="Privacy Policy"
      description="This notice explains who operates Password Generator, what personal data is processed when you use the public site, and what never leaves your device."
    >
      <div lang="en" className="space-y-10">
        <LegalArticle id="en-who" title="1. Who we are">
          <p>
            The controller for personal data processed in connection with this Service is{" "}
            <strong className="text-text">{LEGAL.operatorLegalName}</strong>, acting under the public
            name {LEGAL.operatorPublicName}. The operator is a natural person established in{" "}
            {LEGAL.operatorCountry}.
          </p>
          <LegalList
            items={[
              <>
                Service: {LEGAL.productName} at <LegalLink href={LEGAL.serviceUrl}>{LEGAL.serviceUrl}</LegalLink>
              </>,
              <>
                Contact: <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>
              </>,
              <>
                Portfolio: <LegalLink href={LEGAL.portfolioUrl}>{LEGAL.portfolioUrl}</LegalLink>
              </>,
              <>
                See also the <LegalLink href="/legal">Legal Notice</LegalLink> and the{" "}
                <LegalLink href="/terms">Terms of Use</LegalLink>.
              </>,
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-scope" title="2. Scope">
          <p>
            This Privacy Policy applies to the public information-society service at{" "}
            {LEGAL.serviceUrl}. It covers personal data processed when you visit the pages, when you
            write to the contact address, and when public search tools index the pages.
          </p>
          <p>
            Under Regulation (EU) 2016/679 (GDPR) and Romanian Law no. 190/2018, the operator is the
            controller of the limited personal data described here. The operator is{" "}
            <strong className="text-text">not</strong> a controller or a processor of passwords or
            passphrases you generate, because those values are not transmitted to the operator.
          </p>
        </LegalArticle>

        <LegalArticle id="en-secrets" title="3. Generated secrets stay in this browser">
          <p>
            {LEGAL.productName} generates passwords and passphrases with the browser’s cryptographic
            random number generator. The current secret, the policy you choose, and the clipboard
            copy stay in local memory for this page session. There is no account and no vault.
          </p>
          <p>The published tool routes do not:</p>
          <LegalList
            items={[
              "send a generated password or passphrase to a server;",
              "expose a /api route that accepts or returns a secret;",
              "send analytics, telemetry, or error reports that include the secret;",
              "write first-party cookies, localStorage, sessionStorage, or IndexedDB keys for the tool.",
            ]}
          />
          <p>
            If you click <strong className="text-text">Check known breaches</strong>, this browser
            hashes the current secret with SHA-1 and sends only the first five hexadecimal
            characters to {LEGAL.hibpName}. The password itself, the full hash, and the rest of the
            hash never leave the device. The operator does not receive that request.
          </p>
        </LegalArticle>

        <LegalArticle id="en-categories" title="4. Categories of personal data">
          <LegalTable
            caption="Personal data processed in connection with the Service"
            headers={["Category", "Examples", "Source", "Do we receive the secret?"]}
            rows={[
              [
                "Connection data",
                "IP address, date and time, requested URL, HTTP status, user-agent, referrer if sent",
                "Created automatically when your browser requests the static pages and assets",
                "No",
              ],
              [
                "Search-property data",
                "Crawl, impression, and query data about the public pages",
                "Search Console for the password subdomain, if configured",
                "No",
              ],
              [
                "Correspondence",
                "Your email address, message text, and attachments you choose to send",
                "You, if you write to the contact address",
                "Only if you paste a secret into the message",
              ],
              [
                "Generated passwords and passphrases",
                "The current secret and the selected policy",
                "Your device only",
                "No. These stay in the browser session.",
              ],
              [
                "Optional breach-check prefix",
                "The first five characters of a local SHA-1 hash",
                "Your browser, only after you click Check known breaches",
                "No. The operator never sees the prefix. Have I Been Pwned receives only that prefix.",
              ],
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-bases" title="5. Purposes and legal bases">
          <LegalTable
            caption="Why data is processed and the GDPR legal basis"
            headers={["Purpose", "Data", "Legal basis"]}
            rows={[
              [
                "Deliver the static site and assets you requested",
                "Connection data",
                "GDPR Art. 6(1)(b) and Art. 6(1)(f)",
              ],
              [
                "Keep the host available and resist abuse",
                "Connection data",
                "GDPR Art. 6(1)(f)",
              ],
              [
                "Make the public pages discoverable",
                "Search-property data",
                "GDPR Art. 6(1)(f)",
              ],
              [
                "Answer a message you send",
                "Correspondence",
                "GDPR Art. 6(1)(b) and/or Art. 6(1)(f); Art. 6(1)(c) where required",
              ],
              [
                "Run the optional breach check you requested",
                "SHA-1 prefix, sent by your browser to Have I Been Pwned",
                "GDPR Art. 6(1)(b) — you asked for the check",
              ],
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-cookies" title="6. Cookies">
          <p>
            Application code does not set first-party cookies and does not use localStorage,
            sessionStorage, or IndexedDB to store identifiers. There is no consent banner because
            there are no non-essential cookies to consent to. See the{" "}
            <LegalLink href="/cookies">Cookie Policy</LegalLink>.
          </p>
        </LegalArticle>

        <LegalArticle id="en-recipients" title="7. Recipients">
          <LegalList
            items={[
              <>
                <strong className="text-text">{LEGAL.hostName}</strong> — static hosting. See{" "}
                <LegalLink href={LEGAL.hostPrivacyUrl}>{LEGAL.hostPrivacyUrl}</LegalLink>.
              </>,
              <>
                <strong className="text-text">{LEGAL.searchConsoleOperator}</strong> — Search Console
                and public crawl, if used.
              </>,
              <>
                <strong className="text-text">{LEGAL.emailProvider}</strong> — if you write to{" "}
                {LEGAL.contactEmail}.
              </>,
              <>
                <strong className="text-text">{LEGAL.hibpName}</strong> — only if you click Check
                known breaches. Independent controller.{" "}
                <LegalLink href={LEGAL.hibpPrivacyUrl}>{LEGAL.hibpPrivacyUrl}</LegalLink>.
              </>,
              "Competent authorities, if a legal obligation requires disclosure.",
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-transfers" title="8. International transfers">
          <p>
            The operator is established in {LEGAL.operatorCountry}. Hosting, Search Console, email,
            and the optional {LEGAL.hibpName} range API may involve processing outside the European
            Economic Area. Where a transfer is not covered by an adequacy decision, we rely on the
            transfer tools used by those providers.
          </p>
        </LegalArticle>

        <LegalArticle id="en-retention" title="9. Retention">
          <LegalList
            items={[
              "Generated secrets and policy choices: not received. They remain only in your browser until you leave or regenerate.",
              "Connection data: retained according to the host’s default logs. We do not export those logs into a private archive.",
              "Correspondence: kept as long as needed to handle your request and any related legal obligation.",
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-rights" title="10. Your rights">
          <p>
            If GDPR applies to you, you may request access, rectification, erasure, restriction,
            portability where the conditions are met, objection to legitimate-interest processing,
            and a complaint to a supervisory authority. Because we do not receive generated secrets,
            we cannot access or delete a password that exists only on your device.
          </p>
          <p>
            Write to <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
            You may also lodge a complaint with {LEGAL.anspdcpName}, {LEGAL.anspdcpAddress},{" "}
            <LegalLink href={`mailto:${LEGAL.anspdcpEmail}`}>{LEGAL.anspdcpEmail}</LegalLink>,{" "}
            <LegalLink href={LEGAL.anspdcpUrl}>{LEGAL.anspdcpUrl}</LegalLink>.
          </p>
        </LegalArticle>

        <LegalArticle id="en-security" title="11. Security">
          <LegalList
            items={[
              "HTTPS for the published site;",
              "a Content Security Policy limited to this origin plus api.pwnedpasswords.com for the optional breach check, and related browser headers;",
              "generation only via crypto.getRandomValues, never Math.random;",
              "no API that accepts or returns the generated secret;",
              "optional breach check uses k-anonymity: only a five-character hash prefix is sent, and only after you ask.",
            ]}
          />
          <p>
            These measures reduce accidental disclosure. They cannot protect a compromised device, a
            malicious extension, or a person who can see your screen.
          </p>
        </LegalArticle>

        <LegalArticle id="en-contact" title="12. Contact">
          <p>
            Privacy requests: <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>
          </p>
        </LegalArticle>
      </div>

      <LegalTranslation title="Politica de confidențialitate">
        <LegalArticle id="ro-who" title="1. Cine suntem">
          <p>
            Operatorul datelor este <strong className="text-text">{LEGAL.operatorLegalName}</strong>,
            sub numele public {LEGAL.operatorPublicName}, persoană fizică stabilită în România.
            Serviciu: {LEGAL.productName},{" "}
            <LegalLink href={LEGAL.serviceUrl}>{LEGAL.serviceUrl}</LegalLink>. Contact:{" "}
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-secrets" title="2. Secretele rămân în acest browser">
          <p>
            Parolele și frazele generate nu sunt trimise către operator, nu apar în analitică și nu
            sunt stocate de noi. Nu există cont sau seif. Dacă apeși „Check known breaches”,
            browserul trimite către {LEGAL.hibpName} doar primele cinci caractere ale unui hash
            SHA-1, nu parola.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-rights" title="3. Drepturile tale">
          <p>
            Dacă ți se aplică GDPR, poți cere acces, rectificare, ștergere, restricționare,
            portabilitate acolo unde este cazul, opoziție și o plângere la {LEGAL.anspdcpName}.
            Scrie la <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
          </p>
        </LegalArticle>
      </LegalTranslation>
    </LegalDocument>
  );
}
