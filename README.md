# Crush Confession Web

Web tinh gon de to tinh crush bang mot la thu tuong tac.

## Chay thu

```powershell
python -m http.server 5173 --bind 127.0.0.1
```

Mo:

```text
http://127.0.0.1:5173/
```

## Doi ten va loi nhan

Mo `script.js`, sua cac dong trong `CONFIG`:

```js
const CONFIG = {
  crushName: "Le Ngoc Van Anh",
  yourName: "tui",
  headline: "Tui thich ban.",
  replyEndpoint: "",
  lines: [
    "Dong thu nhat...",
    "Dong thu hai..."
  ]
};
```

## Nhan cau tra loi

Day la web tinh nen khong co server rieng. De nhan cau tra loi khi ban ay bam nut, tao mot form tren Formspree roi dan endpoint vao `replyEndpoint` trong `script.js`.

Vi du:

```js
replyEndpoint: "https://formspree.io/f/xxxxxxx",
```

Neu muon gui cho crush bang dien thoai, deploy folder nay len Netlify, Vercel, GitHub Pages, hoac bat tunnel tam thoi bang cong cu ban dang dung.
