import { createHmac, timingSafeEqual } from 'node:crypto';

// Login admin. Password TIDAK ada dalam kod: ia duduk di Vercel (Environment Variables).
//   ADMIN_PASSWORD  password admin
//   ADMIN_SECRET    teks rawak panjang (sekurang-kurangnya 32 aksara) untuk tandatangan sesi
// GET = semak sesi, POST { password } = login, DELETE = logout.

const COOKIE = '__Host-admin';
const TEMPOH = 30 * 24 * 60 * 60; // sesi 30 hari
const TINGKAP = 15 * 60 * 1000;
const HAD_IP = 5; // salah dari satu rangkaian
const HAD_SEMUA = 30; // salah dari semua orang
// Kiraan dalam memori server. Had yang merentas server dibuat dengan Rate Limit di Vercel Firewall.
let salah = [];

const mac = (kunci, teks) => createHmac('sha256', kunci).update(teks).digest();
const sama = (kunci, a, b) => timingSafeEqual(mac(kunci, a), mac(kunci, b));
// Password masuk sekali dalam tandatangan: tukar password, semua sesi lama terus mati.
const tanda = (secret, password, tamat) => mac(secret, `${tamat}|${password}`).toString('base64url');
const kuki = (nilai, umur) => `${COOKIE}=${nilai}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${umur}`;

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const balas = (status, data) => res.status(status).json(data);
  const password = process.env.ADMIN_PASSWORD || '';
  const secret = process.env.ADMIN_SECRET || '';
  if (!password || secret.length < 32) return balas(503, { ok: false, sebab: 'setup' });

  if (req.method === 'GET') {
    const nilai = (req.headers.cookie || '').split('; ').find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1) || '';
    const [tamat, t = ''] = nilai.split('.');
    return balas(200, { ok: Number(tamat) > Date.now() && sama(secret, t, tanda(secret, password, tamat)) });
  }
  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', kuki('', 0));
    return balas(200, { ok: false });
  }
  if (req.method !== 'POST') return balas(405, { ok: false });

  const kini = Date.now();
  const ip = String(req.headers['x-real-ip'] || '');
  salah = salah.filter((s) => kini - s.masa < TINGKAP);
  if (salah.length >= HAD_SEMUA || salah.filter((s) => s.ip === ip).length >= HAD_IP) return balas(429, { ok: false, sebab: 'had' });

  let cubaan;
  try { cubaan = req.body?.password; } catch { return balas(400, { ok: false }); }
  if (typeof cubaan !== 'string' || cubaan.length > 200 || !sama(secret, cubaan, password)) {
    salah.push({ ip, masa: kini });
    return balas(401, { ok: false, sebab: 'salah' });
  }
  salah = salah.filter((s) => s.ip !== ip);
  const tamat = kini + TEMPOH * 1000;
  res.setHeader('Set-Cookie', kuki(`${tamat}.${tanda(secret, password, tamat)}`, TEMPOH));
  return balas(200, { ok: true });
}
