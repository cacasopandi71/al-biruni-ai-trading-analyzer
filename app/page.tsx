import { Activity, BarChart3, Cable, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

const metrics = [
  { label: "Harga XAUUSD", value: "—", note: "Menunggu koneksi data MT5" },
  { label: "Perubahan harian", value: "—", note: "Belum tersedia" },
  { label: "Tren dominan", value: "—", note: "Menunggu analisis multi-timeframe" },
  { label: "Kondisi pasar", value: "WAIT", note: "Tidak ada sinyal tanpa data valid" },
];

export default function Home() {
  return <div className="shell">
    <header className="topbar">
      <div className="brand"><div className="brandmark">۞</div><div><div className="brandname">AL-BIRUNI AI</div><div className="tagline">INTELLIGENT GOLD MARKET ANALYSIS</div></div></div>
      <div className="status"><span className="dot"/> MT5 BRIDGE · DISCONNECTED</div>
    </header>
    <main>
      <div className="eyebrow">MARKET INTELLIGENCE / XAUUSD</div>
      <h1 className="heading">Analisis Pasar Emas</h1>
      <div className="subheading">Dashboard analisis teknikal multi-timeframe berbasis data MetaTrader 5.</div>
      <section className="grid">{metrics.map((m)=><article className="panel" key={m.label}><div className="metric-label">{m.label}</div><div className="metric-value">{m.value}</div><div className="metric-note">{m.note}</div></article>)}</section>
      <section className="content">
        <article className="panel">
          <div className="panel-head"><div><div className="panel-title">Grafik & Struktur Harga</div><div className="metric-note">XAUUSD · Candlestick feed MT5</div></div><div className="timeframes">{["M1","M5","M15","M30","H1","H4","D1"].map((t,i)=><span className={i===2?"active":""} key={t}>{t}</span>)}</div></div>
          <div className="chart-placeholder"><div><BarChart3 size={27} color="#d6ad57"/><strong>Data grafik belum terhubung</strong><p>Grafik akan menampilkan candle asli dari MT5 setelah MT5 Data Bridge aktif. Tidak ada harga atau candle simulasi yang ditampilkan sebagai data live.</p></div></div>
          <div className="signal"><div className="signal-top"><span className="panel-title">AI Market Signal</span><span className="wait">● WAIT / NO TRADE</span></div><p>Analisis belum dapat menghasilkan sinyal karena feed harga MT5 belum tersambung. Sistem tidak akan mengarang entry, stop loss, take profit, atau confidence score.</p><div className="rows"><div className="rowbox"><small>ENTRY ZONE</small><b>—</b></div><div className="rowbox"><small>STOP LOSS</small><b>—</b></div><div className="rowbox"><small>TAKE PROFIT</small><b>—</b></div><div className="rowbox"><small>RISK / REWARD</small><b>—</b></div></div></div>
        </article>
        <aside>
          <article className="panel"><div className="panel-head"><span className="panel-title">Status Sistem</span><Activity size={16} color="#d6ad57"/></div>
            <div className="rows"><div className="rowbox"><small><Cable size={12}/> DATA MT5</small><b style={{color:"#d6ad57"}}>OFFLINE</b></div><div className="rowbox"><small><ShieldCheck size={12}/> RISK ENGINE</small><b>READY</b></div><div className="rowbox"><small><Sparkles size={12}/> AI ANALYZER</small><b>STANDBY</b></div><div className="rowbox"><small><TrendingUp size={12}/> SIGNAL ENGINE</small><b>WAIT</b></div></div>
          </article>
          <article className="panel" style={{marginTop:14}}><div className="panel-head"><span className="panel-title">Indikator Teknikal</span><BarChart3 size={16} color="#d6ad57"/></div>{["EMA 20 / 50 / 200","RSI 14","MACD 12,26,9","ADX 14","ATR 14","Support & Resistance"].map(x=><div key={x} style={{display:"flex",justifyContent:"space-between",padding:"11px 0",borderBottom:"1px solid #242b35",fontSize:11}}><span>{x}</span><span className="muted">Menunggu data</span></div>)}</article>
        </aside>
      </section>
      <div className="footer">AL-BIRUNI AI TRADING ANALYZER · MODE ANALISIS SAJA · Tidak mengeksekusi transaksi. Informasi bersifat edukatif dan bukan nasihat keuangan. Keputusan dan risiko transaksi sepenuhnya menjadi tanggung jawab pengguna.</div>
    </main>
  </div>;
}