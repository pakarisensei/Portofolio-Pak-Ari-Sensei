import 'dotenv/config';
import express from 'express';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function buildFallbackTopics(niche: string) {
  const cleanNiche = (niche || 'Pendidikan PJOK & Teknologi AI Guru').trim();
  return [
    {
      title: `Panduan Lengkap Penerapan AI & Pembelajaran Mendalam di ${cleanNiche} 2026`,
      category: 'EduTech & AI',
      targetKeyword: 'aplikasi ai guru kurikulum merdeka',
      estimatedCpcTier: 'Tinggi (High-CPC SaaS & EdTech)',
      trafficPotential: 'Pencarian tinggi guru & mahasiswa PGSD/PJOK; disukai pengiklan software produktivitas & kursus online.',
    },
    {
      title: '7 Platform Manajemen Kelas & Pembuat Modul Ajar Otomatis Terbaik untuk Pendidik',
      category: 'Teknologi Guru',
      targetKeyword: 'software pembuat modul ajar otomatis',
      estimatedCpcTier: 'Tinggi (B2B EduTech & Productivity)',
      trafficPotential: 'Intent komersial kuat untuk tools cloud, tablet mengajar, dan platform LMS sekolah.',
    },
    {
      title: 'Strategi Desain Infografis & Media Presentasi Interaktif untuk Meningkatkan Fokus Murid',
      category: 'Desain Grafis',
      targetKeyword: 'desain media presentasi interaktif guru',
      estimatedCpcTier: 'Menengah-Tinggi (Design SaaS & Creative Tools)',
      trafficPotential: 'Traffic stabil sepanjang tahun ajaran baru dengan durasi baca lama (dwell time tinggi).',
    },
    {
      title: 'Contoh Rubrik Asesmen Autentik PJOK Kurikulum Merdeka (SD, SMP, SMA) Siap Pakai',
      category: 'Pendidikan PJOK',
      targetKeyword: 'rubrik penilaian pjok kurikulum merdeka',
      estimatedCpcTier: 'Menengah-Tinggi (Pendidikan & Sertifikasi)',
      trafficPotential: 'Evergreen traffic tinggi dari guru olahraga se-Indonesia menjelang UTS/UAS dan supervisi.',
    },
    {
      title: 'Cara Membangun Website Portofolio Guru & Monetisasi Karya Digital Edukasi dengan Aman',
      category: 'Karier & Digital',
      targetKeyword: 'cara membuat website portofolio guru',
      estimatedCpcTier: 'Sangat Tinggi (Hosting, Domain & Creator Tools)',
      trafficPotential: 'Menarik pengiklan web hosting, cloud database, domain, dan tools kreator digital.',
    },
  ];
}

