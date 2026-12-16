# Rodando o J.A.R.V.I.S. no GitHub Codespaces

Assim o Jarvis roda inteiro num computador na nuvem do GitHub. No seu Mac você
só precisa do Chrome.

## 1. Fazer login no Claude (só na primeira vez)

No terminal da parte de baixo desta tela, digite:

```bash
claude
```

Escolha o login com a sua conta Claude, abra o link que aparecer, autorize e
cole o código de volta no terminal. Quando aparecer a tela de conversa do
Claude, digite `/exit` pra sair.

## 2. Ligar o Jarvis

```bash
npm start
```

O terminal mostra um endereço parecido com
`https://nome-do-seu-codespace-5173.app.github.dev`. Espere aparecer
`VITE ... ready` e abra esse endereço no **Chrome** (numa aba normal, não na
prévia de dentro do editor, porque ela bloqueia o microfone).

## 3. Usar

Clique em **INITIALISE**, permita o microfone e diga **"Hey Jarvis"**.

## Idioma

O Jarvis ouve e responde em **português do Brasil**. Pra ativar, diga
"Ei, Jarvis" ou "Oi, Jarvis". Pra usar em inglês, ligue com:

```bash
JARVIS_LANG=en-GB npm start
```

A voz é a do próprio Chrome em português. A do Google costuma ser feminina; se
quiser uma voz melhor, dá pra adicionar uma chave da ElevenLabs depois.

## Observações

- Pra desligar: `Ctrl + C` no terminal. O codespace desliga sozinho depois de
  um tempo parado. Pra voltar, abra-o de novo em github.com/codespaces e rode
  `npm start`.
- O plano gratuito do GitHub inclui algumas horas de Codespaces por mês.
  Apague o codespace quando não for mais usar.
- O que não funciona aqui: controlar o seu próprio Chrome, o celular e os
  servidores MCP do seu computador. Conversar por voz funciona normalmente.
- O endereço é privado: só abre logado na sua conta do GitHub.
