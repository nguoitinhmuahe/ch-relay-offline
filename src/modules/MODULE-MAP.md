# ch-relay 1.2.28 — module map

Bun xoá path gốc khi bundle. Tên dưới đây **suy từ nội dung** (đọc code từng module),
không phải tên gốc của tác giả. Bản máy đọc: `RENAME-MAP.json`.

| # | Dòng | File | Vai trò |
|---|---|---|---|
| 000 | 109 | `000-dpapi-ffi.js` | FFI `crypt32.dll` — DPAPI mã hoá credential |
| 001 | 270 | `001-sqlite-schema.js` | Schema + trigger `enforce_share_user_token_limit` |
| 002 | 147 | `002-string-table-b64.js` | Bảng chuỗi obfuscation |
| 003 | 481 | `003-rate-limit-ban.js` | Ban `OneAPI/NewAPI/Sub2API/VoAPI` UA |
| 004 | 154 | `004-tool-pad-transform.js` | Pad tool-call |
| 005 | 526 | `005-response-sse-parser.js` | Parse SSE từ upstream |
| 006 | 40 | `006-policy-ready-guard.js` | Chặn khi policy chưa load |
| 007 | 24 | `007-model-alias.js` | Tra `model_alias` → wire model |
| 008 | 542 | `008-session-header-id.js` | Header session/thread ID |
| 009 | 354 | `009-provider-registry.js` | Registry provider |
| 010 | 87 | `010-account-pool-select.js` | Chọn account theo score/session |
| 011 | 80 | `011-openai-wire-shape.js` | Shape item kiểu OpenAI |
| 013 | 7197 | `013-model-catalog.js` | **Catalog 40+ model** (27% source) |
| 014 | 96 | `014-upstream-route.js` | `upstreamVps` / `upstreamKey` routing |
| 015 | 170 | `015-oauth-chatgpt.js` | OAuth ChatGPT |
| 016 | 476 | `016-error-normalize.js` | Chuẩn hoá lỗi upstream |
| 017 | 89 | `017-json-schema-error-map.js` | Map lỗi schema |
| 018 | 918 | `018-error-normalize-2.js` | Regex phân loại lỗi |
| 019 | 379 | `019-session-header-id-2.js` | Giả UA `codex_cli_rs/0.163.0` |
| 020 | 84 | `020-upstream-auth-headers.js` | Header auth tới upstream |
| 021 | 221 | `021-quota-header-parse.js` | Đọc `x-codex-*-used-percent` |
| 022 | 352 | `022-autocut-trim-body.js` | **Trim/dedupe body** |
| 023 | 1428 | `023-usage-aggregate-reports.js` | Thống kê usage |
| 024 | 441 | `024-admin-html-pages.js` | HTML admin |
| 025 | 131 | `025-openai-wire-shape-2.js` | wire shape |
| 026 | 1362 | `026-response-stream-autocut.js` | **AUTOCUT + `synthetic_autocut`** |
| 027 | 51 | `027-oauth-antigravity.js` | Antigravity OAuth |
| 029 | 92 | `029-opencode-provider.js` | OpenCode Zen/Go |
| 030 | 102 | `030-provider-registry-2.js` | registry |
| 031 | 248 | `031-antigravity-http.js` | HTTP Antigravity |
| 032 | 257 | `032-antigravity-http-2.js` | HTTP Antigravity |
| 033 | 152 | `033-json-schema-defs.js` | JSON schema |
| 034 | 76 | `034-antigravity-thinking.js` | thought signature |
| 035 | 494 | `035-refusal-content-map.js` | Map refusal |
| 036 | 140 | `036-gemini-stream-map.js` | Stream Gemini |
| 037 | 265 | `037-safety-block-map.js` | Safety block map |
| 038 | 44 | `038-opencode-provider-2.js` | provider variant |
| 040 | 166 | `040-opencode-provider-4.js` | provider variant |
| 041 | 159 | `041-sql-label-translate.js` | Dịch nhãn SQL |
| 042 | 205 | `042-error-message-map.js` | Map message lỗi |
| 043 | 142 | `043-sql-label-translate-2.js` | SQL |
| 044 | 129 | `044-stats-worker-spawn.js` | Spawn stats worker |
| 045 | 272 | `045-telemetry-upload.js` | `POST /v1/telemetry` |
| 046 | 453 | `046-usage-writer.js` | **Ghi bảng `usage`** |
| 047 | 86 | `047-announcements.js` | `/v1/announcements` |
| 048 | 944 | `048-policy-verify-apply.js` | **Verify + áp policy Ed25519** |
| 049 | 168 | `049-windows-launcher.js` | `Wscript.Shell`, `whoami.exe` |
| 050 | 209 | `050-license-activate-api.js` | `/dl/agent`, `x-ch-license` |
| 051 | 38 | `051-agent-spawn.js` | spawn `agent.exe` |
| 052 | 185 | `052-client-fingerprint.js` | `Mn()` — hash client info |
| 053 | 233 | `053-tool-pad-transform-2.js` | pad |
| 055 | 59 | `055-provider-registry-3.js` | registry |
| 056 | 15 | `056-house-rules-md.js` | require `house-rules.md` |
| 057 | 374 | `057-codex-config-write.js` | **Ghi `config.toml`** |
| 058 | 166 | `058-codex-sync-catalog.js` | `ch-relay-catalog.json` |
| 059 | 424 | `059-license-activate-api-2.js` | Admin API license |
| 060 | 163 | `060-stream-terminal-events.js` | terminal events |
| 061 | 240 | `061-type-guards.js` | type guards |
| 065–067 | 3 | `065..067-share-install-scripts.js` | require install scripts |
| 068 | 176 | `068-share-credential.js` | share credential |
| 069 | 94 | `069-share-upstream-token.js` | share token |
| 070 | 356 | `070-account-pool-select-2.js` | **Pool + `requireProMax`** |
| 071 | 2068 | `071-admin-dashboard.js` | **Dashboard + `x40Multiplier`** |
| 072 | 548 | `072-request-rewrite.js` | Rewrite request |
| 073 | 187 | `073-stream-terminal-events-2.js` | terminal events |
| 074 | 679 | `074-refusal-content-map-2.js` | refusal |
| 075 | 2924 | `075-request-dispatcher.js` | **Lõi dispatch** |
| 076 | 62 | `076-node-bootstrap.js` | `unhandledRejection` handler |
| 077 | 120 | `077-admin-users.js` | `admin_users` CRUD |
| 078 | 147 | `078-admin-console-serve.js` | Serve admin console |
| 079 | 77 | `079-windows-launcher-2.js` | launcher |
| 080 | 260 | `080-service-install.js` | **Entry + CLI + service install** |

## Stub (3–18 dòng, chỉ `require`)

`012`, `028`, `039`, `054`, `062`, `064` — module rỗng/khoá.

## Kiểm chéo

| Tín hiệu | File |
|---|---|
| `synthetic_autocut` | `026-response-stream-autocut.js` |
| `CREATE TRIGGER` | `001-sqlite-schema.js` |
| `x40Multiplier` | `071-admin-dashboard.js` |
| `gpt-6-astra` | `013-model-catalog.js` |
| `CryptProtectData` | `000-dpapi-ffi.js` |

81/81 parse sạch.