function buildFallbackArticle(topic: string, category: string, targetKeyword: string) {
  const cleanTopic = topic.trim() || 'Strategi Pembelajaran Mendalam & Pemanfaatan AI untuk Guru Modern';
  const cleanCategory = category.trim() || 'EduTech & AI';
  const cleanKeyword = targetKeyword.trim() || 'pembelajaran mendalam, teknologi pendidikan, modul ajar';

  const body = `${cleanTopic} menjadi salah satu topik paling dicari oleh para pendidik, guru PJOK, dan pengelola lembaga pendidikan di Indonesia. Di tengah percepatan transformasi digital sekolah, penguasaan strategi pedagogis modern yang dipadukan dengan perangkat teknologi tepat guna mampu meningkatkan keterlibatan murid sekaligus menghemat waktu persiapan mengajar hingga 65%.

1. Mengapa Topik Ini Sangat Penting bagi Pendidik di Era Digital?
Dalam implementasi Kurikulum Merdeka dan pendekatan Pembelajaran Mendalam (Deep Learning), guru dituntut tidak hanya menyampaikan materi secara satu arah, melainkan merancang pengalaman belajar yang berkesadaran (mindful), bermakna (meaningful), dan menggembirakan (joyful). Dengan mengoptimalkan ${cleanKeyword}, pendidik dapat menyusun perangkat ajar yang lebih terukur, terdokumentasi rapi, dan adaptif terhadap keragaman gaya belajar murid.

2. Langkah Praktis Implementasi di Sekolah
a) Pemetaan Kebutuhan & Asesmen Diagnostik Awal
Mulailah setiap unit pembelajaran dengan pemetaan kemampuan awal murid. Catat minat, kesiapan fisik maupun kognitif, serta sarana pendukung yang tersedia di lingkungan sekolah.

b) Pemanfaatan Alat Digital & Kecerdasan Buatan (AI) secara Etis
Gunakan asisten AI produktivitas untuk menyusun kerangka Alur Tujuan Pembelajaran (ATP), draf Modul Ajar, variasi ice-breaking, serta bank soal HOTS berbasis studi kasus nyata. Pastikan guru tetap menjadi kurator utama (human-in-the-loop) agar bahasa dan konteks tetap sesuai karakter murid Indonesia.

c) Visualisasi Materi Menggunakan Desain Modern
Kemasan visual yang rapi sangat memengaruhi fokus pembaca dan murid. Terapkan hierarki tipografi yang jelas, kontras warna yang nyaman di mata, dan tata letak kartu informasi (Bento Layout) agar poin-poin penting mudah dipindai dalam hitungan detik.

3. Checklist Evaluasi & Rubrik Keberhasilan
• Kejelasan tujuan belajar yang terukur di awal sesi.
• Aktivitas kolaboratif yang melibatkan seluruh murid secara inklusif.
• Umpan balik formatif cepat menggunakan instrumen digital atau lembar observasi terstruktur.
• Refleksi akhir sesi untuk mengukur pemahaman konseptual murid.

4. Tips Mengoptimalkan Dampak & Portofolio Karya Digital Guru
Dokumentasikan setiap praktik baik (best practice) mengajar Anda dalam bentuk artikel reflektif, infografis, atau modul PDF terarsip. Publikasi karya secara konsisten di portal pribadi tidak hanya memperkuat rekam jejak profesional (E-E-A-T), tetapi juga membuka peluang kolaborasi pelatihan, penyusunan produk ajar digital, serta monetisasi situs edukasi secara berkelanjutan.

FAQ (Pertanyaan yang Sering Diajukan)
• Berapa lama waktu yang dibutuhkan untuk menerapkan alur kerja digital ini?
Dengan template dan alur kerja terstruktur, persiapan modul ajar dan media presentasi dapat dipangkas dari berjam-jam menjadi sekitar 20–30 menit saja.
• Apakah metode ini cocok untuk sekolah dengan fasilitas terbatas?
Sangat cocok. Prinsip utamanya adalah efisiensi perencanaan oleh guru dan kreativitas aktivitas di kelas atau lapangan, sehingga tetap berjalan optimal bahkan dengan perangkat sederhana.`;

  return {
    title: cleanTopic,
    category: cleanCategory,
    summary: `Panduan lengkap dan praktis membahas ${cleanTopic.toLowerCase()} dengan pendekatan terstruktur, studi kasus implementasi di sekolah, checklist asesmen, serta FAQ untuk pendidik modern.`,
    body,
    seoScore: 95,
    seoKeywords: cleanKeyword
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 5),
    monetizationTip:
      'Artikel edukatif di atas 600 kata dengan subjudul bernomor dan FAQ mendorong durasi baca tinggi dan cocok untuk penempatan slot Google AdSense In-Article.',
  };
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.use(express.json({ limit: '5mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'ari-sensei-cms-api' });
  });

  app.post('/api/ai/recommend-topics', async (req, res) => {
    const niche = String(req.body?.niche || 'Pendidikan PJOK & Teknologi AI Guru').trim();
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({ topics: buildFallbackTopics(niche), mode: 'template' });
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        store: false,
        system_instruction:
          'Anda adalah konsultan SEO dan spesialis monetisasi Google AdSense berbahasa Indonesia untuk portal pendidik (Pak Ari Sensei, Guru PJOK & Digital Educator). Hasilkan rekomendasi topik artikel yang legal, aman bagi kebijakan Google AdSense (family-safe, edukatif, orisinal), berpotensi trafik organik tinggi di Indonesia, dan diminati pengiklan Google Ads (CPC baik).',
        input: `Berikan tepat 5 ide topik artikel SEO berbahasa Indonesia untuk niche: "${niche}".`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              topics: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    category: { type: 'string' },
                    targetKeyword: { type: 'string' },
                    estimatedCpcTier: { type: 'string' },
                    trafficPotential: { type: 'string' },
                  },
                  required: [
                    'title',
                    'category',
                    'targetKeyword',
                    'estimatedCpcTier',
                    'trafficPotential',
                  ],
                },
              },
            },
            required: ['topics'],
          },
        },
      });

      const parsed = JSON.parse(interaction.output_text || '{}');
      if (Array.isArray(parsed.topics) && parsed.topics.length > 0) {
        return res.json({ topics: parsed.topics.slice(0, 5), mode: 'gemini' });
      }
      return res.json({ topics: buildFallbackTopics(niche), mode: 'template' });
    } catch (err) {
      console.error('AI topic recommendation fallback triggered:', err);
      return res.json({ topics: buildFallbackTopics(niche), mode: 'template' });
    }
  });

  app.post('/api/ai/generate-seo-article', async (req, res) => {
    const topic = String(req.body?.topic || '').trim();
    const category = String(req.body?.category || 'EduTech & AI').trim();
    const targetKeyword = String(req.body?.targetKeyword || '').trim();

    if (!topic) {
      return res.status(400).json({ error: 'Topik artikel wajib diisi.' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        article: buildFallbackArticle(topic, category, targetKeyword),
        mode: 'template',
      });
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        store: false,
        system_instruction:
          'Anda adalah editor pendidikan senior dan spesialis konten EduTech berbahasa Indonesia. Tulis artikel mendalam sepanjang 800–1.100 kata yang sangat praktis, spesifik, bebas basa-basi generik, dan benar-benar berguna bagi guru/pembaca. Selalu gunakan istilah "murid" (jangan gunakan kata "siswa" atau "peserta didik"). WAJIB sertakan: (1) pembukaan langsung ke masalah nyata di kelas/lapangan, (2) panduan langkah demi langkah bernomor yang konkret lengkap dengan durasi/angka/contoh nyata, (3) bagian "Kesalahan Umum yang Sering Terjadi & Solusinya", (4) checklist evaluasi atau contoh format/rubrik siap pakai, (5) satu penanda "[Catatan Praktik Guru: ...]" agar penulis menambahkan pengalaman asli mereka sendiri sebelum publikasi, dan (6) 3 tanya jawab FAQ tajam. Jangan mengarang klaim pengalaman pribadi palsu. Gunakan teks bersih (tanpa tag HTML mentah) dengan baris baru yang rapi.',
        input: `Tuliskan artikel editorial mendalam, non-generik, dan bernilai tinggi untuk topik: "${topic}", kategori: "${category}", target kata kunci: "${targetKeyword || topic}".`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              category: { type: 'string' },
              summary: { type: 'string' },
              body: { type: 'string' },
              seoScore: { type: 'number' },
              seoKeywords: {
                type: 'array',
                items: { type: 'string' },
              },
              monetizationTip: { type: 'string' },
            },
            required: [
              'title',
              'category',
              'summary',
              'body',
              'seoScore',
              'seoKeywords',
              'monetizationTip',
            ],
          },
        },
      });

      const parsed = JSON.parse(interaction.output_text || '{}');
      if (parsed && parsed.title && parsed.body) {
        return res.json({ article: parsed, mode: 'gemini' });
      }
      return res.json({
        article: buildFallbackArticle(topic, category, targetKeyword),
        mode: 'template',
      });
    } catch (err) {
      console.error('AI article generation fallback triggered:', err);
      return res.json({
        article: buildFallbackArticle(topic, category, targetKeyword),
        mode: 'template',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: { server: httpServer },
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`ARI SENSEI CMS server listening on http://localhost:${PORT}`);
  });
}

startServer();
