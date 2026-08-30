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
                Default host URL:{" "}
                <LegalLink href={LEGAL.defaultHostUrl}>{LEGAL.defaultHostUrl}</LegalLink>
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
            {LEGAL.serviceUrl} and to the same static artifact served from {LEGAL.defaultHostUrl}. It
            covers personal data processed when you visit the pages, when you write to the contact
            address, and when public search tools index the pages.
          </p>
          <p>
            It does not cover {LEGAL.portfolioUrl}, GitHub, {LEGAL.hostName}’s own platform accounts,
            or any other website. Those services have their own notices.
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
            characters to {LEGAL.hibpName} (typically with padding). The password itself, the full
            hash, and the rest of the hash never leave the device.
          </p>
          <p>
            The operator does not receive that request or its response. {LEGAL.hibpName} is an
            independent controller for the lookup. Their notice applies:{" "}
            <LegalLink href={LEGAL.hibpPrivacyUrl}>{LEGAL.hibpPrivacyUrl}</LegalLink>. We do not rely
            on GDPR Art. 6(1)(b) for that processing, because we do not carry it out.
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
                "Search Console for the password subdomain",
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
                `No. The operator never sees the prefix. ${LEGAL.hibpName} receives only that prefix, as an independent controller.`,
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
                "GDPR Art. 6(1)(b) — steps requested by you to use the information-society service; Art. 6(1)(f) — delivering a public site without accounts",
              ],
              [
                "Keep the host available and resist abuse",
                "Connection data",
                "GDPR Art. 6(1)(f) — security, fault diagnosis, and prevention of overload or fraud",
              ],
              [
                "Make the public pages discoverable",
                "Search-property data",
                "GDPR Art. 6(1)(f) — operating an indexable public tool",
              ],
              [
                "Answer a message you send",
                "Correspondence",
                "GDPR Art. 6(1)(b) and/or Art. 6(1)(f) — responding to a request; Art. 6(1)(c) where the message is a legal demand we must meet",
              ],
            ]}
          />
          <p>
            Where Art. 6(1)(f) is used, the legitimate interests are: providing a free public tool,
            keeping the host secure, making the pages findable, and answering people who write to
            us. Those interests are balanced against your right to a private visit. Generated
            secrets are not part of that balance because they are not received.
          </p>
          <p>
            The optional breach check is not a processing purpose of this operator. Your browser
            contacts {LEGAL.hibpName} directly. See section 3.
          </p>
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
                <strong className="text-text">{LEGAL.hostName}</strong> — static hosting for{" "}
                {LEGAL.serviceUrl} and {LEGAL.defaultHostUrl}. See{" "}
                <LegalLink href={LEGAL.hostPrivacyUrl}>{LEGAL.hostPrivacyUrl}</LegalLink>.
              </>,
              <>
                <strong className="text-text">{LEGAL.searchConsoleOperator}</strong> — Search Console
                for the password subdomain, and public crawl.
              </>,
              <>
                <strong className="text-text">{LEGAL.emailProvider}</strong> — if you write to{" "}
                {LEGAL.contactEmail}.
              </>,
              <>
                <strong className="text-text">{LEGAL.hibpName}</strong> — only if you click Check
                known breaches. Independent controller, not our processor.{" "}
                <LegalLink href={LEGAL.hibpPrivacyUrl}>{LEGAL.hibpPrivacyUrl}</LegalLink>.
              </>,
              "Competent authorities, if a legal obligation requires disclosure.",
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-transfers" title="8. International transfers">
          <p>
            The operator is established in {LEGAL.operatorCountry}. Hosting, Search Console, and
            email may involve processing in the United States or on other servers outside the
            European Economic Area. The optional {LEGAL.hibpName} range API on {LEGAL.hibpRangeHost}{" "}
            may also involve processing outside the EEA. That transfer is initiated by your
            browser, not by us.
          </p>
          <p>
            Where a transfer is not covered by an adequacy decision of the European Commission, we
            rely on the transfer tools used by those providers — typically Standard Contractual
            Clauses — and on their published supplementary measures. You may ask for more detail at{" "}
            {LEGAL.contactEmail}.
          </p>
        </LegalArticle>

        <LegalArticle id="en-retention" title="9. Retention">
          <LegalList
            items={[
              "Generated secrets and policy choices: not received. They remain only in your browser until you leave or regenerate.",
              "Connection data: retained according to the host’s default logs. We do not export those logs into a private archive.",
              "Search-property data: retained in Search Console according to Google’s product retention.",
              "Correspondence: kept as long as needed to handle your request and any related legal obligation.",
              `${LEGAL.hibpName} prefix: not received by us. ${LEGAL.hibpName} applies its own retention.`,
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-rights" title="10. Your rights">
          <p>If GDPR applies to you, you may request:</p>
          <LegalList
            items={[
              "access to personal data we hold about you;",
              "rectification of inaccurate data;",
              "erasure, where the legal conditions are met;",
              "restriction of processing;",
              "data portability, where processing is automated and based on contract or consent;",
              "objection to processing based on legitimate interests;",
              "a complaint to a supervisory authority.",
            ]}
          />
          <p>
            Because we do not receive generated secrets, we cannot access or delete a password that
            exists only on your device. We do not sell personal data and we do not use it for
            automated decisions that produce legal or similarly significant effects.
          </p>
        </LegalArticle>

        <LegalArticle id="en-exercise" title="11. How to exercise your rights">
          <p>
            Write to <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
            Describe the right you want to exercise and enough information for us to find any
            correspondence or to understand a hosting-log request. We may ask you to confirm that
            the request comes from the email address concerned.
          </p>
          <p>
            We answer within one month of receipt. That period may be extended by two further months
            for a complex or numerous request; if so, we will tell you why.
          </p>
          <p>
            You may also lodge a complaint with {LEGAL.anspdcpName}, {LEGAL.anspdcpAddress},{" "}
            <LegalLink href={`mailto:${LEGAL.anspdcpEmail}`}>{LEGAL.anspdcpEmail}</LegalLink>,{" "}
            <LegalLink href={LEGAL.anspdcpUrl}>{LEGAL.anspdcpUrl}</LegalLink>, or with the
            supervisory authority of your EU/EEA country of residence or work.
          </p>
        </LegalArticle>

        <LegalArticle id="en-children" title="12. Children">
          <p>
            The Service is not directed at children under 16. Romanian law sets 16 as the age for a
            child’s own consent to information-society services. We do not knowingly collect personal
            data from children. If you believe a child has sent us personal data by email, contact
            us and we will delete it unless we must keep it.
          </p>
        </LegalArticle>

        <LegalArticle id="en-security" title="13. Security">
          <LegalList
            items={[
              "HTTPS for the published site;",
              `a Content Security Policy limited to this origin plus ${LEGAL.hibpRangeHost} for the optional breach check, and related browser headers;`,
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

        <LegalArticle id="en-changes" title="14. Changes">
          <p>
            The current version of this notice is always this page. The effective date and version
            number appear at the top. We will change the date when the notice changes. If a change
            is material, we will also state what changed here.
          </p>
          <p>
            Version {LEGAL.version} clarifies that {LEGAL.hibpName} is an independent controller, that
            Art. 6(1)(f) is the interest used for hosting, search, and security, how to exercise
            rights, children, and that both host URLs are in scope.
          </p>
        </LegalArticle>

        <LegalArticle id="en-contact" title="15. Contact">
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
            <LegalLink href={LEGAL.serviceUrl}>{LEGAL.serviceUrl}</LegalLink>. URL implicit de
            hosting: <LegalLink href={LEGAL.defaultHostUrl}>{LEGAL.defaultHostUrl}</LegalLink>.
            Contact: <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-scope" title="2. Domeniu">
          <p>
            Politica se aplică serviciului de la {LEGAL.serviceUrl} și aceluiași artifact de la{" "}
            {LEGAL.defaultHostUrl}. Nu acoperă {LEGAL.portfolioUrl}, GitHub sau conturile de
            platformă {LEGAL.hostName}.
          </p>
          <p>
            În temeiul GDPR și al Legii nr. 190/2018, operatorul este operator de date pentru
            datele limitate de aici. Nu este operator sau persoană împuternicită pentru parolele
            generate, deoarece nu îi sunt transmise.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-secrets" title="3. Secretele rămân în acest browser">
          <p>
            Parolele și frazele generate nu sunt trimise către operator, nu apar în analitică și nu
            sunt stocate de noi. Nu există cont sau seif. Dacă apeși „Check known breaches”,
            browserul trimite către {LEGAL.hibpName} doar primele cinci caractere ale unui hash
            SHA-1 (de regulă cu padding), nu parola. Operatorul nu primește acea cerere.{" "}
            {LEGAL.hibpName} este operator independent.{" "}
            <LegalLink href={LEGAL.hibpPrivacyUrl}>{LEGAL.hibpPrivacyUrl}</LegalLink>. Nu folosim
            art. 6(1)(b) GDPR pentru acea prelucrare, pentru că nu o efectuăm noi.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-categories" title="4. Categorii de date">
          <LegalTable
            caption="Date prelucrate în legătură cu Serviciul"
            headers={["Categorie", "Exemple", "Sursă", "Primim secretul?"]}
            rows={[
              [
                "Date de conexiune",
                "IP, dată și oră, URL, status HTTP, user-agent, referrer dacă este trimis",
                "Cererea automată a paginilor statice",
                "Nu",
              ],
              [
                "Date ale proprietății de căutare",
                "Crawl, afișări și interogări despre paginile publice",
                "Search Console pentru subdomeniul password",
                "Nu",
              ],
              [
                "Corespondență",
                "E-mail, text și atașamente pe care le trimiți",
                "Tu, dacă scrii la contact",
                "Doar dacă lipești un secret în mesaj",
              ],
              [
                "Parole și fraze generate",
                "Secretul curent și politica aleasă",
                "Doar dispozitivul tău",
                "Nu. Rămân în sesiunea browserului.",
              ],
              [
                "Prefix opțional de verificare",
                "Primele cinci caractere ale unui hash SHA-1 local",
                "Browserul tău, doar după click pe Check known breaches",
                `Nu. ${LEGAL.hibpName} este operator independent.`,
              ],
            ]}
          />
        </LegalArticle>
        <LegalArticle id="ro-bases" title="5. Scopuri și temeiuri">
          <LegalTable
            caption="De ce se prelucrează datele și temeiul GDPR"
            headers={["Scop", "Date", "Temei"]}
            rows={[
              [
                "Livrarea site-ului static",
                "Date de conexiune",
                "Art. 6(1)(b) și art. 6(1)(f) GDPR",
              ],
              [
                "Disponibilitate și prevenirea abuzului",
                "Date de conexiune",
                "Art. 6(1)(f) GDPR — securitate și diagnosticare",
              ],
              [
                "Descoperirea paginilor publice",
                "Date Search Console",
                "Art. 6(1)(f) GDPR",
              ],
              [
                "Răspuns la un mesaj",
                "Corespondență",
                "Art. 6(1)(b) și/sau 6(1)(f); art. 6(1)(c) dacă e o cerere legală",
              ],
            ]}
          />
          <p>
            La art. 6(1)(f), interesele legitime sunt: instrumentul public gratuit, securitatea
            gazdei, găsirea paginilor și răspunsul la mesaje. Secretele generate nu fac parte din
            această ponderare, deoarece nu sunt primite. Verificarea de breșe nu este un scop al
            acestui operator.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-recipients" title="6. Destinatari">
          <LegalList
            items={[
              <>
                {LEGAL.hostName} — hosting static.{" "}
                <LegalLink href={LEGAL.hostPrivacyUrl}>{LEGAL.hostPrivacyUrl}</LegalLink>
              </>,
              `${LEGAL.searchConsoleOperator} — Search Console pentru subdomeniul password și crawl public.`,
              `${LEGAL.emailProvider} — dacă scrii la ${LEGAL.contactEmail}.`,
              <>
                {LEGAL.hibpName} — doar dacă apeși Check known breaches. Operator independent.{" "}
                <LegalLink href={LEGAL.hibpPrivacyUrl}>{LEGAL.hibpPrivacyUrl}</LegalLink>
              </>,
              "Autorități competente, dacă legea impune divulgarea.",
            ]}
          />
        </LegalArticle>
        <LegalArticle id="ro-transfers" title="7. Transferuri">
          <p>
            Hostingul, Search Console și e-mailul pot implica prelucrare în afara SEE. API-ul{" "}
            {LEGAL.hibpName} poate fi tot în afara SEE; transferul îl inițiază browserul tău. Dacă
            nu există decizie de adecvare, ne bazăm pe clauzele contractuale standard ale
            furnizorilor.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-rights" title="8. Drepturile tale">
          <p>
            Dacă ți se aplică GDPR, poți cere acces, rectificare, ștergere, restricționare,
            portabilitate acolo unde este cazul, opoziție la interese legitime și o plângere la o
            autoritate de supraveghere. Nu putem accesa o parolă care există doar pe dispozitivul
            tău. Nu vindem date și nu facem decizii automate cu efecte juridice.
          </p>
          <p>
            Scrie la <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
            Răspundem în termen de o lună de la primire, cu posibilitatea de prelungire cu două luni
            pentru o cerere complexă. Poți depune plângere la {LEGAL.anspdcpName},{" "}
            {LEGAL.anspdcpAddress},{" "}
            <LegalLink href={`mailto:${LEGAL.anspdcpEmail}`}>{LEGAL.anspdcpEmail}</LegalLink>,{" "}
            <LegalLink href={LEGAL.anspdcpUrl}>{LEGAL.anspdcpUrl}</LegalLink>, sau la autoritatea din
            statul tău de reședință ori de muncă din UE/SEE.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-children" title="9. Copii">
          <p>
            Serviciul nu se adresează copiilor sub 16 ani. În România, vârsta pentru consimțământul
            propriu la serviciile societății informaționale este 16 ani. Nu colectăm în cunoștință
            de cauză date de la copii.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-changes" title="10. Modificări">
          <p>
            Versiunea curentă este această pagină. Versiunea {LEGAL.version} clarifică rolul{" "}
            {LEGAL.hibpName}, art. 6(1)(f), exercițiul drepturilor, copiii și ambele URL-uri de
            hosting.
          </p>
        </LegalArticle>
      </LegalTranslation>
    </LegalDocument>
  );
}
