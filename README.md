## フロントエンドエンジニアのためのHotwire入門

これは「フロントエンドエンジニアのためのHotwire入門」のデモサイトです。
[Next.js](https://nextjs.org/)をベースに作ってあります。

## Getting Started

プロジェクトルートに`.env.local`ファイルを作成します。内容は下記の通りです。
（秘密鍵が必要なサービスは使っていないので、このままで大丈夫です！）
```bash
URL=http://localhost:3000
DATABASE_DELAY=0
```

開発用サーバ(Next.js)は下記のコマンドで起動します。

```bash
npm run dev
```

EJS(Hotwire)側を編集した時にTailwind CSSのスタイルを自動更新するには、下記のコマンドを実行します。

```bash
npm run hotwire-dev
```

ブラウザで [http://localhost:3000](http://localhost:3000)にアクセスして結果を見ます。

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Learn More

1. [プロジェクト構成](docs-draft/project-setup.md)

## Deploy (Kamal + GHCR)

Production deploys run via GitHub Actions (`.github/workflows/deploy.yml`) with Kamal **2.13.0**, pushing `ghcr.io/naofumi/hotwire-and-next`.

### Local `kamal deploy` from a laptop

1. Install the same Kamal version: `gem install kamal -v 2.13.0`
2. Create a GitHub personal access token with `read:packages` and `write:packages`.
3. Put the token in `.kamal/registry_password.key` (gitignored), **or** export it:

```bash
export KAMAL_REGISTRY_PASSWORD=ghp_...   # PAT with read/write:packages
kamal deploy
```

`.kamal/secrets` prefers `KAMAL_REGISTRY_PASSWORD` from the environment and falls back to `.kamal/registry_password.key`.

The VPS pulls via Kamal's registry login during deploy. Because this repository is public, making the GHCR package **public** is the simplest way to allow pulls without a long-lived pull token on the server; a private package still works as long as deploy credentials can read it.
