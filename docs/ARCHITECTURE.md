# Arquitetura técnica

## Princípio
O sistema deve ser executado por tarefas agendadas e serviços persistentes, não depender de uma sessão interativa do Claude Code aberta. Claude pode planejar e gerar conteúdo; serviços determinísticos cuidam de filas, renderização, publicação, métricas e persistência.

## Fluxo
Agendador → pesquisa de tendências → normalização/deduplicação → ranking editorial → checagem factual → roteiro original → plano de cenas → narração e assets → renderização → controle de qualidade → aprovação humana → publicação oficial → coleta de métricas no dia 7 → análise → atualização de estratégia.

## Pesquisa
Priorizar APIs oficiais, fontes autorizadas e fontes editoriais confiáveis. Verificar disponibilidade regional, escopos, revisão do aplicativo, limites e termos vigentes. Não presumir que uma API pública permita pesquisar todos os vídeos virais e suas métricas. Quando dados não estiverem disponíveis, registrar a lacuna e usar sinais alternativos, sem scraping proibido ou contorno de controles.

## Ranking inicial (0–100)
- Crescimento e atualidade: 25%
- Adequação ao público: 25%
- Potencial de curiosidade/retenção: 20%
- Viabilidade de explicar em 35 segundos: 15%
- Originalidade e qualidade das fontes: 15%

Guardar justificativas, fontes, data de coleta e confiança. Não escolher apenas por visualizações absolutas.

## Produção
Separar roteiro e plano de cenas do motor de renderização. Avaliar Remotion/React, Three.js ou Blender; usar FFmpeg para montagem e validação. Padrões: 1080x1920, 9:16, 30 FPS, português brasileiro, 35 segundos (±2) e CTA final: "Para mais vídeos como esse, siga o Senhor Curioso!".

## Publicação
Usar APIs oficiais e permissões concedidas. Guardar IDs, URLs, timestamps e estado. Implementar idempotência para impedir duplicidade. Começar em modo rascunho/aprovação.

## Métricas após 7 dias
Coletar visualizações, alcance, tempo médio, retenção, conclusão, compartilhamentos, comentários, curtidas e seguidores atribuídos, conforme disponibilidade de cada API. Comparar com a mediana recente do próprio canal e da mesma plataforma. Não declarar padrão vencedor com um único vídeo; usar amostras múltiplas e registrar incerteza.

## Segurança e operação
Secrets fora do Git; logs sem tokens; limites de custo; retentativas com backoff; fila de falhas; pausa global; trilha de auditoria; aprovação humana na primeira fase.