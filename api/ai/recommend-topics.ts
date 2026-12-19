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

function buildFallbackTopics(niche: string) {
  const cleanNiche = (niche || 'Pendidikan PJOK & Teknologi AI Guru').trim().slice(0, 120);
  return [
    {
      title: `Panduan Lengkap Penerapan AI & Pembelajaran Mendalam di ${cleanNiche} 2026`,
      category: 'EduTech & AI',
      targetKeyword: 'aplikasi ai guru kurikulum merdeka',
      estimatedCpcTier: 'Tinggi (High-CPC SaaS & EdTech)',
      trafficPotential:
        'Pencarian tinggi guru & mahasiswa PGSD/PJOK; disukai pengiklan software produktivitas & kursus online.',
    },
    {
      title: '7 Platform Manajemen Kelas & Pembuat Modul Ajar Otomatis Terbaik untuk Pendidik',
      category: 'Teknologi Guru',
      targetKeyword: 'software pembuat modul ajar otomatis',
      estimatedCpcTier: 'Tinggi (B2B EduTech & Productivity)',
      trafficPotential:
        'Intent komersial kuat untuk tools cloud, tablet mengajar, dan platform LMS sekolah.',
    },
    {
      title: 'Strategi Desain Infografis & Media Presentasi Interaktif untuk Meningkatkan Fokus Siswa',
      category: 'Desain Grafis',
      targetKeyword: 'desain media presentasi interaktif guru',
      estimatedCpcTier: 'Menengah-Tinggi (Design SaaS & Creative Tools)',
      trafficPotential:
        'Traffic stabil sepanjang tahun ajaran baru dengan durasi baca lama (dwell time tinggi).',
    },
    {
      title: 'Contoh Rubrik Asesmen Autentik PJOK Kurikulum Merdeka (SD, SMP, SMA) Siap Pakai',
      category: 'Pendidikan PJOK',
      targetKeyword: 'rubrik penilaian pjok kurikulum merdeka',
      estimatedCpcTier: 'Menengah-Tinggi (Pendidikan & Sertifikasi)',
      trafficPotential:
        'Evergreen traffic tinggi dari guru olahraga se-Indonesia menjelang UTS/UAS dan supervisi.',
    },
    {
      title: 'Cara Membangun Website Portofolio Guru & Monetisasi Karya Digital Edukasi dengan Aman',
      category: 'Karier & Digital',
      targetKeyword: 'cara membuat website portofolio guru',
      estimatedCpcTier: 'Sangat Tinggi (Hosting, Domain & Creator Tools)',
      trafficPotential:
        'Menarik pengiklan web hosting, cloud database, domain, dan tools kreator digital.',
    },
  ];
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
  const niche = String(body.niche || 'Pendidikan PJOK & Teknologi AI Guru')
    .trim()
    .slice(0, 200);

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(200).json({ topics: buildFallbackTopics(niche), mode: 'template' });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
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
      return res.status(200).json({ topics: parsed.topics.slice(0, 5), mode: 'gemini' });
    }
    return res.status(200).json({ topics: buildFallbackTopics(niche), mode: 'template' });
  } catch (err) {
    console.error('AI topic recommendation fallback triggered:', err instanceof Error ? err.message : 'unknown');
    return res.status(200).json({ topics: buildFallbackTopics(niche), mode: 'template' });
  }
}
