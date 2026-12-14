// Delapan menu gabungan (keputusan pemilik 2026-12-14): insights dilebur ke blog. `label` = label Blogger yang
// SUDAH ADA (alamat /search/label/... yang terindeks tidak berubah); `menu` = nama di navigasi.
// needsResearch: tidak boleh ditulis tanpa bahan pencarian (berita/tren), supaya fakta tidak dikarang.
export const ALL_CATEGORIES = {
  "digital-insights": {
    menu: "Teknologi",
    label: "Digital Insights",
    description:
      "AI & LLM, keamanan siber (penjelasan defensif), cybercrime, tools, software, website, aplikasi, hardware, troubleshooting, programming, cloud. Utamakan AI dan cybercrime.",
  },
  listicle: {
    menu: "Top List",
    label: "Top Picks",
    description: "daftar berperingkat 7 item yang menarik dan bisa diverifikasi, dengan kriteria peringkat yang disebut jelas. Bukan rekomendasi belanja.",
  },
  trending: {
    menu: "Trending",
    label: "News",
    needsResearch: true,
    description: "penjelasan tentang hal yang sedang ramai dicari: siapa/apa, kenapa ramai, apa artinya. Hindari kriminal, gosip, politik praktis, bencana dengan korban.",
  },
  sports: {
    menu: "Olahraga",
    label: "Sport",
    needsResearch: true,
    description: "sepak bola Eropa dan peristiwa olahraga terbesar; tanpa rumor, prediksi skor, atau judi. Skor dan angka hanya dari bahan riset.",
  },
  health: {
    menu: "Kesehatan",
    label: "MEDICAL EDUCATION",
    description: "pertanyaan kesehatan umum dan herbal. Tanpa klaim menyembuhkan, tanpa dosis obat, sebutkan kapan harus ke dokter.",
  },
  productivity: {
    menu: "Produktivitas",
    label: "Productivity",
    description:
      "fokus kerja, malas, burnout, mahasiswa, freelancer, workflow, manajemen waktu, efisiensi kerja, kebiasaan kerja, atau produktivitas.",
  },
  "performance-mindset": {
    menu: "Pengembangan Diri",
    label: "Performance Mindset",
    description:
      "disiplin, konsistensi, kebiasaan, sistem hidup, karakter, pengembangan diri, mentalitas, atau studi kasus tokoh nyata yang digunakan sebagai pelajaran hidup.",
  },
  "faith-society": {
    menu: "Islam",
    label: "Faith & Society",
    description:
      "Islam, ibadah, adab, masyarakat, nilai kehidupan, fenomena sosial. Jangan mengarang ayat atau hadits, jangan berfatwa sendiri.",
  },
  "fragment-hidup": {
    menu: "Fragmen Hidup",
    label: "Fragment Hidup",
    description:
      "cerita kehidupan pribadi, curhat, pengalaman, keresahan — EXCLUDED dari rotasi otomatis karena butuh pengalaman pribadi asli.",
  },
};

/** Kategori aktif yang belum punya artikel terbit hari ini (satu per kategori per hari). */
export function dueCategories(categories, pastLog, today, dateOf) {
  const done = new Set(pastLog.filter((r) => r.status === "published" && r.date && dateOf(r.date) === today).map((r) => r.category));
  return categories.filter((c) => !done.has(c.label));
}

/** Geser urutan klien Gemini per kategori, supaya beban terbagi ke semua key (GEMINI_API_KEY dipisah koma). */
export function rotateFor(clients, slug) {
  const i = Math.max(0, Object.keys(ALL_CATEGORIES).indexOf(slug)) % clients.length;
  return [...clients.slice(i), ...clients.slice(0, i)];
}

export function getActiveCategories(activeCategoriesEnv) {
  const slugs = (activeCategoriesEnv || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const resolved = slugs
    .filter((slug) => slug !== "fragment-hidup")
    .map((slug) => {
      const def = ALL_CATEGORIES[slug];
      if (!def) throw new Error(`Unknown category slug in ACTIVE_CATEGORIES: "${slug}"`);
      return { slug, ...def };
    });

  if (resolved.length === 0) {
    throw new Error("ACTIVE_CATEGORIES resolved to zero usable categories (fragment-hidup is always excluded).");
  }

  return resolved;
}
