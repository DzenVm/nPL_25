import Link from "next/link";

export const metadata = { title: "Prywatność" };

export default function PrivacyPage() {
  return <main className="legal wrap"><Link className="legal__back" href="/">← Strona główna</Link><p className="eyebrow">informacje dla użytkowników</p><h1>Prywatność</h1><div className="legal__copy"><p>Ta strona została przygotowana jako informacyjna prezentacja gry. Jej podstawowe działanie nie wymaga zakładania konta ani przekazywania danych bezpośrednio w formularzu.</p><h2>Pliki techniczne</h2><p>Przeglądarka może zapisywać dane niezbędne do prawidłowego działania serwisu, takie jak ustawienia sesji i preferencje bezpieczeństwa. Ich zakres zależy od środowiska, w którym strona jest udostępniana.</p><h2>Pomiar i reklama</h2><p>W obecnej wersji strona nie uruchamia narzędzi reklamowych ani analitycznych. Jeżeli zostaną wdrożone po publikacji, mechanizmy te będą uruchamiane wyłącznie zgodnie z obowiązującymi wymaganiami zgody użytkownika na terenie EOG, a ta informacja zostanie zaktualizowana przed ich aktywacją.</p><h2>Twoje wybory</h2><p>Ustawieniami plików cookie możesz zarządzać bezpośrednio w swojej przeglądarce. Ograniczenie części plików technicznych może wpłynąć na komfort korzystania ze strony.</p></div></main>;
}
