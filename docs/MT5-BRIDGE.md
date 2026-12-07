# MT5 Data Bridge Contract

Al-Biruni AI reads market data only. It does not send orders to MetaTrader 5.

## Planned architecture

MetaTrader 5 terminal (desktop/VPS) -> local Python bridge or MT5 Expert Advisor -> authenticated HTTPS endpoint -> Al-Biruni API -> analysis engine.

The bridge must run on a machine where the MT5 terminal is logged in and connected to the broker. Vercel cannot directly access a user's desktop terminal.

## Minimum candle payload

```json
{
  "symbol": "XAUUSD",
  "timeframe": "M5",
  "timestamp": "2026-12-07T00:00:00Z",
  "open": 0,
  "high": 0,
  "low": 0,
  "close": 0,
  "tick_volume": 0,
  "spread": 0,
  "source": "MT5"
}
```

Values above are schema examples only, not market prices.

## Security requirements

- Authenticate bridge requests with a server-side token.
- Keep MT5_BRIDGE_TOKEN out of browser code and never use NEXT_PUBLIC_.
- Use HTTPS in production, validate symbol/timeframe and payload bounds.
- Reject stale candles and duplicate timestamps.
- Do not accept trade/order execution commands.
- Clearly expose source timestamp and connection freshness in the UI.

## Initial connection status

The dashboard remains in WAIT state until a real bridge is configured and verified. No synthetic price data is labelled as live.
