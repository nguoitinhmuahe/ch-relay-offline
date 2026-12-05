# ch-relay — Codex chạy local

**Chức năng** có thể **10x-20x** quota codex.
đây là tool bán trên telegram, mình chỉ tải về và opensource.

## Dùng ngay (Windows)

1. Vào tab **Releases** của repo này, tải `ch-relay.exe`.
2. Double-click file vừa tải.
3. Trình duyệt tự mở dashboard. Không cần dán key.

Xong. Để cửa sổ đen mở khi đang code. Đóng cửa sổ là tắt tool.

Lần đầu Windows có thể hiện SmartScreen → **More info** → **Run anyway**.

---

## Gắn vào Codex

Tự động. Lần đầu chạy exe, tool tự làm:

- import login Codex sẵn có trên máy (`~/.codex/auth.json`) vào pool;
- ghi `~/.codex/config.toml`: `openai_base_url = "http://127.0.0.1:11500/v1"` + `model_catalog_json`;
- ghi catalog model và block `AGENTS.md` trong `~/.codex`.

Mở lại Codex / ChatGPT app là chạy qua relay. Gỡ bằng `ch-relay unsync`.

Muốn tắt: `CH_NO_CODEX_SYNC=1` (không tự ghi config), `CH_NO_AUTO_IMPORT=1` (không tự import login).

Base URL (nếu muốn dán tay):

```
http://127.0.0.1:11500/v1
```

Dashboard (xem token, request, model):

```
http://127.0.0.1:11500/
```

---

## Không chạy được?

- Tải đúng file trong **Releases**.
- Cổng `11500` đang bị app khác giữ → tắt app đó, bật lại exe.
- Antivirus nuốt file → thêm exception cho thư mục chứa exe.
- Vẫn chết → mở **Issues**, ghi Windows mấy, dán vài dòng cửa sổ đen (che token).

---

Dùng được thì **star** giúp tớ nhé.

## Donate

Mình làm miễn phí cho cộng đồng. Donate = bản mới, fix nhanh, không bỏ giữa chừng.

**MB BANK** | _(00669607338888)_
Link QR https://files.catbox.moe/jcnlrf.jpg
Cảm ơn trước. Dùng không donate cũng được — đừng quên star repo.

---
