import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact-form';
import { contact } from '@/lib/contact';
import { LegalPage, Mail } from '@/lib/legal';
import { isLang, site, type Lang } from '@/lib/site';

const TITLE: Record<Lang, string> = { bs: 'Brisanje naloga', en: 'Delete your account' };

export async function generateMetadata({ params }: PageProps<'/[lang]/delete-account'>): Promise<Metadata> {
  const { lang } = await params;
  return { title: TITLE[isLang(lang) ? lang : 'bs'] };
}

/** Stranica koju traži Google Play (URL za brisanje naloga) i App Store. */
export default async function DeleteAccount({ params }: PageProps<'/[lang]/delete-account'>) {
  const { lang: l } = await params;
  const lang: Lang = isLang(l) ? l : 'bs';
  const form = (
    <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6">
      <ContactForm t={contact[lang]} lang={lang} apiUrl={site.apiUrl} email={site.contactEmail} topic="account" message={START[lang]} />
    </div>
  );
  return (
    <LegalPage lang={lang} title={TITLE[lang]}>
      {lang === 'bs' ? (
        <>
          <h2>U aplikaciji</h2>
          <ol className="my-2 list-decimal space-y-1 pl-6 text-white/80">
            <li>Otvori PeakSpin i na početnom ekranu dodirni svoj nivo i ime gore lijevo (Nalog).</li>
            <li>
              Skroluj do dna ekrana, dodirni <b>Obriši nalog</b> i potvrdi.
            </li>
          </ol>
          <p>Brisanje je odmah i ne može se vratiti. Aplikacija zatim napravi novi, prazan gost nalog.</p>

          <h2>Šta se briše</h2>
          <ul>
            <li>nalog, email adresa i nadimak, sesije za prijavu</li>
            <li>coinsi, XP, nivo, energija, pomoć, boosteri, kupljene teme, medalje i napredak u kampanjama, misijama, ligama, sezonama i turnirima</li>
            <li>rezultati na rang listama, statistika korištenja, prijatelji, zahtjevi i pozivi, članstva u grupama</li>
          </ul>
          <p>
            Ako si vlasnik grupe, vlasništvo prelazi na najstarijeg admina (ili člana); grupa bez drugih članova se briše. U istoriji online mečeva ostaje samo
            anoniman red bez veze sa tobom. Iz kopija baze (za slučaj kvara) nalog nestaje za najviše 14 dana. Kupovine u Google Playu i App Storeu ostaju u tvojoj
            istoriji kod njih; brisanje naloga ne vraća novac.
          </p>

          <h2>Bez pristupa aplikaciji</h2>
          <p>
            Pošalji zahtjev preko forme ispod (ili na <Mail />, naslov „Brisanje naloga“). Ako si registrovan, upiši email kojim si registrovan, da možemo
            potvrditi da je nalog tvoj. Za gost nalog upiši guest broj (npr. guest123) koji piše na ekranu Nalog. Nalog brišemo u roku od 30 dana i javimo kad je
            gotovo.
          </p>
          {form}
        </>
      ) : (
        <>
          <h2>In the app</h2>
          <ol className="my-2 list-decimal space-y-1 pl-6 text-white/80">
            <li>Open PeakSpin and on the home screen tap your level and name in the top left (Account).</li>
            <li>
              Scroll to the bottom, tap <b>Delete account</b> and confirm.
            </li>
          </ol>
          <p>Deletion is immediate and cannot be undone. The app then creates a new, empty guest account.</p>

          <h2>What is deleted</h2>
          <ul>
            <li>your account, email address and nickname, sign-in sessions</li>
            <li>coins, XP, level, energy, hints, boosters, bought themes, medals and progress in campaigns, missions, leagues, seasons and tournaments</li>
            <li>leaderboard scores, usage statistics, friends, requests and invites, group memberships</li>
          </ul>
          <p>
            If you own a group, ownership passes to the oldest admin (or member); a group with no other members is deleted. Online match history keeps only an anonymous
            row with no link to you. The account disappears from database backups (kept in case of failure) within 14 days at most. Purchases stay in your Google Play or
            App Store history; deleting the account does not refund money.
          </p>

          <h2>Without access to the app</h2>
          <p>
            Send a request with the form below (or to <Mail />, subject “Delete account”). If you registered, enter the email you registered with so we can confirm the
            account is yours. For a guest account, enter the guest number (e.g. guest123) shown on the Account screen. We delete the account within 30 days and
            confirm when done.
          </p>
          {form}
        </>
      )}
    </LegalPage>
  );
}

const START: Record<Lang, string> = {
  bs: 'Molim da obrišete moj PeakSpin nalog.\nGuest broj ili nadimak: ',
  en: 'Please delete my PeakSpin account.\nGuest number or nickname: ',
};
