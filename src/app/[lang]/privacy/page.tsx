import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage, Mail } from '@/lib/legal';
import { isLang, site, type Lang } from '@/lib/site';

const TITLE: Record<Lang, string> = { bs: 'Politika privatnosti', en: 'Privacy policy' };

export async function generateMetadata({ params }: PageProps<'/[lang]/privacy'>): Promise<Metadata> {
  const { lang } = await params;
  return { title: TITLE[isLang(lang) ? lang : 'bs'] };
}

export default async function Privacy({ params }: PageProps<'/[lang]/privacy'>) {
  const { lang: l } = await params;
  const lang: Lang = isLang(l) ? l : 'bs';
  return <LegalPage lang={lang} title={TITLE[lang]}>{lang === 'bs' ? <Bs /> : <En />}</LegalPage>;
}

function Bs() {
  return (
    <>
      <p className="mt-6">
        Ova politika objašnjava koje podatke aplikacija PeakSpin i njen server prikupljaju, zašto i kako ih možeš obrisati. Uslugu pruža {site.operator} („mi“).
        Kontakt: <Mail />.
      </p>

      <h2>Šta prikupljamo</h2>
      <ul>
        <li>
          <b>Nalog.</b> Pri prvom pokretanju aplikacija napravi gost nalog sa slučajnim identifikatorom i brojem (npr. guest123). Ako se registruješ, čuvamo email
          adresu (ili identifikator Google / Apple naloga kad ta prijava bude dostupna) i nadimak koji izabereš.
        </li>
        <li>
          <b>Podaci o igri.</b> Rezultati partija i zapis poteza (replay) koji server ponovo odigra da provjeri rezultat; coinsi, XP, nivo, napredak u kampanji,
          misijama, ligama, sezonama i turnirima.
        </li>
        <li>
          <b>Društveno.</b> Lista prijatelja i zahtjeva, članstva u grupama, pozivi u sobe.
        </li>
        <li>
          <b>Tehnički podaci.</b> Vrijeme zadnje aktivnosti i sesije za prijavu (token za obnovu čuvamo samo kao kriptografski otisak). Server ne upisuje IP adrese u
          logove; logovi imaju samo servisne poruke i greške.
        </li>
        <li>
          <b>Statistika korištenja.</b> Da znamo kako se aplikacija koristi i šta da poboljšamo: platforma (Android / iOS) i verzija aplikacije, dani i broj ulazaka u
          aplikaciju, odigrane partije po igri, prikazane reklame i koja su dugmad u prodavnici pritisnuta. Vezano je za tvoj nalog i briše se sa njim.
        </li>
        <li>
          <b>Država.</b> Iz IP adrese određujemo samo državu (npr. „BA“), preko baze koja je na našem serveru (
          <a href="https://db-ip.com" className="underline">
            IP Geolocation by DB-IP
          </a>
          ); IP adresu za to ne čuvamo i ne šaljemo nikome. Kad iz IP adrese ne ide, uzmemo regiju iz jezika telefona. Državu koristimo samo za statistiku (odakle se
          igra), a kod kupovine je dobijemo i od RevenueCata.
        </li>
        <li>
          <b>Web stranica.</b> Brojimo posjete stranicama i odakle posjetioci dolaze (npr. pretraživač), bez kolačića. Za broj različitih posjetilaca server od IP adrese
          i preglednika napravi otisak sa tajnom koja se mijenja svaki dan; IP adresu ne čuvamo, a otisak brišemo poslije dva dana. Ako preglednik šalje „Do Not
          Track“ ili „Global Privacy Control“, posjetu ne brojimo.
        </li>
        <li>
          <b>Kupovine.</b> Kad kupiš nešto u aplikaciji (energija, pomoć, Bez reklama), plaćanje obavlja Google Play ili App Store. Mi dobijemo samo identifikator
          kupovine, proizvod, cijenu i vrijeme (preko usluge RevenueCat), nikad podatke o kartici.
        </li>
        <li>
          <b>Reklame.</b> Aplikacija prikazuje reklame preko Google AdMoba: reklame za nagradu samo kad ih sam pokreneš i reklamu između partija (najviše svaka treća
          partija, nikad u rangiranim mečevima ni turnirima). Google za prikaz i mjerenje reklama koristi identifikator za oglašavanje, podatke o uređaju i IP adresu,
          po svojim pravilima. Mi od toga dobijemo samo potvrdu da je reklama za nagradu odgledana, broj prikazanih reklama između partija i koliko je koji prikaz
          zaradio (iznos, bez podataka o oglašivaču).
        </li>
      </ul>
      <p>
        <b>Na telefonu</b> ostaju podešavanja, keš pravila i nivoa, napredak kampanje i token za prijavu (u sigurnom spremištu sistema: Keychain / Keystore).
      </p>
      <p>
        <b>Kamera</b> se koristi samo za skeniranje QR koda grupe ili sobe; slika se ne čuva i ne šalje. <b>Lokalna mreža</b> služi samo za igru sa telefonima na istom
        Wi-Fi-ju ili hotspotu.
      </p>
      <p>
        <b>Mikrofon</b> se koristi samo kad u sobi uključiš glas, za razgovor sa igračima iz svoje grupe (online) ili iz iste sobe na lokalnoj mreži. Glas ide direktno
        između telefona (WebRTC); naš server prenosi samo poruke za uspostavu veze, a razgovor se nigdje ne snima ni čuva. Za uspostavu veze telefon pita javni STUN
        server (Google) za svoju javnu IP adresu, a tu adresu vidi i telefon sa kojim razgovaraš.
      </p>

      <h2>Šta ne radimo</h2>
      <ul>
        <li>Ne dajemo oglašivačima tvoj email, nadimak ni rezultate. Personalizovane reklame su samo uz tvoju saglasnost (u EU), a izbor možeš promijeniti u aplikaciji: Nalog → Postavke privatnosti reklama.</li>
        <li>Ne prodajemo podatke i ne dijelimo ih radi marketinga.</li>
        <li>Ne prikupljamo tačnu lokaciju, kontakte ni fotografije i ne snimamo glas.</li>
      </ul>

      <h2>Zašto koristimo podatke</h2>
      <ul>
        <li>Da igra radi: nalog, napredak, nagrade, online utrke, prijatelji i grupe (izvršenje ugovora).</li>
        <li>Fer igra i sigurnost: provjera rezultata, sprečavanje varanja i zloupotrebe (legitimni interes).</li>
        <li>Email adresu samo za slanje koda za prijavu.</li>
      </ul>
      <p>Nadimak (ili guest broj) i rezultati vidljivi su drugim igračima na rang listama, u ligama, turnirima, grupama i online sobama.</p>

      <h2>Ko obrađuje podatke</h2>
      <p>
        Podaci su na našem serveru kod pružaoca hostinga {site.hosting.bs}. Email sa kodom za prijavu šaljemo preko pružaoca email usluge (SMTP). Oni podatke
        obrađuju samo po našem nalogu.
      </p>
      <p>
        Reklame prikazuje Google (AdMob), kupovine obrađuju Google Play i Apple App Store, a potvrde kupovina nam prosljeđuje RevenueCat. Za podatke koje oni prikupe
        važe i njihove politike privatnosti.
      </p>

      <h2>Koliko dugo čuvamo</h2>
      <ul>
        <li>Podatke naloga i igre dok nalog postoji.</li>
        <li>Kod za prijavu važi 10 minuta; sesije za prijavu najviše 90 dana od zadnje upotrebe.</li>
        <li>Logovi servera imaju ograničenu veličinu, pa se stariji zapisi sami brišu kad se popune novima.</li>
        <li>Kopije baze (za slučaj kvara) 14 dana; obrisan nalog nestaje i iz njih za najviše 14 dana.</li>
      </ul>

      <h2>Brisanje naloga</h2>
      <p>
        Nalog i sve podatke vezane za njega možeš obrisati u aplikaciji: <b>Nalog → Obriši nalog</b>. Detalji su na stranici{' '}
        <Link href="/bs/delete-account/">Brisanje naloga</Link>. Gost podaci na telefonu nestaju i brisanjem aplikacije.
      </p>

      <h2>Tvoja prava</h2>
      <p>
        Imaš pravo na pristup, ispravku i brisanje podataka, ograničenje obrade, prigovor i prenosivost podataka, kao i pravo na žalbu nadležnom tijelu za zaštitu
        podataka. Zahtjev pošalji na <Mail />. Saglasnost za personalizovane reklame možeš povući u aplikaciji (Nalog → Postavke privatnosti reklama).
      </p>

      <h2>Djeca</h2>
      <p>
        Aplikacija nije namijenjena djeci mlađoj od 13 godina (ili starosne granice koju propisuje tvoja država). Ako saznamo da je takvo dijete napravilo nalog,
        obrisaćemo ga.
      </p>

      <h2>Izmjene</h2>
      <p>O bitnim izmjenama ove politike obavijestićemo u aplikaciji ili na ovoj stranici. Datum zadnje izmjene je na vrhu.</p>
    </>
  );
}

