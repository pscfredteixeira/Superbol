# Superbol — A Invasão de Geleca

Jogo original de navegador para crianças em idade pré-escolar. Superbol precisa salvar a cidade das gosmas roxas de Geleca usando seu escudo e superbolas.

## Status atual — Sprint 4 (revisão da jogabilidade)
[Jogar Superbol](https://pscfredteixeira.github.io/Superbol/).

- Menu e fases: retirados os nomes sob os personagens, preservando a identidade visual.
- Fase 1: seis gosmas, em roxo, verde, azul, vermelho e amarelo. Apenas as roxas rendem estrelas; erros não tiram pontos. Oito acertos levam automaticamente à fase 2.
- Fase 2: toque diretamente na imagem do Superbol em pose normal; ele ergue o escudo à frente por um instante, rebate a gosma e retorna à pose normal. Sem botão adicional. A gosma aguarda o toque, sem cronômetro. Cinco defesas levam automaticamente à fase 3.
- Fase 3: toque no Geleca; a pose do Superbol muda durante o arremesso e a bola percorre a distância até o alvo. Cinco acertos revelam a ilustração da turma.
- O alto-falante permite silenciar efeitos e mantém a preferência ao trocar de fase; o balão repete a instrução quando o navegador oferece síntese de voz.

- Layout adaptado à altura visível do Safari no iPhone, barras de navegação e áreas seguras, preservando o suporte ao Android.

- Sprint 4.2: as cinco gosmas são PNGs com a mesma proporção (240 × 220) e corpo opaco; os desenhos originais dos heróis continuam intactos. As imagens são exibidas sem animação nem gradientes CSS, para evitar falhas de renderização e deformação no Safari.

### Testes
Na raiz, execute:
```sh
node tests/round.cjs
node tests/flow.cjs
node tests/shield.cjs
node tests/final.cjs
```
A página técnica `tests/mobile.html` permite revisar os layouts nas dimensões 360 × 640 e 640 × 360, em um navegador de computador. O teste no tablet Android real continua necessário. Instalação e funcionamento offline permanecem no backlog original.

## Objetivo do MVP
Uma aventura curta de três fases, com comandos de um toque, personagens grandes, instruções em português, recompensas visuais, sem cronômetro punitivo, vidas limitadas, anúncios, compras, cadastro ou coleta de dados. Prioridade: tablets Android antigos em modo paisagem, com suporte também a telas verticais e computador.

## Roadmap por sprints

| Sprint | Entrega | Critério de aceite |
| --- | --- | --- |
| 0 — Planejamento | Visão, backlog, arquitetura e critérios de aceite | Escopo do MVP documentado e cada sprint registrada como issue |
| 1 — Primeiro nível jogável | Menu, ciclo de jogo, personagem, cenário e caça às gosmas | Iniciar com um toque, acertar 8 gosmas, concluir e jogar de novo sem recarregar |
| 2 — Superescudo | Segunda fase: rebater 5 bolas de gosma tocando no Superbol | Toda gosma pode ser rebatida; sem perder vidas; transição entre fases |
| 3 — Confronto com Geleca | Terceira fase: lançar superbolas tocando em Geleca | 5 acertos, tela de vitória, replay da aventura, progressão nas 3 fases |
| 4 — Acabamento e publicação | Áudio, instruções faladas, offline, ícone e GitHub Pages | Experiência completa em Android, som desligável, carregamento e instalação quando suportados |
| 5 — Validação e melhorias | Teste no tablet real e feedback da criança | Corrigir problemas de toque, legibilidade e velocidade; aprovar versão 1.0 |

A duração de cada sprint é indicativa: uma entrega pequena por ciclo, revisão ao final e início da próxima após testar. A Sprint 1 pode ser experimentada antes de desenvolver os níveis seguintes.

## Arquitetura
- HTML5, CSS e JavaScript sem frameworks ou dependências externas.
- Canvas 2D para a cidade, imagens dos personagens e botões HTML para os alvos e controles.
- Seis posições responsivas em duas ou três colunas com suporte a toque e mouse.
- Meta de 30 FPS no dispositivo antigo; limitar partículas e tamanho dos recursos.
- Áudio opcional e instruções faladas pelo navegador quando houver voz em português.
- Hospedagem estática: GitHub Pages; offline com service worker quando disponível.
- Sem serviços de terceiros, analytics ou dados pessoais. Não publicar nomes ou dados de crianças; recursos de arte devem estar preparados para publicação.

## Como executar localmente
Abra `index.html` no navegador. Para testar recursos que exigem servidor, rode `python -m http.server 8000` na raiz e abra `http://localhost:8000`.

## Definição de pronto
Uma sprint só pode ser encerrada após: fluxo concluído sem erros, teste de toque/mouse, layout revisado em paisagem e retrato, requisitos atendidos e documentação atualizada. Compatibilidade final depende do teste no tablet real.

