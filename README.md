# Superbol — A Invasão de Geleca

Jogo original de navegador para crianças em idade pré-escolar. Superbol precisa salvar a cidade das gosmas roxas de Geleca usando seu escudo e superbolas.

## Status atual
Menu principal publicado como prévia de design, antes da implementação das fases. O botão Jogar abre um aviso de que a aventura está em preparação; Ouvir história usa a voz do navegador quando disponível. Os personagens foram adaptados para a página pública sem dados pessoais.

## Objetivo do MVP
Uma aventura curta de três fases, com comandos de um toque, personagens grandes, instruções em português, recompensas visuais, sem cronômetro punitivo, vidas limitadas, anúncios, compras, cadastro ou coleta de dados. Prioridade: tablets Android antigos em modo paisagem, com suporte também a telas verticais e computador.

## Roadmap por sprints

| Sprint | Entrega | Critério de aceite |
| --- | --- | --- |
| 0 — Planejamento | Visão, backlog, arquitetura e critérios de aceite | Escopo do MVP documentado e cada sprint registrada como issue |
| 1 — Primeiro nível jogável | Menu, ciclo de jogo, personagem, cenário e caça às gosmas | Iniciar com um toque, acertar 8 gosmas, concluir e jogar de novo sem recarregar |
| 2 — Superescudo | Segunda fase: rebater 5 bolas de gosma com um botão grande | Toda gosma pode ser rebatida; sem perder vidas; transição entre fases |
| 3 — Confronto com Geleca | Terceira fase: lançar superbolas tocando em Geleca | 5 acertos, tela de vitória, replay da aventura, progressão nas 3 fases |
| 4 — Acabamento e publicação | Áudio, instruções faladas, offline, ícone e GitHub Pages | Experiência completa em Android, som desligável, carregamento e instalação quando suportados |
| 5 — Validação e melhorias | Teste no tablet real e feedback da criança | Corrigir problemas de toque, legibilidade e velocidade; aprovar versão 1.0 |

A duração de cada sprint é indicativa: uma entrega pequena por ciclo, revisão ao final e início da próxima após testar. A Sprint 1 pode ser experimentada antes de desenvolver os níveis seguintes.

## Arquitetura
- HTML5, CSS e JavaScript sem frameworks ou dependências externas.
- Canvas 2D para cenário, personagens, alvos e efeitos leves; botões HTML para controles.
- Coordenadas virtuais fixas, adaptação proporcional a tela e suporte a toque/mouse.
- Meta de 30 FPS no dispositivo antigo; limitar partículas e tamanho dos recursos.
- Áudio opcional e instruções faladas pelo navegador quando houver voz em português.
- Hospedagem estática: GitHub Pages; offline com service worker quando disponível.
- Sem serviços de terceiros, analytics ou dados pessoais. Não publicar nomes ou dados de crianças; recursos de arte devem estar preparados para publicação.

## Como executar localmente
Abra `index.html` no navegador. Para testar recursos que exigem servidor, rode `python -m http.server 8000` na raiz e abra `http://localhost:8000`.

## Definição de pronto
Uma sprint só pode ser encerrada após: fluxo concluído sem erros, teste de toque/mouse, layout revisado em paisagem e retrato, requisitos atendidos e documentação atualizada. Compatibilidade final depende do teste no tablet real.
