import type { Messages } from "../..";

// Sign-in messages. The e2e suite asserts the English role labels and "Enter Film Studio".
// The film and shot named under the still come from lib/demo-data.ts and are passed in.
export const signIn = {
  metaTitle: "Giriş yap",
  art: {
    headline: "Her yaratıcı kararda net bir yol.",
    caption: (film: string, code: string, shot: string) =>
      `${film} · Plan ${code}, ${shot}`,
  },
  eyebrow: "Yerel demo",
  title: "Giriş yap",
  // Under the title while a brief from the landing page waits in this tab.
  briefWaiting: "Projenizi başlatmak için giriş yapın.",
  body: "Bir demo rolü seçin. Belgelenmiş giriş bilgileri sizin için doldurulur.",
  rolesLabel: "Geliştirme hesabı",
  roles: {
    creator: { label: "Yapımcı", desc: "Tam prodüksiyon çalışma alanı" },
    reviewer: { label: "İnceleyici", desc: "Yorumlar ve onaylar" },
    admin: { label: "Yönetici", desc: "Sistem sağlığı ve kullanım" },
  },
  email: "E-posta",
  password: "Şifre",
  showPassword: "Şifreyi göster",
  hidePassword: "Şifreyi gizle",
  submit: "Film Studio'ya gir",
  failed: "Giriş yapılamadı",
  // "Production" here is the deployment environment, not a film production: "canlı ortam".
  note: "Yalnızca geliştirme için · Yerel seed verisindeki şifreler scrypt ile hash'lenmiştir. Tarayıcıya canlı ortama ait hiçbir gizli bilgi gönderilmez.",
} satisfies Messages["signIn"];
