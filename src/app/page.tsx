import Image from "next/image";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

const stages = [
  { number: "01", title: "Zauważenie", text: "Na początku nie ma pośpiechu. Jest widok, kilka punktów zaczepienia i pytanie, co naprawdę łączy te miejsca.", image: "/images/courtyard.png", alt: "Cichy dziedziniec po deszczu" },
  { number: "02", title: "Porządkowanie", text: "Zbierasz tropy, odrzucasz te, które tylko dobrze wyglądają, i układasz własną wersję trasy.", image: "/images/bridge.png", alt: "Most nad rzeką o poranku" },
  { number: "03", title: "Dopowiedzenie", text: "Kiedy mapa zaczyna się zgadzać, krótka historia odzyskuje sens. Bez odgadywania na czas, za to z satysfakcją z odkrycia.", image: "/images/reading-room.png", alt: "Stół z fragmentami map w czytelni" },
];

const principles = [
  ["Każdy etap ma sens", "Rozwiązanie wynika z obserwacji, nie z przypadkowego klikania."],
  ["Możesz wrócić", "Notatki i wcześniejsze miejsca zostają pod ręką, gdy chcesz sprawdzić inną myśl."],
  ["Spokojne tempo", "Gra nie wymusza natychmiastowej odpowiedzi i nie przerywa koncentracji."],
];

export const metadata: Metadata = { title: "Gra online z trasą do odczytania", description: "Kameralna gra online o śladach, mapach i uważnym układaniu miejskiej opowieści." };

