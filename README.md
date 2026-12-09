<!-- studio-header:start -->
<div align="center">

<a href="https://github.com/panghuli-studio"><img src="https://avatars.githubusercontent.com/u/314172019?v=4" alt="ai-relay-docs" width="88" height="88"></a>

# ai-relay-docs

**ai-relay 用户文档**

<a href="https://relay.panghuli.tech/docs/">线上文档</a> · <a href="#development">开发</a> · <a href="#deployment">部署</a> · <a href="#documentation">文档</a> · <a href="#support">支持</a>

<a href="https://github.com/phenix3443/ai-relay-docs/actions/workflows/deploy.yml"><img src="https://github.com/phenix3443/ai-relay-docs/actions/workflows/deploy.yml/badge.svg" alt="Build docs"></a>

</div>
<!-- studio-header:end -->

<a id="overview"></a>

## 项目介绍

ai-relay 的用户文档，VitePress 构建，线上地址 <https://relay.panghuli.tech/docs/>。

<a id="development"></a>

## 开发

```bash
npm ci
npm run dev     # 本地预览
npm run build   # 产物在 docs/.vitepress/dist
npm run check:seo  # 构建后检查 canonical、sitemap、标题描述、OG 和结构化数据
```

<a id="deployment"></a>

### 部署

推送 `main` 后 GitHub Actions 把构建产物推到 `dist` 分支。集群里的 nginx 不自动跟随：
上线新版本要把 ai-relay 仓库 `k8s/docs.yaml` 里的 `DOCS_REF` 改成新的 `dist` 提交。

`config.mts` 的 `base` 必须是 `/docs/`，和隧道的路径规则、nginx 的目录一致。

<a id="documentation"></a>

## 文档

| 目录 | 内容 |
| --- | --- |
| [docs/guide/](docs/guide/) | 快速开始、订阅与余额、常见问题、联系我们 |
| [docs/clients/](docs/clients/) | Claude Code、Codex、CC Switch 接入说明 |
| [docs/.vitepress/](docs/.vitepress/) | 站点配置和主题 |

<a id="support"></a>

## 支持

<!-- studio-support:start -->
<div align="center">

<a href="https://github.com/sponsors/panghuli-studio"><img src="https://img.shields.io/badge/GitHub-Sponsors-30363d?style=for-the-badge&amp;logo=githubsponsors&amp;logoColor=EA4AAA" alt="GitHub Sponsors" height="28"></a>
<a href="https://paypal.me/phenix3443"><img src="https://img.shields.io/badge/PayPal-00457C?style=for-the-badge&amp;logo=paypal&amp;logoColor=white" alt="PayPal" height="28"></a>
<a href="https://panghuli-studio.github.io/.github/sponsor/?open=wechat"><img src="https://img.shields.io/badge/WeChat-07C160?style=for-the-badge&amp;logo=wechat&amp;logoColor=white" alt="WeChat Pay" height="28"></a>
<a href="https://panghuli-studio.github.io/.github/sponsor/?open=alipay"><img src="https://img.shields.io/badge/Alipay-1677FF?style=for-the-badge&amp;logo=alipay&amp;logoColor=white" alt="Alipay" height="28"></a>

</div>
<!-- studio-support:end -->
