# Cosmic Bingo RPG — versão 2

Aplicação web responsiva para Chrome, Safari, Firefox e navegadores móveis modernos.

## O que inclui
- Cartela 5x5 individual, persistida no servidor pelo nome do personagem.
- Três opções de avatar originais geradas no navegador a partir do nome digitado (Cosmic, Tech e Shadow).
- Sorteio compartilhado em tempo real via Socket.IO.
- 30 brindes editáveis.
- Cada um dos primeiros 30 números sorteados recebe um brinde aleatório sem repetição.
- Histórico público de números e brindes.
- Controles administrativos para iniciar, pausar, finalizar e reiniciar o evento.
- Painel do Magneto protegido por senha.

## Rodar localmente
1. Instale Node.js 18 ou superior.
2. Extraia o ZIP e abra o terminal na pasta.
3. Execute `npm install`.
4. Configure a senha administrativa:
   - macOS/Linux: `ADMIN_PASSWORD="sua-senha-forte" npm start`
   - Windows PowerShell: `$env:ADMIN_PASSWORD="sua-senha-forte"; npm start`
5. Abra `http://localhost:3000`.

## Colocar online e obter um link público
O ZIP não é, por si só, um site hospedado. Para ter um link que qualquer pessoa abra no Chrome/Safari, publique esta aplicação em um host que execute Node.js e suporte WebSockets (por exemplo, Render, Railway ou outro serviço compatível).
- Envie o projeto para um repositório Git.
- Crie um serviço Web Node no provedor.
- Comando de instalação: `npm install`
- Comando de inicialização: `npm start`
- Configure a variável secreta `ADMIN_PASSWORD`.
- Para preservar os dados em hospedagem Render paga: adicione um Persistent Disk com mount path `/var/data` e configure `DATA_DIR=/var/data`. O servidor desta versão já suporta essa configuração.
- O plano gratuito pode ser usado para testar o link, mas o serviço pode dormir após inatividade e o armazenamento local é temporário; não use para um evento oficial que dependa de cartelas e resultados persistentes.
- Use armazenamento persistente/volume ou banco de dados. O arquivo `data.json` pode ser apagado em hospedagens efêmeras se não houver disco persistente.
- Ative HTTPS e teste com várias pessoas antes do evento.

## Observações importantes
- A cartela é recuperada pelo nome do personagem. Para evitar que outra pessoa use o mesmo nome e assuma a cartela, a versão pública definitiva deve ter autenticação ou um código individual de jogador.
- A senha do Magneto deve ser definida como variável de ambiente no host, nunca no código.
- As imagens de perfil são avatares originais geométricos; não são retratos oficiais de personagens Marvel/DC.
- Para uso público, acrescente proteção contra abuso, backup, política de privacidade e banco de dados. O protótipo salva estado em `data.json`.
- Não use personagens/logotipos oficiais sem verificar direitos de uso.
