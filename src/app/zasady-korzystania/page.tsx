import Link from "next/link";

export const metadata = { title: "Zasady korzystania" };

export default function RulesPage() {
  return <main className="legal wrap"><Link className="legal__back" href="/">← Strona główna</Link><p className="eyebrow">informacje dla użytkowników</p><h1>Zasady korzystania</h1><div className="legal__copy"><p>Strona przedstawia koncepcję gry dostępnej w przeglądarce. Jej treść służy zapoznaniu się z formą rozgrywki oraz jej zasadami.</p><h2>Korzystanie z materiałów</h2><p>Teksty, układ strony i materiały wizualne są chronione prawem. Nie należy ich kopiować, przerabiać ani udostępniać jako własnych materiałów bez uprzedniej zgody osoby uprawnionej.</p><h2>Dostępność</h2><p>Dokładamy starań, aby strona działała poprawnie w aktualnych wersjach popularnych przeglądarek. Dla najlepszego odbioru szczegółów wizualnych zalecany jest większy ekran.</p><h2>Zmiany</h2><p>Opis strony i zasady korzystania mogą zostać uzupełnione wraz z publikacją pełnej wersji gry. Aktualna wersja będzie zawsze dostępna pod tym adresem.</p></div></main>;
}
