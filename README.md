# Al-Biruni AI Trading Analyzer

**Intelligent Gold Market Analysis** — dashboard analisis teknikal XAUUSD berbahasa Indonesia.

## Status saat ini

- Dashboard awal Next.js sudah tersedia.
- Mode **analisis saja**: tidak ada fungsi pengiriman order ke broker.
- Feed MT5 belum dikonfigurasi. Harga, candle, dan sinyal tetap kosong/WAIT sampai data asli terverifikasi.
- Endpoint pemeriksaan aplikasi: `/api/health`.
- Kontrak integrasi MT5: [docs/MT5-BRIDGE.md](docs/MT5-BRIDGE.md).

## Teknologi

- Next.js 15, React 19, TypeScript
- Lucide React
- Vercel untuk hosting aplikasi
- MetaTrader 5 sebagai sumber data pasar melalui bridge desktop/VPS

## Menjalankan secara lokal

Persyaratan: Node.js 20.9+ dan npm.

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Variabel lingkungan

Salin `.env.example` menjadi `.env.local` jika bridge sudah tersedia. Semua kredensial harus tetap di server. Jangan gunakan awalan `NEXT_PUBLIC_` untuk token.

## Validasi sebelum deployment

```bash
npm run typecheck
npm run lint
npm run build
```

## Roadmap

1. Integrasi MT5 Data Bridge read-only dengan autentikasi.
2. Penyimpanan candle dan status feed yang tahan restart/serverless.
3. Indikator multi-timeframe: EMA, RSI, MACD, ADX, ATR.
4. Struktur pasar, support/resistance, dan kalkulasi risk/reward.
5. Jurnal, backtest, dan statistik sinyal dengan metodologi transparan.

## Batasan penggunaan

Dashboard adalah alat bantu analisis dan edukasi, bukan nasihat keuangan. Skor confidence (jika kelak ditambahkan) adalah skor kesesuaian aturan analisis, bukan probabilitas profit. Pengguna tetap bertanggung jawab atas keputusan dan risiko trading.
