# Reconciliação da versão pública da UNIU

## Evidência verificada

- `https://uniu.love` serve um cliente Expo/Bluesky compilado em
  `/var/www/uniu`, com `app.bsky.notification` e rotas `/notifications`.
- O serviço de domínio em `:4310` é o pacote `domain-update-communities-v4` e
  expõe contratos `/v1/*`; ele não é o servidor local `/api/*` usado pelo
  protótipo validado neste repositório.
- A versão local validada usa `notifications.js`, `server.js` e o contrato
  `/api/notifications`. Ela não deve substituir cegamente o frontend público,
  que possui outra árvore de assets e outro backend.

## Regra de deploy

Não copiar o diretório `outputs/dating-premium` para `/var/www/uniu` como se
fosse um build compatível. O próximo deploy deve integrar o comportamento no
cliente Expo público ou publicar o protótipo em uma origem de staging distinta,
com healthcheck e rollback verificáveis.

## Critério específico de notificações

O estado vazio deve ser renderizado somente quando a resposta filtrada para o
usuário atual tiver zero itens. Com itens, o placeholder vazio e qualquer
componente legado devem ser removidos. Esse comportamento já está implementado
no protótipo local em `notifications.js`, commit `d3132ca`; ainda não é uma
prova de publicação no domínio público.

## Próxima integração segura

1. Identificar o repositório fonte do cliente Expo que produz os assets de
   `/var/www/uniu/static/_expo`.
2. Mapear o contrato de notificações do cliente público para o serviço de
   domínio/Postgres, preservando a leitura nativa do Bluesky quando aplicável.
3. Implementar o estado vazio como estado derivado da lista filtrada, com teste
   de regressão para `itens > 0` e `itens = 0`.
4. Gerar build em staging, validar desktop/mobile no navegador interno e só
   então preparar backup, troca atômica e rollback no host público.
