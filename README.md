# ClipVault MCP — 7-Platform URL-to-Markdown Reader & Personal Knowledge Vault

[![ClipVault MCP connector](https://glama.ai/mcp/connectors/cc.antmoo.vault/clip-vault/badges/score.svg)](https://glama.ai/mcp/connectors/cc.antmoo.vault/clip-vault)

**ClipVault** ([vault.antmoo.cc](https://vault.antmoo.cc)) turns any YouTube video, WeChat MP article, Xiaohongshu note, Bilibili video (`b23.tv` supported), Douyin video, Reddit thread, X post, or web page into clean Obsidian-ready YAML Markdown — archived permanently with **SQLite FTS5** search and a **personal Streamable HTTP MCP server** for Claude Desktop, Cursor, and Antigravity.

> **Try live with zero login (6 free/day):** [https://vault.antmoo.cc](https://vault.antmoo.cc)  
> **Free tier:** 30 permanent archived clips + personal `/mcp` Bearer token + `/read/<url>` reader prefix + 1-click Obsidian `.zip` export (never locked in).

---

## Why ClipVault?

- **Works where generic readers fail**: `r.jina.ai` and standard scrapers struggle with YouTube multi-language captions, WeChat MP full text + images, Xiaohongshu notes + photos + top comments, Bilibili subtitles + comments, Douyin, Reddit, and X.
- **Accepts raw mobile share text**: Paste copied share strings directly from Xiaohongshu, Bilibili, Douyin, or WeChat — ClipVault extracts the URL and resolves `b23.tv` short links automatically.
- **Progressive-disclosure MCP tools**: Only 3 focused tools (`save_clip`, `search_clips`, `get_clip`) so agents keep context lean and avoid prompt-cache bloat.
- **Own your data**: Export any single clip as `.md` or download your entire archive as an Obsidian-ready `.zip` anytime.

---

## Quickstart 1: Remote Streamable HTTP (Recommended)

1. Get your free personal token at [https://vault.antmoo.cc/app](https://vault.antmoo.cc/app) (passwordless 6-digit email code).
2. Add this to **Claude Desktop**, **Cursor**, or **Antigravity**:

```json
{
  "mcpServers": {
    "clipvault": {
      "url": "https://vault.antmoo.cc/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_CLIPVAULT_TOKEN"
      }
    }
  }
}
```

## Quickstart 2: Zero-Config `/read/` URL-to-Markdown Prefix

Prepend `https://vault.antmoo.cc/read/` to any URL in your browser, `curl`, or AI agent prompt:

```bash
curl "https://vault.antmoo.cc/read/https://www.youtube.com/watch?v=VIDEO_ID"

# With personal Bearer token for higher daily quota:
curl -H "Authorization: Bearer YOUR_CLIPVAULT_TOKEN" \
  "https://vault.antmoo.cc/md?url=https://mp.weixin.qq.com/s/ARTICLE_ID"
```

## Quickstart 3: Local stdio Bridge (Legacy Clients)

For MCP clients that only support stdio servers (requires Node.js 18+, zero npm dependencies):

```json
{
  "mcpServers": {
    "clipvault": {
      "command": "node",
      "args": ["/path/to/clipvault-mcp/index.mjs"],
      "env": {
        "CLIPVAULT_TOKEN": "YOUR_CLIPVAULT_TOKEN"
      }
    }
  }
}
```

---

## MCP Tools

| Tool | Arguments | Description |
| :--- | :--- | :--- |
| `save_clip` | `url` (required), `tags?` | Archive a URL (or mobile share string) from YouTube, WeChat MP, Xiaohongshu, Bilibili, Douyin, Reddit, X, or web into Obsidian YAML Markdown. |
| `search_clips` | `query?`, `platform?`, `limit?` | Instant SQLite FTS5 full-text search (EN + CJK) returning compact titles & snippets. |
| `get_clip` | `clip_id` (required) | Retrieve the full archived Markdown and metadata for a specific clip. |

---

## Discovery Metadata

- AI Catalog: `https://vault.antmoo.cc/.well-known/ai-catalog.json`
- Server Card: `https://vault.antmoo.cc/mcp/server-card.json`
- `llms.txt`: `https://vault.antmoo.cc/llms.txt`

## License

MIT