export default function Home() {
  return <main>
    <section className="hero" aria-labelledby="hero-title">
      <Image className="hero__image" src="/images/hero-route.png" alt="Nocna miejska ulica widziana z góry" fill priority sizes="100vw" />
      <div className="hero__veil" />
      <header className="site-header wrap">
        <a className="quiet-mark" href="#poczatek" aria-label="Przejdź do początku strony"><span /><span /><span /></a>
        <nav aria-label="Główna nawigacja"><a href="#o-grze">O grze</a><a href="#etapy">Etapy</a><a href="#pytania">Pytania</a></nav>
      </header>
      <div className="hero__copy wrap" id="poczatek">
        <p className="eyebrow">gra online dla uważnych</p>
        <h1 id="hero-title">Przejdź trasę, zanim rozpłynie się w świetle miasta.</h1>
        <p className="hero__lead">Kilka miejsc, kilka rzeczy pozostawionych bez wyjaśnienia i mapa, która nie podpowiada gotowej odpowiedzi. To opowieść układana własnym rytmem.</p>
        <div className="hero__actions"><a className="button button--solid" href="#o-grze">Zobacz, jak to działa</a><a className="text-link" href="#etapy">Poznaj przebieg trasy <span aria-hidden>↓</span></a></div>
      </div>
      <div className="hero__footer wrap"><p>Na ekranie komputera, tabletu lub telefonu</p><p>Język: polski</p></div>
    </section>

    <section className="intro wrap" id="o-grze" aria-labelledby="intro-title">
      <div className="intro__kicker"><p className="eyebrow">od drobnego śladu</p><p className="index">01—</p></div>
      <div className="intro__body"><h2 id="intro-title">Nie chodzi o to, by znaleźć drogę najszybciej.</h2><p className="large-copy">Chodzi o moment, w którym zauważasz, że rozrzucone szczegóły były częścią tej samej historii. Ulica, odręczna notatka, światło w oknie i fragment planu miasta nie są ozdobnikami. Każdy z nich może przesunąć trasę o jeden ważny krok.</p><p>Gra prowadzi przez krótkie, zamknięte rozdziały. W każdym oglądasz przestrzeń, porównujesz wskazówki i samodzielnie wybierasz kolejność dalszych ruchów. Nie ma potrzeby znać miast ani historii architektury — wystarczy ciekawość i chwila ciszy.</p></div>
    </section>

    <section className="route-panel" aria-label="Opis rozgrywki"><div className="wrap route-panel__grid">
      <div className="route-panel__media"><Image src="/images/desk-route.png" alt="Mapa i drobne przedmioty ułożone na stole" fill sizes="(max-width: 800px) 100vw, 42vw" /></div>
      <div className="route-panel__copy"><p className="eyebrow">co robisz podczas gry</p><h2>Patrzysz. Łączysz. Decydujesz.</h2><ol className="steps">
        <li><span>01</span><p><strong>Otwierasz rozdział.</strong> Dostajesz kadr, krótki zapis i kilka elementów, które warto obejrzeć z bliska.</p></li>
        <li><span>02</span><p><strong>Układasz tropy.</strong> Przypinasz do siebie miejsca, przedmioty i obserwacje — bez narzuconej kolejności.</p></li>
        <li><span>03</span><p><strong>Wybierasz dalszy kierunek.</strong> Gdy argumenty się zgadzają, trasa odsłania następny fragment opowieści.</p></li>
      </ol></div>
    </div></section>

    <section className="chapters wrap" id="etapy" aria-labelledby="chapters-title">
      <div className="section-heading"><div><p className="eyebrow">trzy gesty, jedna opowieść</p><h2 id="chapters-title">Trasa zmienia się razem z Twoją uwagą.</h2></div><p>Każdy rozdział ma własny nastrój, zestaw śladów i inną perspektywę. Łączy je wspólna mapa, ale to Ty nadajesz jej kolejność.</p></div>
      <div className="chapter-grid">{stages.map((stage) => <article className="chapter" key={stage.number}><div className="chapter__image"><Image src={stage.image} alt={stage.alt} fill sizes="(max-width: 700px) 100vw, 33vw" /></div><div className="chapter__meta"><span>{stage.number}</span><span>etap</span></div><h3>{stage.title}</h3><p>{stage.text}</p></article>)}</div>
    </section>

    <section className="note wrap" aria-labelledby="note-title"><div className="note__line" aria-hidden="true" /><div><p className="eyebrow">rzecz, którą warto wiedzieć</p><h2 id="note-title">Dobra odpowiedź nie spada z nieba.</h2></div><p>Zanim wybierzesz kierunek, możesz obejrzeć każdy detal jeszcze raz. Gra zostawia miejsce na zmianę zdania, powrót do notatek i zwykłe „zaraz, przecież to było obok”. To właśnie z takich chwil składa się satysfakcja z przejścia trasy.</p></section>

    <section className="principles" aria-labelledby="principles-title"><div className="wrap"><div className="section-heading section-heading--light"><div><p className="eyebrow">zaprojektowane z namysłem</p><h2 id="principles-title">Rzeczy, które pilnują dobrego rytmu.</h2></div></div><div className="principle-list">{principles.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="details wrap" aria-labelledby="details-title"><div><p className="eyebrow">w skrócie</p><h2 id="details-title">Zanim zaczniesz.</h2></div><dl><div><dt>Forma</dt><dd>Samodzielna gra przeglądarkowa z krótkimi rozdziałami.</dd></div><div><dt>Tempo</dt><dd>Wybierasz je samodzielnie; możesz wrócić do przerwanego etapu.</dd></div><div><dt>Najlepszy moment</dt><dd>Wieczór, podróż albo pół godziny, w której chcesz skupić się na jednej rzeczy.</dd></div><div><dt>Wymagania</dt><dd>Aktualna przeglądarka i stabilne połączenie z internetem.</dd></div></dl></section>

    <section className="faq wrap" id="pytania" aria-labelledby="faq-title"><div className="faq__intro"><p className="eyebrow">pytania i odpowiedzi</p><h2 id="faq-title">Krótko, po ludzku.</h2></div><div className="faq__items"><details><summary>Czy potrzebuję doświadczenia w grach logicznych?</summary><p>Nie. Zasady pojawiają się w naturalnym momencie, a każdy etap daje czas, by przyjrzeć się jego elementom.</p></details><details><summary>Czy gra działa na telefonie?</summary><p>Tak. Układ został przygotowany także dla mniejszych ekranów, choć większy ekran ułatwia oglądanie drobnych szczegółów.</p></details><details><summary>Czy mogę zrobić przerwę?</summary><p>Tak. Rozdziały są krótkie, a powrót do poprzednich notatek nie zamyka dalszej części trasy.</p></details><details><summary>Co jest celem gry?</summary><p>Połączyć ślady w spójną drogę i odsłonić historię, która ukrywała się między miejscami.</p></details></div></section>

    <section className="finale"><Image src="/images/reading-room.png" alt="Pokój z mapami na drewnianym stole" fill sizes="100vw" /><div className="finale__veil" /><div className="wrap finale__content"><p className="eyebrow">zostań na chwilę dłużej</p><h2>Jedna trasa. Wiele drobnych odkryć po drodze.</h2><a href="#poczatek" className="button button--outline">Wróć na początek</a></div></section>
    <footer className="site-footer wrap"><p>© {new Date().getFullYear()} Wszystkie treści informacyjne na tej stronie mają charakter opisowy.</p><div><a href="/polityka-prywatnosci">Prywatność</a><a href="/zasady-korzystania">Zasady korzystania</a></div></footer>
  </main>;
}
