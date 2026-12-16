# Andrade Renova — site institucional

Site estático em HTML, CSS e JavaScript puros, gerado a partir de `src/` por um script Node sem dependências.
Os formulários usam duas funções da Vercel em `api/`.

## Páginas

| Endereço | Conteúdo |
|---|---|
| `/` | Home: banner, apresentação, serviços, obras em destaque, vídeos, orçamento, blog, contato |
| `/sobre/` | História, parceria, como trabalhamos, valores e diferenciais |
| `/servicos/` | Os seis serviços, cada um com orçamento já pré-selecionado |
| `/portfolio/` | Obras com filtros, galeria ampliada (teclado, gestos, tela cheia) e vídeo de etapas |
| `/blog/` e `/blog/<artigo>/` | Artigos |
| `/contato/` | Canais e formulário de contato |
| `/orcamento/` | Formulário de orçamento em três etapas, com fotos |
| `/privacidade/` | Política de privacidade |

## Estrutura

```
src/data/site.mjs        contatos, WhatsApp, Instagram, região, domínio
src/data/servicos.mjs    serviços
src/data/obras.mjs       obras do portfólio (e categorias dos filtros)
src/data/posts.mjs       artigos do blog
src/data/imagens.json    larguras das imagens (gerado por materiais/processar-imagens.py)
src/layout.mjs           <head>, SEO, cabeçalho, rodapé, ícones
src/pages.mjs            conteúdo de cada página
scripts/build.mjs        gera as páginas .html, sitemap.xml, robots.txt e assets/js/config.js
scripts/dev.mjs          servidor local com as funções de /api
api/orcamento.js         recebe o orçamento e envia o e-mail
api/contato.js           recebe o contato e envia o e-mail
api/_lib/notify.js       validação, anti-spam, e-mail (Resend) e WhatsApp (opcional)
assets/                  CSS, JS, imagens, vídeos, ícones
materiais/               originais (Instagram, prints do cliente) e script de imagens; não vai para o ar
```

As páginas `.html` na raiz e nas pastas são geradas. **Edite `src/` e rode o build**; não edite os `.html` direto.

## Rodar localmente

```
node scripts/build.mjs
node scripts/dev.mjs
```

Abra http://localhost:5510. Para testar os formulários sem enviar e-mail, crie `.env.local` com `NOTIFY_DRY_RUN=1`:
o e-mail é salvo em `.dev-emails/` para conferência. Em produção essa opção é ignorada.

## Manutenção

- **Nova obra:** salve as fotos em `assets/img/obras/` (ou ajuste `materiais/processar-imagens.py` e rode `python materiais/processar-imagens.py`), cadastre em `src/data/obras.mjs`, rode o build.
- **Novo artigo:** copie um bloco em `src/data/posts.mjs`, rode o build. O sitemap é atualizado sozinho.
- **Novo serviço:** copie um bloco em `src/data/servicos.mjs` e inclua o slug em `SERVICOS` de `api/orcamento.js`.
- **Contatos:** `src/data/site.mjs` (WhatsApp, e-mail, horário, domínio).

## Notificações dos formulários

Cadastre na Vercel (Project → Settings → Environment Variables) e faça um novo deploy:

| Variável | O que é |
|---|---|
| `RESEND_API_KEY` | Chave da API do [Resend](https://resend.com) |
| `NOTIFY_EMAIL_TO` | E-mail do proprietário que recebe os pedidos (vários separados por vírgula) |
| `NOTIFY_EMAIL_FROM` | Remetente de um domínio verificado no Resend, ex. `Site Andrade Renova <site@andraderenova.com.br>` |

Sem essas variáveis o formulário **não finge sucesso**: mostra que o envio automático não está ativo e oferece o WhatsApp com a mensagem preenchida.

**Aviso por WhatsApp (opcional, API oficial da Meta):** exige conta no WhatsApp Business Platform (Meta Business verificado),
um número dedicado registrado na Cloud API (não pode ser o mesmo usado no app do WhatsApp) e um modelo de mensagem aprovado
com 4 variáveis (nome, serviço, cidade, telefone). Depois cadastre `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`,
`WHATSAPP_TO`, `WHATSAPP_TEMPLATE` e `WHATSAPP_TEMPLATE_LANG`. A Meta cobra por conversa iniciada pela empresa.

Veja `.env.example`.

## Antes de publicar

- Confirme o domínio em `src/data/site.mjs` (`url`) e rode o build.
- Na Vercel, o `vercel.json` já define o build (`node scripts/build.mjs`) e URLs limpas.
