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
            password manager, vault, or account service.
          </p>
          <LegalList
            items={[
              "generation runs only in this browser using crypto.getRandomValues;",
              "there are no accounts, payments, or API keys;",
              "generated secrets are not uploaded;",
              "output strength depends on the policy you choose and on your device’s CSPRNG;",
              "we do not promise that a password will be accepted by a third-party site.",
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-recovery" title="3. No recovery; local session">
          <p>
            There is no account and no backup. We never receive the generated secret, so we cannot
            recover, reset, or look up a password or passphrase for you. If you close the tab,
            regenerate, or leave the page without saving the secret yourself, it is gone.
          </p>
          <p>The Service is not a vault, archive, or evidence-preservation system.</p>
        </LegalArticle>

        <LegalArticle id="en-device" title="4. Your device, clipboard, and screen">
          <p>You are responsible for the device and the environment in which you generate a secret.</p>
          <LegalList
            items={[
              "a compromised browser, a malicious extension, or shared malware can read the page or the clipboard;",
              "Copy writes the real secret to the clipboard; clipboard managers, other apps, or a later paste can expose it;",
              "anyone who can see your screen, a recording, or a shoulder-surfed display can read a revealed password;",
              "we cannot protect a secret after you copy, save, reuse, or send it.",
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-use" title="5. Acceptable use">
          <p>You may use the Service to generate secrets for your own accounts and systems. You must not:</p>
          <LegalList
            items={[
              "attack, scrape, or overload the host;",
              "use the Service to facilitate crime;",
              "misrepresent the operator or claim that generated secrets were issued by us as credentials.",
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-hibp" title="6. Optional breach check (third party)">
          <p>
            Check known breaches is optional. If you use it, this browser sends a five-character
            SHA-1 prefix to {LEGAL.hibpName}. We do not operate that API, we do not receive the
            request, and we do not warrant that {LEGAL.hibpName} is available, complete, or accurate.
          </p>
          <p>
            {LEGAL.hibpName} is an independent service. Their terms and{" "}
            <LegalLink href={LEGAL.hibpPrivacyUrl}>privacy notice</LegalLink> apply to that lookup. A
            “not found” result is not a promise that the secret is safe to use.
          </p>
        </LegalArticle>

        <LegalArticle id="en-ip" title="7. Intellectual property">
          <p>
            © {new Date().getFullYear()} {LEGAL.operatorLegalName}. All rights reserved, except
            third-party licences. Use of the public pages is not a licence to copy the software
            except as needed to display them in a standard browser.
          </p>
          <p>
            Passphrase mode uses the {LEGAL.effWordlistName} by the {LEGAL.effAttribution}, licensed
            under {LEGAL.effLicenseName}:{" "}
            <LegalLink href={LEGAL.effWordlistUrl}>{LEGAL.effWordlistUrl}</LegalLink>,{" "}
            <LegalLink href={LEGAL.effLicenseUrl}>{LEGAL.effLicenseUrl}</LegalLink>,{" "}
            <LegalLink href={LEGAL.effCopyrightUrl}>{LEGAL.effCopyrightUrl}</LegalLink>. Fonts are
            used under their own licences.
          </p>
        </LegalArticle>

        <LegalArticle id="en-warranty" title="8. Warranty and liability">
          <p>
            The Service is provided “as is” and “as available”. We do not warrant uninterrupted
            availability, a particular entropy number across every browser, or fitness for a
            high-assurance system.
          </p>
          <p>
            To the maximum extent permitted by applicable law, we are not liable for indirect,
            incidental, special, consequential, or punitive damages, or for lost access, lost
            accounts, or substitute services, arising from a secret you generate, copy, reuse, or
            lose, from a compromised device, or from {LEGAL.hibpName}.
          </p>
          <p>
            If we are liable despite the previous paragraph, our aggregate liability for all claims
            arising out of the Service is limited to the greater of (a) the amount you paid us for
            the Service in the twelve months before the claim (currently zero, because the Service
            is free) and (b) EUR 0, except where a higher minimum is mandatory.
          </p>
          <p>Nothing in these Terms excludes or limits liability for:</p>
          <LegalList
            items={[
              "intent (dol) or, where mandatory, gross negligence;",
              "death or personal injury caused by negligence;",
              "fraud or fraudulent misrepresentation;",
              "any liability that Romanian law or EU consumer law does not allow to be limited.",
            ]}
          />
          <p>
            If you are a consumer, you keep every statutory guarantee and remedy that cannot be
            waived, including mandatory digital-content rules. Those protections prevail over this
            section.
          </p>
        </LegalArticle>

        <LegalArticle id="en-law" title="9. Law">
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
            Nu promitem că un site terț va accepta parola.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-recovery" title="3. Fără recuperare">
          <p>
            Nu primim secretul, deci nu îl putem recupera, reseta sau căuta. Dacă închizi fila sau
            generezi altul fără să îl salvezi tu, secretul dispare. Serviciul nu este un seif.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-device" title="4. Dispozitiv, clipboard și ecran">
          <p>
            Ești responsabil pentru dispozitiv. O extensie malițioasă, un clipboard manager, o
            aplicație care citește clipboard-ul sau cineva care îți vede ecranul poate expune
            secretul. Copy scrie parola reală în clipboard. Nu putem proteja secretul după ce îl
            copiezi, îl salvezi sau îl trimiți.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-hibp" title="5. Verificarea de breșe (terț)">
          <p>
            Check known breaches este opțional. Browserul trimite către {LEGAL.hibpName} doar un
            prefix SHA-1. Nu operăm acel API, nu primim cererea și nu garantăm că {LEGAL.hibpName}{" "}
            este disponibil sau complet. Este un serviciu independent; se aplică{" "}
            <LegalLink href={LEGAL.hibpPrivacyUrl}>nota lor de confidențialitate</LegalLink>. „Not
            found” nu înseamnă că secretul este sigur de folosit.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-ip" title="6. Proprietate intelectuală">
          <p>
            © {new Date().getFullYear()} {LEGAL.operatorLegalName}. Modul passphrase folosește{" "}
            {LEGAL.effWordlistName} de la {LEGAL.effAttribution}, licență {LEGAL.effLicenseName}:{" "}
            <LegalLink href={LEGAL.effWordlistUrl}>{LEGAL.effWordlistUrl}</LegalLink>,{" "}
            <LegalLink href={LEGAL.effLicenseUrl}>{LEGAL.effLicenseUrl}</LegalLink>.
          </p>
        </LegalArticle>
        <LegalArticle id="ro-warranty" title="7. Garanție și răspundere">
          <p>
            Serviciul este „ca atare”. Nu garantăm disponibilitate neîntreruptă sau un număr de
            entropie pe fiecare browser. În măsura maximă permisă de lege, nu răspundem pentru daune
            indirecte sau pentru un secret pe care îl generezi, îl copiezi, îl refolosești sau îl
            pierzi, nici pentru un dispozitiv compromis sau pentru {LEGAL.hibpName}.
          </p>
          <p>
            Dacă totuși răspundem, răspunderea agregată este limitată la cea mai mare valoare dintre
            suma plătită nouă în ultimele douăsprezece luni (în prezent zero) și 0 EUR, exceptând un
            minim obligatoriu mai mare. Nimic nu limitează răspunderea pentru dol, culpă gravă unde
            e obligatoriu, deces sau vătămare prin neglijență, fraudă, ori o răspundere pe care
            legea română sau dreptul european al consumatorului nu permite să o limităm.
            Consumatorii păstrează toate garanțiile legale care nu pot fi înlăturate.
          </p>
        </LegalArticle>
      </LegalTranslation>
    </LegalDocument>
  );
}
