import type { Messages } from "../..";

// Not-found and error screens messages.
export const states = {
  notFound: {
    pageTitle: "Sayfa bulunamadı",
    // Same meaning as the English "This page could not be found." (asserted in English only).
    title: "Bu sayfa bulunamadı.",
    body: "Bağlantı eskimiş olabilir ya da proje sizinle paylaşılmamış.",
    studio: "Stüdyo ana sayfasına dön",
    start: "Başlangıç sayfasına dön",
  },
  error: {
    title: "Bir şeyler ters gitti.",
    body: "Bu ekran yüklenemedi. Tekrar deneyin ya da stüdyo ana sayfasına dönün.",
    retry: "Tekrar dene",
    studio: "Stüdyo ana sayfasına dön",
  },
} satisfies Messages["states"];