function En() {
  return (
    <>
      <p className="mt-6">
        This policy explains what data the PeakSpin app and its server collect, why, and how you can delete it. The service is provided by {site.operator} (“we”).
        Contact: <Mail />.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <b>Account.</b> On first launch the app creates a guest account with a random identifier and number (e.g. guest123). If you register, we store your email
          address (or a Google / Apple account identifier once that sign-in is available) and the nickname you choose.
        </li>
        <li>
          <b>Game data.</b> Game results and the move log (replay) that the server replays to verify the score; coins, XP, level, and progress in the campaign,
          missions, leagues, seasons and tournaments.
        </li>
        <li>
          <b>Social.</b> Friend list and requests, group memberships, room invites.
        </li>
        <li>
          <b>Technical data.</b> Last activity time and sign-in sessions (we only store a cryptographic hash of the refresh token). The server does not write IP
          addresses to its logs; logs contain only service messages and errors.
        </li>
        <li>
          <b>Usage statistics.</b> To learn how the app is used and what to improve: platform (Android / iOS) and app version, the days and number of times you open the
          app, games played per game, ads shown and which shop buttons were tapped. It is linked to your account and deleted with it.
        </li>
        <li>
          <b>Country.</b> From the IP address we determine only the country (e.g. “BA”), using a database on our own server (
          <a href="https://db-ip.com" className="underline">
            IP Geolocation by DB-IP
          </a>
          ); we do not store the IP address for this or send it to anyone. When the IP address does not tell us, we use the region from the phone&apos;s language
          settings. The country is used only for statistics (where people play from); for purchases we also get it from RevenueCat.
        </li>
        <li>
          <b>Website.</b> We count page visits and where visitors come from (e.g. a search engine), without cookies. To count distinct visitors the server makes a hash
          of the IP address and browser with a secret that changes every day; we do not store the IP address and delete the hash after two days. If your browser sends
          “Do Not Track” or “Global Privacy Control”, the visit is not counted.
        </li>
        <li>
          <b>Purchases.</b> When you buy something in the app (energy, hints, No ads), Google Play or the App Store handles the payment. We only receive the purchase
          identifier, product, price and time (through RevenueCat), never card details.
        </li>
        <li>
          <b>Ads.</b> The app shows ads through Google AdMob: reward ads only when you start them, and an ad between games (at most every third game, never in ranked
          matches or tournaments). Google uses the advertising ID, device data and IP address to show and measure ads, under its own policies. We only receive a
          confirmation that a reward ad was watched, the number of ads shown between games and how much each view earned (an amount, with no advertiser details).
        </li>
      </ul>
      <p>
        <b>On your phone</b> we keep settings, a cache of rules and levels, campaign progress and the sign-in token (in the system secure storage: Keychain / Keystore).
      </p>
      <p>
        The <b>camera</b> is used only to scan a group or room QR code; the image is not stored or sent. The <b>local network</b> is used only to play with phones on the
        same Wi-Fi or hotspot.
      </p>
      <p>
        The <b>microphone</b> is used only when you turn on voice in a room, to talk with players from your group (online) or from the same local-network room. Voice goes
        directly between phones (WebRTC); our server only relays the messages that set up the connection, and the conversation is never recorded or stored. To set up
        the connection, the phone asks a public STUN server (Google) for its public IP address, and the phone you talk to also sees that address.
      </p>

      <h2>What we do not do</h2>
      <ul>
        <li>We do not give advertisers your email, nickname or scores. Personalized ads are shown only with your consent (in the EU), and you can change your choice in the app: Account → Ad privacy settings.</li>
        <li>We do not sell data or share it for marketing.</li>
        <li>We do not collect precise location, contacts or photos, and we do not record voice.</li>
      </ul>

      <h2>Why we use data</h2>
      <ul>
        <li>To run the game: account, progress, rewards, online races, friends and groups (performance of a contract).</li>
        <li>Fair play and security: verifying results and preventing cheating and abuse (legitimate interest).</li>
        <li>Your email address only to send sign-in codes.</li>
      </ul>
      <p>Your nickname (or guest number) and scores are visible to other players on leaderboards, in leagues, tournaments, groups and online rooms.</p>

      <h2>Who processes data</h2>
      <p>
        Data is stored on our server at the hosting provider {site.hosting.en}. Sign-in code emails are sent through an email service provider (SMTP). They process
        data only on our instructions.
      </p>
      <p>
        Ads are served by Google (AdMob), purchases are processed by Google Play and the Apple App Store, and purchase confirmations reach us through RevenueCat. Their
        privacy policies also apply to the data they collect.
      </p>

      <h2>How long we keep data</h2>
      <ul>
        <li>Account and game data for as long as the account exists.</li>
        <li>A sign-in code is valid for 10 minutes; sign-in sessions for at most 90 days after last use.</li>
        <li>Server logs have a limited size, so older entries are removed automatically as new ones come in.</li>
        <li>Database backups (in case of failure) for 14 days; a deleted account disappears from them within 14 days at most.</li>
      </ul>

      <h2>Deleting your account</h2>
      <p>
        You can delete your account and all data linked to it in the app: <b>Account → Delete account</b>. See the{' '}
        <Link href="/en/delete-account/">account deletion</Link> page. Guest data on the phone is also removed when you uninstall the app.
      </p>

      <h2>Your rights</h2>
      <p>
        You have the right to access, correct and delete your data, to restrict processing, to object and to data portability, and to lodge a complaint with your data
        protection authority. Send requests to <Mail />. You can withdraw consent for personalized ads in the app (Account → Ad privacy settings).
      </p>

      <h2>Children</h2>
      <p>
        The app is not intended for children under 13 (or the age set by your country). If we learn that such a child created an account, we will delete it.
      </p>

      <h2>Changes</h2>
      <p>We will announce significant changes to this policy in the app or on this page. The last update date is at the top.</p>
    </>
  );
}
