# Pages Router: React's inline Suspense scripts get no CSP nonce

```sh
npm install
npm run build && npm start
curl -s http://localhost:3000/
```

The HTML has two inline React scripts without a nonce (`$RT` and `$RB`/`$RV`/`$RC`), while Next's own scripts and `__NEXT_DATA__` have one.
