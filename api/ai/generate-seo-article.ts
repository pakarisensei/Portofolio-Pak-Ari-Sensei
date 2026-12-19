import { GoogleGenAI } from '@google/genai';

interface VercelReq {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (payload: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

function getHeader(
  headers: VercelReq['headers'],
  key: string
): string {
  const val = headers?.[key] ?? headers?.[key.toLowerCase()];
  if (Array.isArray(val)) return String(val[0] || '');
  return String(val || '');
}

function isAllowedOrigin(req: VercelReq): boolean {
  const origin = getHeader(req.headers, 'origin');
  if (!origin) return true;
  const host = getHeader(req.headers, 'x-forwarded-host') || getHeader(req.headers, 'host');
  if (!host) return true;
  try {
    const parsed = new URL(origin);
    if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') {
      return true;
    }
    return parsed.host === host;
  } catch {
    return false;
  }
}

function parseBody(raw: unknown): Record<string, unknown> {
  if (!raw) return {};
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  return typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
}

function buildFallbackArticle(topic: string, category: string, targetKeyword: string) {
  const cleanTopic =
    topic.trim().slice(0, 200) ||
    'Strategi Pembelajaran Mendalam & Pemanfaatan AI untuk Guru Modern';
  const cleanCategory = category.trim().slice(0, 80) || 'EduTech & AI';
  const cleanKeyword =
    targetKeyword.trim().slice(0, 200) ||
    'pembelajaran mendalam, teknologi pendidikan, modul ajar';

  const body = `${cleanTopic} menjadi salah satu topik paling dicari oleh para pendidik, guru PJOK, dan pengelola lembaga pendidikan di Indonesia. Di tengah percepatan transformasi digital sekolah, penguasaan strategi pedagogis modern yang dipadukan dengan perangkat teknologi tepat guna mampu meningkatkan keterlibatan siswa sekaligus menghemat waktu persiapan mengajar hingga 65%.

1. Mengapa Topik Ini Sangat Penting bagi Pendidik di Era Digital?
Dalam implementasi Kurikulum Merdeka dan pendekatan Pembelajaran Mendalam (Deep Learning), guru dituntut tidak hanya menyampaikan materi secara satu arah, melainkan merancang pengalaman belajar yang berkesadaran (mindful), bermakna (meaningful), dan menggembirakan (joyful). Dengan mengoptimalkan ${cleanKeyword}, pendidik dapat menyusun perangkat ajar yang lebih terukur, terdokumentasi rapi, dan adaptif terhadap keragaman gaya belajar peserta didik.

2. Langkah Praktis Implementasi di Sekolah
a) Pemetaan Kebutuhan & Asesmen Diagnostik Awal
Mulailah setiap unit pembelajaran dengan pemetaan kemampuan awal siswa. Catat minat, kesiapan fisik maupun kognitif, serta sarana pendukung yang tersedia di lingkungan sekolah.

b) Pemanfaatan Alat Digital & Kecerdasan Buatan (AI) secara Etis
Gunakan asisten AI produktivitas untuk menyusun kerangka Alur Tujuan Pembelajaran (ATP), draf Modul Ajar, variasi ice-breaking, serta bank soal HOTS berbasis studi kasus nyata. Pastikan guru tetap menjadi kurator utama (human-in-the-loop) agar bahasa dan konteks tetap sesuai karakter siswa Indonesia.

c) Visualisasi Materi Menggunakan Desain Modern
Kemasan visual yang rapi sangat memengaruhi fokus pembaca dan peserta didik. Terapkan hierarki tipografi yang jelas, kontras warna yang nyaman di mata, dan tata letak kartu informasi (Bento Layout) agar poin-poin penting mudah dipindai dalam hitungan detik.

3. Checklist Evaluasi & Rubrik Keberhasilan
• Kejelasan tujuan belajar yang terukur di awal sesi.
• Aktivitas kolaboratif yang melibatkan seluruh siswa secara inklusif.
• Umpan balik formatif cepat menggunakan instrumen digital atau lembar observasi terstruktur.
• Refleksi akhir sesi untuk mengukur pemahaman konseptual siswa.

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

export default async function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Metode tidak diizinkan. Gunakan POST.' });
  }

  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ error: 'Origin tidak diizinkan.' });
  }

  const body = parseBody(req.body);
  const topic = String(body.topic || '').trim().slice(0, 240);
  const category = String(body.category || 'EduTech & AI').trim().slice(0, 80);
  const targetKeyword = String(body.targetKeyword || '').trim().slice(0, 200);

  if (!topic) {
    return res.status(400).json({ error: 'Topik artikel wajib diisi.' });
  }

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(200).json({
      article: buildFallbackArticle(topic, category, targetKeyword),
      mode: 'template',
    });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      store: false,
      system_instruction:
        'Anda adalah penulis editorial pendidikan senior & pakar SEO Indonesia. Tulis artikel mendalam 650–900 kata berbahasa Indonesia yang natural, informatif, bebas clickbait, 100% patuh kebijakan Google AdSense, memiliki poin bernomor terstruktur, tips praktis, serta bagian FAQ di akhir. Gunakan teks bersih (tanpa tag HTML mentah) dengan baris baru yang rapi.',
      input: `Tuliskan artikel lengkap SEO untuk topik: "${topic}", kategori: "${category}", target kata kunci: "${targetKeyword || topic}".`,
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
      return res.status(200).json({ article: parsed, mode: 'gemini' });
    }
    return res.status(200).json({
      article: buildFallbackArticle(topic, category, targetKeyword),
      mode: 'template',
    });
  } catch (err) {
    console.error('AI article generation fallback triggered:', err instanceof Error ? err.message : 'unknown');
    return res.status(200).json({
      article: buildFallbackArticle(topic, category, targetKeyword),
      mode: 'template',
    });
  }
}
