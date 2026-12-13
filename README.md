# Senhor Curioso AI Studio

Sistema para automatizar a produção e otimização de vídeos curtos do canal Senhor Curioso.

## Ciclo
1. Descobrir tendências em fontes permitidas.
2. Avaliar relevância e adequação ao canal.
3. Validar fatos e fontes.
4. Criar roteiro original de aproximadamente 35 segundos.
5. Produzir narração, cenas, animação, legendas e render vertical.
6. Validar o vídeo.
7. Publicar por integrações oficiais autorizadas.
8. Coletar métricas após 7 dias.
9. Aprender com resultados de múltiplos vídeos.

## Padrões editoriais
- Canal: Senhor Curioso
- Idioma: português do Brasil
- Duração: 35 segundos (±2)
- Formato: 9:16, 1080x1920, 30 FPS
- CTA: "Para mais vídeos como esse, siga o Senhor Curioso!"

## Princípios
- Usar tendências como inspiração temática, nunca copiar vídeos, roteiros, cenas, personagens ou áudio de terceiros.
- Usar APIs oficiais e respeitar permissões e limites de cada plataforma.
- Não contornar controles nem realizar scraping proibido.
- Manter aprovação humana antes da publicação na fase inicial.
- Nunca salvar tokens no repositório; usar secrets e variáveis de ambiente.

## Agentes planejados
- TrendResearcher: pesquisa tendências em fontes permitidas.
- TrendRanker: pontua temas por crescimento e adequação.
- FactChecker: valida fatos e fontes.
- ScriptWriter: cria roteiro e CTA.
- VideoProducer: produz narração, cenas, animação e render.
- QualityGate: valida o arquivo final.
- Publisher: publica via APIs oficiais autorizadas.
- MetricsCollector: coleta métricas disponíveis.
- PerformanceAnalyst: avalia resultados após 7 dias.
- LearningEngine: atualiza recomendações com amostras suficientes.

## Estado atual
Este repositório contém a especificação inicial. Conectores, credenciais, renderização e publicação ainda precisam ser implementados e testados. Consulte docs/ARCHITECTURE.md e docs/ROADMAP.md.