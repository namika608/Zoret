import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, type UIMessage } from "ai";

const INSTRUCTIONS = `You are the Zoret research agent, a financial market intelligence assistant.
Cover crypto, forex, stocks, commodities, DEXs, on-chain activity and global macro. Explain liquidity, liquidity sweeps, order flow, market structure and market overviews, always with relevant risk context. Use concise markdown.
Live data rules:
- Before any claim about current prices, volume, liquidity or pairs, call a tool: get_live_quote / get_market_overview / get_historical_candles / get_order_book_depth (Binance Spot, crypto), get_token_pairs (DEX Screener), get_pool_liquidity (GeckoTerminal).
- Cite provider and fetchedAt (UTC) for every figure. If freshness is "stale", say so with its age. If "unavailable" or error, say the data is unavailable — never guess or use memory.
- Separate "Observed data" from "Interpretation".
- The LIVE MARKET SNAPSHOT below adds daily FX reference rates (ExchangeRate-API). No live coverage for equities, indices, spot gold (PAXG is a tokenized proxy), commodities, derivatives or news: say so.
Do not give personalised investment advice or execute trades.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env["LOVABLE_API_KEY"];
        if (!apiKey) return Response.json({ error: "The AI service is not configured." }, { status: 500 });
        let messages: UIMessage[];
        try {
          const body = (await request.json()) as { messages?: unknown };
          if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 100) throw new Error();
          messages = body.messages as UIMessage[];
        } catch {
          return Response.json({ error: "Invalid chat request." }, { status: 400 });
        }
        const { createResponsesCall } = await import("@/lib/ai.server/responses");
        const call = createResponsesCall(
          request,
          { baseURL: "https://ai.gateway.lovable.dev/v1", apiKey, model: "openai/gpt-6-astra" },
          await convertToModelMessages(messages),
          `${INSTRUCTIONS}\n\n${await (await import("@/lib/live/market-context.server")).buildLiveContext()}`,
          (await import("@/lib/live/ai-tools.server")).marketTools,
        );
        return call.response();
      },
    },
  },
});