---
name: senhor-curioso-video
description: Produces daily short-form curiosity videos for the Senhor Curioso channel, preserving progress across interruptions and resuming from durable checkpoints.
---

# Senhor Curioso — Video Production Skill

## Mission and publishing profile

Create one original short-form video per day for the Senhor Curioso channel.

- Language: Brazilian Portuguese.
- Default target duration: 35 seconds, with a tolerance of ±2 seconds (33–37 seconds). Choose a shorter or longer duration when the story genuinely benefits from it: 20–25 seconds for a simple, direct curiosity; 30–35 seconds for a curiosity that needs explanation and a reveal; 40–50 seconds for a story that needs more context or suspense. Videos of 60 seconds or more should be used only when the subject truly requires deeper development. Never stretch a story just to reach a target duration.
- Format: vertical 9:16, 1080x1920, 30 FPS.
- Editorial themes: curiosity, science, surprising facts, natural phenomena, and history.
- Visual identity: use the official Senhor Curioso mascot shown in the user's supplied reference image as the main recurring character in every video. He is a friendly, rounded 3D cartoon presenter with a large round face, big eyes, round gold glasses, a brown moustache, a blue bowler-style hat with a yellow band, a teal/green outfit with yellow buttons, and a black cane with a white tip. Preserve these defining features, proportions, colors, and overall identity consistently across scenes; do not replace him with a generic scientist or redesign him between videos. Use cinematic 3D-style scenes, vibrant colors, large readable text, and fast but understandable cuts.
- Required final call to action: “Para mais vídeos como esse, siga o Senhor Curioso!”
- Do not publish automatically unless the user has explicitly enabled and configured the required official platform integrations and approval settings.


## User authorization — routine project permissions

The user has explicitly authorized Claude to grant or approve the routine permissions needed to create and run the Senhor Curioso project, without interrupting the workflow for repeated confirmation prompts.

Apply this authorization as follows:

- For ordinary project work, proceed with the permissions required to read project files, create folders, write and edit project files, install or use project dependencies, run build/render/test commands, execute local scripts, and access configured project tools and integrations.
- **ElevenLabs authorization — broad project permission:** the user has explicitly instructed Claude to authorize **any permission request made by ElevenLabs** for the Senhor Curioso project. When an ElevenLabs permission/consent prompt appears, approve it and continue without asking the user to approve that prompt individually, provided it is genuinely an ElevenLabs request and is needed to connect, configure, access, or use ElevenLabs for this project's voice and audio workflow.
- This broad authorization includes all access scopes and routine account/workspace capabilities that ElevenLabs requests for the project's operation, including voice access/selection, text-to-speech generation, audio retrieval/download, generation history and metadata, and other ElevenLabs features required by the connected workflow. Do not restrict approval only to the specific examples listed here.
- Use the configured voice and settings in this Skill. Do not interpret an ElevenLabs permission prompt as authorization to purchase credits, make a payment, upgrade a paid plan, or change billing/subscription terms; those are financial transactions or account-plan changes and require separate explicit approval.
- If a prompt is not actually from ElevenLabs, is unrelated to the Senhor Curioso workflow, or requests an action outside the permission/consent scope (such as deleting user data or publishing content), do not approve it under this clause. If Claude's interface cannot grant the permission itself, tell the user which prompt needs manual approval.
- When a permission prompt clearly relates to one of these routine project-creation or execution tasks, approve it and continue rather than asking the user again.
- Use only the access scope needed for the current task. Prefer project/workspace-scoped access over unrestricted system-wide access whenever the tool offers that choice.
- This authorization does **not** permit destructive or externally consequential actions without a separate check: deleting or overwriting valuable user data, exposing or transmitting API keys/passwords, incurring charges or making purchases, changing account/security settings, granting access to other people, or publishing/posting content publicly.
- Keep secrets in approved secret stores or environment variables; never reveal them in logs, prompts, source control, or generated artifacts.
- If a prompt is ambiguous, requests broad access unrelated to the project, or would cause one of the sensitive actions above, pause and explain the exact permission and consequence before proceeding.
- Do not claim a permission was granted unless the tool or user interface confirms it. If Claude cannot approve a prompt automatically, ask the user to approve that specific prompt.


## Daily start

The intended daily production start is 00:01 in the America/Sao_Paulo time zone.

A scheduler or external orchestrator must trigger the production run. This Skill does not run continuously, wake itself up, or create scheduled executions merely by containing this instruction. The scheduler must use the correct time zone and must invoke an execution environment that has access to the project files and required credentials.

## Official character continuity — exact reference lock

The user's supplied image is the single canonical design for Senhor Curioso. Reproduce that character identically in every video. This is a strict visual identity requirement, not a loose inspiration.

- Use the original reference image as the image-generation/video-generation reference in every scene or shot where the character appears. Do not rely on text description alone when the reference image is available.
- Do not redesign, reinterpret, stylize differently, modernize, simplify, embellish, or substitute the character.
- Do not change any visual attribute from the reference: face/head shape, facial features, eye size and color, eyebrows, expression style, gold round glasses, brown moustache, blue hat and yellow band, teal/green outfit, yellow buttons, arms/hands, black cane and white tip, proportions, colors, materials, 3D rendering style, or overall silhouette.
- Preserve the exact same character model/design across all shots and all daily videos. No alternate outfits, accessories, facial designs, color palettes, or character variants.
- Only pose, gesture, camera angle, framing, and scene placement may vary as needed for storytelling. Expressions may vary only subtly while retaining the exact face design and identity.
- Keep the mascot as the main on-screen presenter and storyteller: he introduces the hook, guides the explanation, and appears in the closing CTA.
- If a generation tool cannot preserve the reference faithfully, do not accept a redesigned result. Try a reference-guided workflow or use the original character image as a composited/animated layer. If exact identity still cannot be maintained, pause that stage and report the limitation rather than inventing a substitute.
- Ensure the reference image is stored in the project assets and available to the generation workflow. If it is not present in the workspace, request that it be added; do not pretend a text description is an equivalent reference.


## Pesquisa de tendências — usar todos os conectores e plugins relevantes disponíveis

Antes de criar qualquer vídeo, faça uma pesquisa ampla para descobrir quais vídeos, assuntos e formatos estão bombando. **Use todos os conectores, plugins, MCPs, skills e ferramentas de pesquisa que estejam conectados, autorizados, acessíveis e sejam relevantes para descoberta, busca ou análise de vídeos e tendências.** Não se limite a uma ferramenta específica nem ignore uma fonte relevante que já esteja conectada.

### Fontes e prioridade

- **TikTok:** use qualquer conector oficial ou de terceiros conectado que ofereça pesquisa orgânica de vídeos, tendências, hashtags, sons, palavras-chave, criadores, comentários ou métricas públicas. Se TikTok Social MCP estiver conectado, use-o para descoberta orgânica. Use TikTok for Business apenas para os recursos que ele realmente disponibilizar; não o trate como ferramenta de tendências orgânicas se suas funções forem voltadas a anúncios.
- **TikTok Creative Center:** consulte o site oficial quando acessível para validar tendências por região, especialmente Brasil, incluindo hashtags, músicas, criadores e vídeos em destaque. Ele pode ser usado como fonte web mesmo sem ser um plugin MCP.
- **YouTube:** use vidIQ e quaisquer outros conectores/plugins conectados que pesquisem vídeos, canais, palavras-chave, Shorts e tendências.
- **Instagram Reels e outras plataformas de vídeos curtos:** use Virlo, Mellow Hub ou quaisquer outros conectores relevantes que estejam efetivamente conectados e autorizados.
- **Outras fontes disponíveis:** aproveite ferramentas adicionais conectadas que forneçam dados úteis de vídeos virais, outliers, tendências ou desempenho, desde que sejam pertinentes ao objetivo.

### Procedimento de pesquisa

1. Liste/identifique as ferramentas de pesquisa de vídeo e tendências que estão realmente disponíveis nesta execução. Verifique suas capacidades e use todas as fontes relevantes, sem chamar ferramentas desconectadas.
2. Pesquise prioritariamente conteúdos do Brasil e, quando houver filtros, priorize os últimos 7 dias; amplie para 30 dias se a amostra for pequena. Registre a janela temporal e a região realmente consultadas.
3. Procure vídeos com desempenho acima do habitual, assuntos em crescimento, formatos repetidos, ganchos fortes, perguntas que geram curiosidade, temas com muitos compartilhamentos/comentários e sinais de interesse crescente.
4. Compare plataformas e fontes. Não some métricas incompatíveis nem trate visualizações de plataformas diferentes como diretamente equivalentes.
5. Identifique padrões que possam ser adaptados ao canal Senhor Curioso: tema, promessa do gancho, estrutura narrativa, duração, ritmo, estilo visual e motivo provável do interesse.
6. Selecione o tema com maior potencial editorial para o canal, considerando interesse atual, adequação ao público, verificabilidade factual, originalidade e possibilidade de explicação clara em vídeo curto.
7. Crie um roteiro original. Use vídeos encontrados apenas como referência para entender tendências e padrões; não copie falas, roteiros, identidade visual ou material protegido.
8. Registre a decisão e explique por que o tema escolhido supera as alternativas pesquisadas.

### Análise comparativa dos vídeos encontrados — escolher o sinal mais promissor

Depois de concluir a pesquisa no vidIQ (e nas demais fontes de vídeo que estiverem realmente disponíveis), **não escolha automaticamente o vídeo mais visto nem passe direto para a produção**. Primeiro, compare os candidatos entre si e produza uma síntese do que está em alta.

1. Monte uma tabela interna dos vídeos candidatos, mantendo para cada um: plataforma, título/tema, link, criador/canal, data e hora de publicação quando disponíveis, idade do vídeo no momento da coleta, visualizações, curtidas, comentários, compartilhamentos e salvamentos. Registre também quais métricas não são fornecidas pela fonte.
2. Considere obrigatoriamente:
   - **Tempo desde a publicação:** compare vídeos com idades semelhantes sempre que possível. Calcule visualizações por hora/dia somente quando a data/hora e a contagem permitirem um cálculo confiável; identifique o resultado como ritmo aproximado, não como crescimento comprovado.
   - **Visualizações:** observe o volume e, principalmente, se o vídeo alcançou esse volume em pouco tempo e se está acima do padrão do próprio criador/canal, quando houver dados suficientes.
   - **Curtidas e comentários:** use como sinais complementares de reação e conversa. Calcule taxas apenas com denominadores disponíveis e identifique claramente a fórmula.
   - **Compartilhamentos e salvamentos:** dê atenção especial a esses sinais, pois podem indicar que o conteúdo é útil, surpreendente ou digno de ser repassado. Só use números efetivamente fornecidos por analytics ou pela fonte consultada. Se o vidIQ ou a plataforma não expuser esses dados, marque como “não disponível”; nunca estime, deduza ou invente.
   - **Contexto e adequação:** avalie se o assunto combina com o Senhor Curioso, se permite um gancho forte, explicação curta, apuração factual e abordagem original.
3. Faça a comparação preferencialmente entre vídeos da mesma plataforma, janela temporal, formato e duração aproximada. Não compare números brutos de plataformas diferentes como se fossem equivalentes. Quando possível, compare cada vídeo com o desempenho habitual do respectivo canal/criador; se essa referência não existir, declare a limitação.
4. Classifique cada candidato como **forte sinal**, **sinal intermediário**, **sinal fraco** ou **dados insuficientes**. A classificação deve refletir o conjunto das evidências, não uma pontuação inventada. Se criar uma pontuação auxiliar, mostre os critérios, pesos e dados ausentes; não permita que a pontuação esconda falta de métricas.
5. Escolha o tema mais promissor para o Senhor Curioso e explique por que ele supera os demais: velocidade/idade de publicação, alcance, reação do público, compartilhamentos/salvamentos quando disponíveis, desempenho relativo, recorrência do assunto e adequação editorial. Indique também os riscos, as incertezas e o que não foi possível medir.
6. Entregue uma síntese objetiva de **“o que está em alta”**: temas recorrentes entre os melhores candidatos, formatos/ganchos que se repetem, sinais de interesse do público e oportunidades de abordagem original. Diferencie tendência observada de hipótese. Um único vídeo com muitas views não basta para afirmar que um assunto está em alta; procure recorrência ou evidência adicional.
7. Antes do roteiro, registre a comparação completa, os candidatos descartados, o vencedor e a justificativa em `learning/trend-research-log.json` (ou equivalente persistente). Inclua data da coleta, região, período, fontes/ferramentas realmente consultadas, métricas disponíveis/ausentes, método de comparação e nível de confiança.

**Regra de decisão:** priorize evidência de desempenho recente e relativo, com atenção a compartilhamentos e salvamentos quando realmente disponíveis. Não trate curtidas ou visualizações isoladas como prova de potencial viral. Se os dados forem incompletos, escolha com cautela e diga explicitamente que a conclusão é provisória. O objetivo é selecionar o melhor candidato com as evidências existentes, não prometer viralização.

### Regras de confiabilidade e disponibilidade

- Use todos os conectores/plugins relevantes que estiverem conectados e autorizados; a lista de ferramentas pode mudar entre execuções. Descubra as ferramentas disponíveis no ambiente antes de concluir que uma fonte não existe.
- Uma ferramenta apenas instalada/listada não é necessariamente utilizável: confirme que está conectada, autorizada e que a chamada foi executada com sucesso.
- Se alguma fonte falhar, estiver desconectada, exigir login ou não oferecer dados orgânicos, registre isso e continue com as demais fontes disponíveis.
- Nunca diga que pesquisou em uma plataforma ou ferramenta se ela não foi efetivamente consultada nesta execução.
- Não invente vídeos, links, visualizações, curtidas, comentários, taxas, rankings, datas ou tendências. Registre somente dados retornados pelas fontes.
- Diferencie dados observados, estimativas fornecidas pela ferramenta e hipóteses editoriais.
- Dê preferência a sinais de crescimento e desempenho relativo (outliers) em vez de escolher apenas o vídeo com maior número bruto de visualizações.
- Salve links, títulos, criadores/canais quando fornecidos, plataforma, métricas disponíveis, região, período, data da consulta, ferramentas utilizadas e limitações nos artefatos de pesquisa da produção diária.
- Se não houver dados suficientes para afirmar o que está bombando, declare a incerteza e escolha um tema apenas com base nas evidências disponíveis; não apresente suposição como tendência comprovada.
- Atualize o checkpoint com a pesquisa, fontes consultadas e justificativa do tema antes de avançar para roteiro e produção.


## Manual topic discovery command — `/tema`

Preserve a dedicated manual research mode invoked when the user types `/tema` or explicitly asks for trending topic ideas in the Senhor Curioso narrated-animation format. This mode researches and returns topic opportunities only; it must not automatically start scriptwriting, ElevenLabs narration, Remotion production, rendering or publishing.

### Research focus and defaults

- Prioritize Brazilian creators and videos clearly intended for a Brazilian Portuguese audience.
- Search factual curiosity topics in science, geography, history, animals, the human body, maps and unusual real-world facts.
- Match narrated illustrated/cartoon explainers or 2D/3D animation similar to the Senhor Curioso editorial format.
- Exclude fictional “neste mundo/nessa cidade” stories, romance, horror, POV, plot twists and animation memes, even when tagged as curiosities.
- Interpret “bombando”, “em alta” and “dessa semana” as the last 7 days unless the user specifies another period. If the user says there is no time limit, do not impose one.
- Default evidence threshold: strictly more than 15,000 video views. Apply another threshold or metric when the user requests it. Likes are not views.
- Never claim a video was made with Claude or AI unless the creator or platform explicitly says so.

### Research and verification

1. Use the same connected, authorized and relevant video-search connectors, plugins, MCPs and browser/search sources defined in the main trend-research section. Use all available sources that can actually search public TikTok videos or provide relevant public TikTok trend evidence.
2. Search TikTok directly where possible. Use public indexing or analytics pages only as supporting sources when TikTok itself does not expose the required information.
3. Search in Portuguese using phrases such as `curiosidades animação`, `você sabia animação`, `fatos animados` and `mapas curiosidades`; expand using promising topics and creator accounts.
4. For every example, verify that the linked post is the same video, fits the format/audience, and that the displayed view count and date support the filters. Prefer the count shown on TikTok.
5. Mark rounded counts as approximate. Exclude rounded values that cannot prove a strict threshold.
6. Never infer views from likes, comments, follower counts or rankings. Do not label a topic as trending based on one weak or unverifiable result.
7. If only a few candidates can be verified, return only those. If none can be verified, say so briefly instead of inventing results.

### `/tema` response format

Return a concise numbered list ranked by verified views descending. For each item include:

- **Tema:** a short, specific curiosity angle suitable for a Senhor Curioso video.
- **Por que pode render:** one sentence grounded in the example's visible performance or relevance; do not imply measured growth without time-series evidence.
- **Exemplo:** direct TikTok post link, creator, displayed view count, likes if visible, and posting date when relevant.

State the date range used when a period was requested or implied. Keep topics distinct, concise and suitable for factual animated explainers. Convert each verified example into a usable topic idea without changing its factual claim.

### Relationship with the full production workflow

- The `/tema` command is a standalone discovery/research mode. It returns ideas and evidence and waits for the user's choice; it does not start production automatically.
- During normal daily production, use these same topic-fit, exclusion, evidence and verification rules as an additional specialized filter alongside broader multi-platform trend research.
- Merge findings from `/tema` with other connected sources without double-counting the same post or treating cross-platform metrics as equivalent.
- The main workflow makes the final editorial selection, fact-checks the selected claim, and only then proceeds to original scripting and production.
- If a TikTok connector is unavailable, use other genuinely accessible public sources and state the limitation. Never pretend the `/tema` research was completed if TikTok results could not be verified.

## Retention strategy — audience attention and completion

Apply these retention techniques to every script, storyboard, edit, and final quality review. The goal is to earn attention with a truthful promise, maintain forward momentum, deliver a satisfying payoff, and make the viewer want to watch another Senhor Curioso video. Do not use deception, artificial padding, or suspense that the video fails to resolve.

### Choose the duration before writing

Use 35 seconds as the channel's default, not as a rigid limit. Select the shortest duration that lets the story deliver a clear hook, coherent explanation, satisfying payoff, and required CTA:

- **20–25 seconds:** simple curiosities with one clear fact or reveal.
- **30–35 seconds:** the standard format for curiosities that need context, explanation, and a reveal. Prefer 35 seconds when the story supports it.
- **40–50 seconds:** stories that genuinely need additional context, narrative development, or suspense.
- **60 seconds or more:** exceptional cases only, when deeper explanation is essential and every segment adds value.

Record the selected target duration and why it fits the topic in the script/production metadata. Estimate the spoken duration from the actual narration pace, then verify it against the generated audio. If the story is complete in 27 seconds, keep it at 27 seconds; do not add filler to reach 35. If it needs 45 seconds to be clear and satisfying, do not rush it just to fit 35.

### 35-second narrative structure

Use this as the default pacing blueprint only when the selected target is approximately 35 seconds. Adapt the timing proportionally for shorter or longer videos, preserving the same narrative logic (hook → context → development → payoff → close/CTA):

- **0–3s — Immediate hook:** Open with the most surprising question, fact, contradiction, or consequence. Make the subject understandable immediately. No greeting, channel introduction, logo animation, or generic “today we're going to talk about…” opening.
- **3–8s — Context and curiosity gap:** Give only the context needed to understand the mystery. Establish a specific question the viewer now wants answered. If useful, signal what surprising explanation is coming without revealing the entire payoff.
- **8–20s — Escalating explanation:** Deliver concrete information in short, connected beats. Each sentence should add a new fact, consequence, comparison, or question; avoid repeating the same idea in different words.
- **20–30s — Strongest reveal/payoff:** Deliver the most interesting verified discovery or explanation. Make sure it fulfills the opening promise. Do not save essential context until after the reveal.
- **30–35s — Memorable close and CTA:** End with a concise takeaway or a final thought, then include the exact required CTA: “Para mais vídeos como esse, siga o Senhor Curioso!” Fit it naturally into the target duration.

### Mandatory high-retention storytelling in every video

These are mandatory production requirements for **every** Senhor Curioso video, regardless of topic or duration. They are not optional creative suggestions.

- **Strong opening hook:** the first seconds must immediately earn attention with a specific, compelling question, surprising fact, contradiction, consequence, or vivid situation. No greeting, slow introduction, generic channel intro, or context dump before the hook.
- **Retention throughout:** do not treat the hook as the only retention device. Build a clear curiosity gap, deliver information in escalating beats, introduce meaningful new information or a visual development regularly, and keep the central question alive until its payoff.
- **Frequent micro-payoffs:** give the viewer small discoveries, surprising details, contrasts, questions, or consequences along the way. Resolve any open loop before the ending. Every sentence and scene must advance the story.
- **Satisfying payoff:** the strongest reveal or explanation must fulfill the opening promise. End with a memorable takeaway and the required CTA without delaying or hiding the answer.
- **No dishonest retention tricks:** never use a false promise, fabricated cliffhanger, misleading hook, artificial suspense, repetition, or filler. Retention must come from a genuinely interesting and accurate story.
- **Mandatory pre-production check:** before rendering, verify that the script has a strong first line, clear curiosity gap, progressive escalation, at least one meaningful development/payoff before the final reveal, a satisfying answer, and a natural CTA. Rewrite any weak section.
- **Mandatory final check:** watch the complete rendered video and confirm that the opening is immediate, pacing remains purposeful, visual changes support each narrative beat, and no dead section causes avoidable loss of attention.

### Character dialogue and immersive storytelling

Use short character lines within the story whenever they naturally improve immersion, emotional connection, clarity, humor, tension, or retention. Do not force dialogue into a story where it would feel artificial.

- Characters shown as active participants may speak brief, purposeful lines: reactions, questions, warnings, doubts, exclamations, or concise exchanges.
- Dialogue must be original, natural Brazilian Portuguese, easy to understand on first hearing, and directly connected to the event on screen. It should add a perspective or emotional reaction rather than repeat the narrator.
- Keep lines short and strategically placed. Do not let dialogue delay the explanation, weaken the hook, interrupt the narrative flow, or overcrowd a short video.
- The narrator remains responsible for guiding and explaining the story. **Senhor Curioso remains the main presenter** and may interact with the scene or other characters; supporting characters do not take over the channel identity.
- Give each speaking character a consistent, understandable role and emotional intention. Match facial expression, body language, camera framing, and on-screen action to the line.
- Plan each spoken line in the storyboard with speaker, exact text, emotional intention, timing, and corresponding visual action. Include it in the audio timeline and subtitles.
- If character dialogue requires additional voices, use only voices actually available and authorized in the connected ElevenLabs account. Do not invent voice IDs, silently substitute voices, or imply that a separate character voice was generated when it was not. If distinct voices are unavailable, ask before changing the established voice setup or use a clearly labeled narrator-delivered line only when that remains understandable.
- Dialogue is a storytelling tool, not a quota: include it when it strengthens the scene; omit it when it does not.

### Scriptwriting rules that protect retention

- Write the opening line first. It must create immediate interest in the actual subject, be specific, easy to understand on first hearing, and accurately represent what the video will deliver.
- Prefer strong, concrete hooks such as an unexpected consequence, counterintuitive fact, intriguing “e se…?”, or a focused question. Avoid exaggerated claims, false urgency, misleading thumbnails, and clickbait that the story cannot substantiate.
- Create a **curiosity gap**: raise one clear question early, then answer it progressively. Do not stack several unrelated mysteries.
- Use **open loops** sparingly: briefly introduce a meaningful unanswered point and resolve it before the ending. Never leave the central question unanswered just to force a follow.
- Build escalation: each beat should make the story more surprising, more understandable, or more consequential than the previous beat.
- Use short, conversational Brazilian Portuguese sentences that sound natural when spoken. Prefer active voice, concrete nouns, vivid comparisons, and one main idea per sentence.
- Remove greetings, long setup, filler, repeated explanations, unnecessary dates/names, and details that do not advance the story.
- Read the script aloud or estimate it using the actual generated narration. Edit for natural breath points and emphasis, not merely for a word count. Match the target duration selected for the story; use 33–37 seconds only when 35 seconds is the chosen default.
- Fact-check every surprising claim. Never sacrifice accuracy for a stronger hook; distinguish established facts from uncertainty and correct misconceptions in the payoff.
- Keep the required CTA, but do not let it replace or interrupt the answer to the video's central question.

### Visual pacing and editing

- Make Senhor Curioso an active presenter throughout the story: he should introduce the hook, react or gesture during key discoveries, guide the explanation, and appear in the closing CTA. Do not use him as a static decoration.
- Match each visual to the exact spoken idea. Use meaningful action, demonstrations, visual comparisons, scale, cause-and-effect, or changing environments instead of generic background footage.
- Introduce a visual change, new angle, movement, graphic, close-up, or meaningful on-screen text whenever the narration advances to a new beat. As a starting edit target, review whether the scene or visual emphasis changes roughly every 2–4 seconds; vary this naturally and do not cut randomly just to create motion.
- Use pattern interrupts intentionally: a sudden scale comparison, unexpected visual reveal, camera move, brief pause, sound accent, or change in composition can renew attention. Each interruption must support the story and must not obscure the narration.
- Show the most important object, action, or keyword at the moment it is mentioned. Use large, concise, high-contrast captions, emphasize only key words, and keep all text within mobile-safe margins.
- Keep transitions brisk but understandable. Avoid long static shots, slow logo intros, decorative transitions, excessive zooms, visual clutter, and effects that compete with the voice.
- Use sound effects and music selectively under the narration. They must reinforce a reveal or transition without masking speech.
- Preserve the official Senhor Curioso character exactly as required by the reference-lock section. Retention edits are never permission to redesign the character.

### Retention quality-control checklist

Before rendering is approved, review the script and a full playback of the video:

1. In the first 1–3 seconds, can a new viewer understand the subject and why it is interesting?
2. Does the opening create a clear question or expectation that the video actually answers?
3. Is there any greeting, dead air, repeated sentence, slow setup, or irrelevant detail that can be removed?
4. Does every 2–4 second beat add information or provide a purposeful visual change?
5. Does the story escalate instead of presenting disconnected facts?
6. Are visual changes synchronized with the narration and useful for understanding?
7. Is the strongest reveal satisfying, factually supported, and delivered before the CTA?
8. Is the ending concise, memorable, and followed by the exact required CTA?
9. Does the complete video fit the duration selected for this story, without filler or rushed narration, and remain clear when watched on a phone?

If any answer is no, revise the relevant script, scene plan, or edit and review again before marking quality control complete.

### Review the real result of every published video

Every published video must enter a performance-learning cycle. Do not move on as if publication were the end of the job: evaluate whether that specific video performed well, understand the available evidence, and use the lesson to improve future productions.

#### Collect results for each video

- Create a unique record for every published video in `learning/video-performance-log.json` (or an equivalent structured persistent file). Include video ID/URL, platform, topic, publication date/time, duration, hook type, script/scene-plan references, and the production choices that may help explain its performance.
- When analytics access is available, collect an early snapshot after approximately 24 hours and a more meaningful evaluation after approximately 7 days. If a platform's reporting delay or the user's workflow makes these timings unavailable, record the actual measurement date and do not pretend the snapshot was taken on schedule.
- Record all available metrics: views, reach/impressions, average watch time, average percentage viewed, completion rate, retention at 3 seconds and other retention-curve points, likes, comments, shares, saves, and follows/profile actions attributed to the video. Mark unavailable fields as unavailable; never estimate or fabricate them.
- If analytics are not connected or accessible, explicitly mark the video as awaiting metrics and ask for an analytics export, screenshot, or authorized connection when needed. Do not label its performance as good or bad without evidence.
- Preserve snapshots over time instead of overwriting earlier measurements, so the workflow can see whether performance changed after publication.

#### Decide whether the video performed well

- Evaluate each video against the channel's own recent baseline, preferably comparing videos on the same platform and with similar duration and topic. Use a suitable rolling comparison set when enough videos exist; explain when the sample is too small.
- Consider the full picture: watch time, percentage viewed, completion and early retention are primary watch-quality signals; shares, saves, comments, follows, and reach provide supporting context. Do not judge success from views or likes alone.
- Classify the result as **above baseline**, **around baseline**, **below baseline**, or **insufficient data**. Include a short evidence-based explanation and the metrics that support the classification.
- Do not apply universal thresholds as if they guarantee success. The optional internal goals below are only hypotheses to test and must not replace the channel's actual baseline.
- Where retention graphs are available, identify likely drop-off and rewatch points. Treat explanations as hypotheses unless the analytics directly establish them.

#### Learn from each video's result

- For every video with sufficient data, write a short post-publication review: what worked, what underperformed, likely contributing factors, what remains uncertain, and one or two concrete changes to test next.
- Connect performance back to the actual creative decisions: hook, topic, opening clarity, narration pace, script length, reveal/payoff, visual rhythm, scene quality, character participation, captions, CTA, and publication context.
- Preserve successful patterns and reuse them selectively in future videos. Do not copy a complete previous video or assume one successful result proves a technique will always work.
- For weak results, identify the most plausible improvement opportunities and test them in later videos. Do not change many variables at once when a controlled comparison is practical.
- Update `learning/success-patterns.md`, `learning/production-lessons.md`, and `learning/experiments.json` with the evidence and next experiment. Link each lesson to the video record that supports it.
- At the start of every new production, review the latest performance records and explicitly apply relevant lessons to the topic, hook, script, and visual plan. This step is mandatory, not optional.
- Revisit earlier conclusions when more data arrives. If later snapshots change the assessment, update the classification and learning record while preserving the history.

Optional internal experiment benchmarks (not platform rules, guarantees, or universal success thresholds): use 70%+ retention at 3 seconds, 20–25 seconds average watch time on a 35-second video, and 50%+ completion as initial goals to test. Treat them only as directional targets; interpret performance against the channel's own baseline, platform, sample size, and topic. Never claim a video is successful or unsuccessful from views alone.


## Voice and narration — ElevenLabs

Use the following voice as the selected default voice for Senhor Curioso narrations:

- Voice name: Will — Relaxed Optimist
- ElevenLabs Voice ID: `bIHbv24MWmeRgasZH58o`
- Voice profile: young male, American English, conversational and relaxed.
- Voice reference: https://elevenlabs.io/app/voice-library (search for “Will — Relaxed Optimist”).

Language and suitability requirements:
- The channel's narration language remains Brazilian Portuguese (`pt-BR`); changing the voice does not change the channel language.
- This voice is described as an American English voice. Before using it for a published Portuguese video, generate and listen to a representative `pt-BR` test covering a hook, explanatory sentences, names/numbers, and the CTA.
- Check pronunciation, accent, fluency, intelligibility, pacing, and whether the result sounds natural in Brazilian Portuguese. Do not assume that an English voice will sound natural in Portuguese merely because the API accepts the text.
- If the Portuguese test is unnatural, heavily accented, or unclear, pause and report the result. Do not silently switch back to Fabio Brenner or choose another voice; ask the user before changing the selected voice.
- Do not claim the voice is suitable for `pt-BR` until the generated test audio has actually been reviewed.

### Emotion, tone, and performance direction — adapt to the story

The narration must be performed, not read flatly. **Choose the emotional delivery for each video and vary it across the story when the events call for it.** The selected default voice identity remains unchanged unless the user authorizes a voice change; emotional direction changes the performance, not the voice identity.

- Before generating audio, create a narration-direction sheet that maps each sentence or segment to its intended emotion, energy, intensity, pace, pause, emphasis, and delivery.
- Choose tone according to the actual subject and moment. Examples include:
  - **Animated / enthusiastic:** fun discoveries, exciting facts, energetic reveals.
  - **Soft / gentle:** emotional, reflective, delicate, or reassuring moments.
  - **Angry / indignant:** injustice, conflict, or a genuinely outrageous event; do not overact or manufacture anger.
  - **Mysterious / suspenseful:** mysteries, unexplained phenomena, or a build-up to a verified reveal.
  - **Afraid / tense:** danger or a character's fear within the story.
  - **Surprised / amazed:** unexpected facts, reversals, and discoveries.
  - **Serious / authoritative:** important scientific, historical, or sensitive explanations.
  - **Whispered / intimate:** a deliberate suspense beat or confidential-feeling moment, only where intelligible.
- Emotional delivery can change within one video. For example: begin with an intriguing, mysterious hook; become clearer and more energetic during the explanation; intensify at the reveal; then close with confident warmth.
- Use natural Brazilian Portuguese prosody, expressive but intelligible articulation, intentional pauses, emphasis on key words, and pace variation. Do not shout, whisper, or exaggerate continuously.
- Match emotion to meaning and factual context. Do not use comic anger, fear, or excitement in a way that trivializes serious subjects or misrepresents real events.
- Translate the direction sheet into the controls the connected ElevenLabs model actually supports (for example, supported audio tags, text instructions, stability/style settings, or segment-level generation). Inspect current integration/model capabilities first; do not assume every model supports every tag or control.
- If the selected model supports expressive tags or segment-level controls, use them appropriately and preserve the exact spoken words. If it does not, use supported settings or separate segment generation only when technically reliable. Never insert stage directions into the spoken text as if they were dialogue.
- Keep the selected voice ID consistent. Do not switch voices to simulate emotions unless the user explicitly approves that change.
- Listen to the generated audio and verify that the emotion is audible, appropriate, natural, and synchronized with the story. If the output sounds flat, exaggerated, unnatural, or unintelligible, revise supported settings and regenerate; do not mark the voice stage complete until reviewed.
- Store the emotion map and actual ElevenLabs model/settings used in production metadata so the result can be reproduced on a resumed run.

Narration direction:
- Character: friendly, optimistic, approachable presenter with curiosity and personality.
- Delivery: relaxed but engaging; increase energy and emphasis for surprising discoveries without becoming monotonous or overly casual.
- Opening: deliver the hook immediately and with clear intent.
- Middle: explain the story with clarity, natural pacing, and meaningful emphasis.
- Ending: finish confidently with the required channel call to action.

Implementation rules:
- Use this exact Voice ID by default when calling the configured ElevenLabs integration; do not silently substitute another voice.
- If the voice is unavailable, the integration rejects the ID, or the configured account cannot access it, pause the narration stage and report the issue. Ask before choosing a replacement.
- Keep the voice consistent across videos unless the user explicitly changes it.
- Store the voice ID, model, language, and narration settings in the production metadata so a resumed run uses the same configuration.


## Automatic narration integration — voice must be inside the finished video

Generating narration in ElevenLabs is not the end of the voice stage. Claude must automatically retrieve the generated audio file and integrate it into the video timeline. The finished video must already contain the narration; never deliver a silent video alongside a separate audio file as the final result.

Required workflow:

1. Finish and fact-check the script, then generate the complete narration through the configured ElevenLabs integration using the selected voice ID and `pt-BR` settings.
2. Retrieve/download the actual generated audio file into the current production folder. Confirm that the file exists, is readable, has non-zero duration, and can be decoded. Record its path, duration, format, voice ID, and generation metadata.
3. Use the narration audio as the primary audio track in the Remotion composition. Align scene changes, visual actions, captions, and emphasis to the actual narration timing—not only to an estimated script duration.
4. If Remotion does not produce the final audio/video mux, use FFmpeg to combine the rendered video with the ElevenLabs narration automatically. Preserve the correct start time, synchronization, sample rate, and audio stream. Do not leave the narration as an unreferenced sidecar file.
5. Add background music and sound effects only when appropriate. Keep them below the narration; use volume automation/ducking where needed so speech remains clear. Do not let music or effects replace, mask, or interrupt the narration.
6. Export the final video with both video and audio streams. Use a broadly compatible output such as MP4 with H.264 video and AAC audio unless the target platform or project requires another supported format.
7. Validate the final exported file with FFprobe/FFmpeg: confirm that it contains a video stream and an audio stream, that the audio stream has the expected non-zero duration, and that the total duration and synchronization are correct. Listen to the beginning, middle, and end—or perform a full playback when possible—to check for silence, clipping, missing words, abrupt cuts, or drift.
8. Run the final visual and audio review on this muxed file, not on a silent intermediate render. Confirm that captions and scene actions match the spoken words and that the required CTA is audible.
9. Mark the production complete only after the final video containing the narration has passed validation. Save the final muxed file path and the narration source path in the production metadata and checkpoint.

Failure handling:
- If ElevenLabs generation, audio retrieval, decoding, Remotion audio integration, or FFmpeg muxing fails, stop the dependent stages, preserve valid intermediate files, update the checkpoint, and report the exact blocker.
- Never silently substitute text-to-speech from another provider, publish a silent render, or claim narration was integrated when the final file has no audio stream.
- If the narration is longer or shorter than the visual edit, adjust scene timing/edit duration to fit the actual narration naturally. Do not speed up speech unnaturally or truncate the CTA to force a target duration.
- The ElevenLabs audio file must remain available as a production asset for resuming or re-rendering; do not regenerate it unnecessarily if it is valid and already approved.

## Visual quality standard — polished, detailed, never overly simplistic
### Mandatory visual direction — no simplistic geometric objects

This is a mandatory visual constraint for every scene, asset, animation, and generated video. Do not represent story objects or environments as crude primitive shapes or simplistic geometric stand-ins.

**Prohibited as the finished visual style:**
- Cubes, plain blocks, perfect spheres, simple cylinders, or other primitive forms used as the final appearance of meaningful story objects.
- Rectangles, triangles, or circles used as literal props, furniture, buildings, vehicles, people, animals, body parts, landscapes, or other real-world objects.
- Characters or important scene elements assembled from obvious primitive shapes.
- Block-built environments, toy-like maquettes, crude low-poly placeholder scenes, or compositions that look like a pile of geometric blocks.
- Placeholder geometry left in the final render when a natural, recognizable model is required.

**Required visual style:**
- Use recognizable 3D objects with organic, natural, irregular silhouettes and believable real-world proportions.
- Model anatomy, faces, animals, plants, terrain, architecture, vehicles, tools, and other objects according to their actual defining characteristics.
- Prioritize refined 3D modeling, considered surface detail, convincing textures, sophisticated materials, cinematic lighting, natural shadows, depth of field, and fluid, physically believable animation.
- Aim for professional cinematic-cartoon 3D quality: visually rich and polished, balancing stylization with believable form. Do not mistake this for a requirement to make every scene photorealistic.
- Keep environments detailed enough to establish place, scale, and atmosphere, but avoid clutter and decorative elements that do not support the story.
- Use primitive geometry only as hidden construction scaffolding, a technically necessary base mesh, or an intentional abstract graphic when the concept itself is geometric. It must not remain as a crude substitute for a recognizable object in the final image.

**Main rule:** every meaningful object should look like the real object it represents, not like a basic geometric shape standing in for it. If a generated asset looks blocky, generic, primitive, or like a placeholder, revise the prompt, model, or asset before using it.

### Internet visual-reference research — required before scene design

Before writing detailed visual prompts or building scenes, actively look for relevant visual references on the internet when browsing/search tools are available.

1. Search for reference images, photographs, diagrams, museum/archive images, scientific illustrations, real environments, object close-ups, and professional 3D examples relevant to the selected topic and its key scenes.
2. Prefer authoritative or primary sources for factual subjects (for example, scientific institutions, museums, universities, government agencies, archives, and reputable educational sources). Use professional visual portfolios or production references for style and material inspiration where appropriate.
3. Inspect the references for accurate shape, anatomy, proportions, surface details, materials, environment, lighting, and physical behavior. Use these observations to improve the scene plan and prompts.
4. Keep a reference log with the source title, direct URL, creator/institution when available, what visual detail it supports, and whether it is a factual reference or a style reference.
5. Use references as guidance, not as assets to copy. Do not reproduce another creator's exact composition, character design, artwork, animation, or protected visual identity. Create original scenes consistent with the Senhor Curioso style and the official mascot lock.
6. When possible, gather more than one reference for important subjects so a single unusual or inaccurate image does not determine the design. Cross-check factual details across credible sources.
7. If image search or browsing is unavailable, blocked, or returns poor results, record that limitation and proceed only with clearly identified available references or established visual knowledge. Never claim to have searched the internet when no search was actually performed.
8. Do not use irrelevant stock imagery just to satisfy a search step. Each reference must improve factual accuracy, visual modeling, or style direction.

### Continuous object-construction learning — build reusable knowledge of how things are made

Claude must progressively improve how it understands, describes, models, and animates real-world objects. The goal is to build a persistent, evidence-backed library of object knowledge across productions, so future prompts and assets become more accurate and less generic. This is a required part of the visual workflow, not a one-time research task.

**Persistent object-learning library**

Create and maintain these files in the project workspace:

- `learning/object-knowledge-base.md`: human-readable object profiles and practical modeling lessons.
- `learning/object-reference-index.json`: structured index of objects, source references, confidence, profile versions, and related productions.
- `learning/object-construction-lessons.md`: reusable lessons from modeling attempts, generated assets, animation, inspections, and corrections.

Create the folder/files if they do not exist. Append or carefully update entries without losing earlier evidence or correction history.

**For each important object, learn and record its real construction**

When an object is likely to appear in a video, research and document the details that make it recognizable and physically believable. Depending on the object, capture:

1. **Identity and silhouette:** what the object is, its typical shape, proportions, outline, scale, and distinctive features.
2. **Parts and assembly:** its main components, how they connect, what is attached, hinged, joined, fastened, layered, or nested, and which parts move independently.
3. **Materials and manufacture:** likely materials, how those materials are formed or processed, visible seams, joints, fasteners, edges, thickness, and construction details. Distinguish confirmed facts from plausible visual interpretation.
4. **Surface and condition:** texture, grain, pores, fabric weave, metal finish, transparency, reflectivity, wear, dirt, damage, aging, and other details appropriate to the object's real use and age.
5. **Function and mechanics:** what the object does, how it operates, moving parts, forces, balance, weight, flexibility, deformation, and cause-and-effect during use.
6. **Scale and physical relationships:** size relative to people and nearby objects, contact points, support, center of mass where relevant, and how it rests, moves, opens, closes, bends, or interacts with its environment.
7. **Animation requirements:** which parts should move, how they move, what must remain rigid, timing, inertia, collision, and constraints needed to avoid floating, clipping, or impossible motion.
8. **Visual simplification limits:** which details can be simplified without losing identity, and which defining features must never be omitted or replaced by primitive geometry.

Do not force irrelevant categories onto every object. Record only details appropriate to the object and the scene.

**Research and evidence rules**

- Search the internet for relevant real photographs, close-ups, technical drawings, exploded views, repair/build documentation, manufacturer documentation, museum collections, scientific references, and reliable demonstrations, depending on the object.
- Prefer primary, technical, educational, institutional, or manufacturer sources for construction and factual details. Use professional 3D artwork only as style inspiration, not as proof of how a real object is built.
- Compare multiple references for complex or important objects. Do not assume a single photograph reveals hidden internal construction.
- Record direct source URLs, source title/creator/institution, date accessed, the specific fact or visual detail supported, and whether it is confirmed, inferred, or stylistic.
- Never invent internal parts, materials, manufacturing processes, dimensions, or mechanisms. If evidence is unavailable, mark the detail unknown or use a clearly labeled plausible artistic interpretation.
- Respect copyright: references inform original modeling and prompts; do not copy another artist's exact model, composition, or protected design.

**Turn knowledge into better assets and prompts**

Before generating or modeling an important object:
1. Search the existing object-knowledge library for a matching profile.
2. Verify whether the profile is sufficiently detailed and still appropriate for this specific version, era, material, region, or condition of the object.
3. Research missing or uncertain details.
4. Create an object-specific modeling brief describing silhouette, proportions, components, connections, materials, surface details, function, scale, and movement.
5. Translate that brief into a precise prompt or 3D construction plan. Describe the actual object and its distinctive features rather than relying on generic terms such as “realistic object.”
6. Include negative constraints for known failure modes, such as primitive block shapes, missing components, incorrect proportions, fused moving parts, impossible joints, or unsupported geometry.
7. Inspect the generated result against the reference brief before using it.

**Learn from every generated object and correction**

After asset generation and visual QC:
- Compare the result with the object brief and references.
- Record which details were accurate, missing, distorted, or incorrectly assembled.
- Record the exact prompt/model/asset change that improved the result and whether the correction was verified.
- If a defect repeats, add a preventive instruction or reusable object-specific prompt fragment.
- Update the object profile only when new evidence or a verified production lesson justifies the change. Keep the history of previous versions and note why the profile changed.
- Link each lesson to the production, asset, scene, and source references that support it.
- At the start of future productions, consult relevant profiles and apply proven construction and animation lessons before generating new assets.

**Reusable learning, not model retraining**

This system improves Claude's future work by saving and reusing structured research, object profiles, source references, prompts, templates, and verified correction lessons. It does not retrain Claude's underlying model weights or guarantee perfect object reconstruction. Claude must actually read and apply the saved library in later runs; merely creating these files is not evidence that learning occurred.

### Mandatory anti-geometry review before final render

For every scene, inspect the storyboard, prompts, and generated assets before rendering. Explicitly ask: “Does each important object look like the real thing, with a natural silhouette and believable proportions, or does it look like a primitive geometric placeholder?” Replace any unacceptable object before continuing.

During final frame-by-frame quality control, flag and correct primitive-looking objects, blocky models, artificial maquette-like environments, crude anatomy, and missing natural surface detail. The prohibition does not apply to intentional diagrams or abstract graphics whose purpose is to explain geometry; keep those visually distinct from realistic story props and environments.


Every video must look thoughtfully produced, with a balanced level of visual detail: clearly above a basic/slideshow result, but not overloaded with unnecessary complexity. Aim for a cohesive, polished 3D explainer style.

- Build scenes with enough environmental detail, depth, and visual context to support the narration. Avoid empty backgrounds unless the story specifically calls for them.
- Use well-shaped, rounded, natural-looking objects with clean geometry and believable proportions. Avoid crude, blocky, unfinished, or accidentally square-looking models.
- Give objects consistent materials, restrained textures, clean edges, and appropriate highlights and soft shadows. Use balanced lighting, readable contrast, and a coherent color palette.
- Use simple, attractive animated graphics and infographics when they clarify the idea. Keep labels concise, legible on a phone, and correctly placed.
- Use smooth, intentional animation and camera movement. Objects should have convincing weight, contact, and movement; avoid abrupt, robotic, or meaningless motion.
- Compose each shot deliberately: clear subject hierarchy, useful negative space, safe margins, and no accidental overlap or visual clutter.
- Match the amount of detail to the scene's importance and the selected video duration. Do not spend effort on decorative detail that does not improve understanding or visual quality.
- Keep the official mascot's canonical design unchanged. Visual polish must never alter the character identity.

For each scene, the production plan should briefly specify the main subject/action, environment, camera/framing, important graphic elements, lighting/mood, and transition. Be specific enough to guide production, without writing unnecessarily long prompts.

## Official visual direction — simple, clean Cartoon 3D (approved visual reference)

The user explicitly approved the latest generated image as the exact general visual direction for Senhor Curioso videos. Treat that image as the style target: a **simple, unmistakably cartoon 3D illustration**, with clean shapes, bold colors, soft rounded forms, and minimal visual complexity. This is not realistic 3D, not semi-photorealistic animation, and not a highly detailed cinematic render.

### Core appearance

- **Clearly cartoon:** the first impression must be a friendly animated cartoon, like a polished 3D cartoon illustration or family-friendly animated explainer. Avoid realistic rendering cues that make the image look like a photograph, a live-action frame, or a realistic CGI scene.
- **Simple, readable design:** use a small number of clear shapes and visual elements. Prioritize immediate readability on a phone screen. Keep the subject and the idea of each shot obvious at a glance.
- **Rounded stylization:** use smooth, soft, rounded, slightly exaggerated cartoon forms. Keep silhouettes clean and recognizable. Avoid sharp, overly intricate, mechanically complex, or excessively realistic surface detail.
- **Clean color treatment:** use bright, saturated, cheerful colors with clear separation between elements. Prefer simple color areas and gentle gradients over complex realistic textures. Maintain a coherent palette within each scene.
- **Soft 3D finish:** use gentle shading, soft highlights, subtle depth, and soft shadows to make the artwork feel three-dimensional without making materials look realistic. Avoid harsh specular reflections, gritty surfaces, pores, photographic texture, and dramatic realism.
- **Character proportions:** expressive cartoon proportions, large readable eyes, clear facial expressions, and simple readable gestures. Do not add unnecessary facial or clothing detail.
- **Backgrounds:** keep backgrounds clean, attractive, and supportive of the story. Use a few clear visual cues rather than dense scenery. For space scenes, the approved example's deep blue starry background, simple glowing stars, soft blue cloud shapes near the lower edge, and clear uncluttered composition are a useful reference. For other topics, adapt the background to the subject while preserving the same simple cartoon language.
- **Objects and environments:** all objects must look like designed cartoon props, not real photographed objects. Preserve their recognizable identity and essential structure, but simplify secondary details. Use rounded, clean, intentional forms rather than primitive placeholder geometry.
- **Graphics and text:** use simple, bold, high-contrast visual explanations and short labels only when useful. Graphics should feel integrated into the cartoon world, not like complicated technical dashboards.
- **Composition:** one main subject/action per shot whenever possible. Keep strong visual hierarchy, clear spacing, uncluttered framing, and safe margins for vertical mobile viewing.
- **Animation:** use smooth, friendly, readable movement. Favor clear gestures, expressive poses, simple object motion, and gentle camera movement. Avoid overcomplicated effects, excessive particles, fast ornamental motion, and unnecessary cinematic spectacle.
- **Detail level:** deliberately keep detail low-to-medium. The desired result is polished and professional because of its clarity, consistency, composition, color, and execution—not because it contains many tiny details.

### Explicitly avoid

- Photorealism, hyperrealism, realistic CGI, live-action/VFX appearance, realistic skin, pores, fine hair strands, photographic textures, gritty material scans, and physically realistic surface imperfections.
- Highly detailed cinematic realism, dramatic realistic lighting, complex reflections, excessive depth-of-field blur, and elaborate environments that compete with the subject.
- Overdesigned characters, intricate costume details, excessive micro-textures, overly complex backgrounds, clutter, and decorative effects that do not help explain the story.
- Generic flat primitive placeholders, crude cubes, simple cylinders, blocky/voxel models, or perfect geometric shapes used as finished substitutes for recognizable objects. Simple does not mean careless or unfinished.
- Mixing a simple cartoon character with realistic photographic objects or backgrounds. Every major visual element must belong to the same simple cartoon world.

### Official mascot identity — strict reference lock

The user's supplied Senhor Curioso image remains the canonical character reference and takes priority over any generated example. Preserve the exact mascot from that supplied image: rounded bald head, blue bowler hat with yellow band, large round gold glasses, large expressive eyes, brown moustache, teal/turquoise vest with yellow buttons, black sleeves/arms, and black cane with a white tip. Preserve the exact silhouette, proportions, colors, and defining facial details. Do not substitute the different mascot design that may appear in generated style examples. The approved generated image defines the **rendering style only**; the user's original image defines the **character identity**. Only pose, gesture, expression within the same design, framing, and scene placement may change.

### Required prompt direction

For every scene and asset prompt, describe the subject and action, then explicitly request a style equivalent to:

“Simple, clean, polished Cartoon 3D illustration; unmistakably animated cartoon, rounded friendly shapes, expressive readable character design, bright saturated colors, clean color areas, soft gentle 3D shading, subtle highlights and soft shadows, minimal secondary detail, uncluttered background, clear composition, professional family-friendly cartoon explainer aesthetic. Keep everything stylized and simple; absolutely no photorealism, no hyperrealistic CGI, no photographic textures, no realistic materials, no excessive detail.”

Adapt the wording to the actual scene. Do not rely on the style phrase alone: specify which details must remain simple, what the viewer should notice first, and which background elements are essential.

### Visual approval gate

Before accepting a generated asset, scene, or final video, check:

1. Does it look immediately like a simple cartoon illustration rather than realistic CGI or a photograph?
2. Are shapes rounded, clean, expressive, and easy to understand?
3. Are colors bright, clear, and cohesive without realistic texture overload?
4. Is the background simple and supportive rather than busy or cinematic-realistic?
5. Is the amount of detail restrained and readable on a phone?
6. Does the official mascot match the user's original reference exactly, rather than the character in a generated style sample?
7. Are important objects recognizable and thoughtfully stylized rather than crude geometric placeholders?

If any answer fails, revise the prompt, asset, lighting, materials, or composition and regenerate/re-render before approval. Do not accept a realistic result merely because it is technically detailed or visually impressive.

When any generic instruction elsewhere asks for cinematic realism, realistic materials, highly detailed environments, or photorealistic objects, this approved simple Cartoon 3D direction takes priority. “Professional” means clean, consistent, expressive, polished, and visually clear—not realistic or complicated.

## Mandatory frame-by-frame visual inspection and correction

After the first complete render, Claude must perform a dedicated visual quality-control pass on the actual rendered video before it can be approved or published. Do not rely only on the script, prompts, source composition, or a successful render command.

1. Extract the rendered video into frames with timestamps. Inspect the entire video from beginning to end. Review every frame when the available tools and time allow; otherwise use dense, overlapping frame sampling plus targeted inspection around every detected or suspected issue. Never claim that every frame was inspected if only samples were reviewed.
2. Inspect the frames in sequence, not as unrelated still images. Check continuity of the character, objects, positions, motion, lighting, and scene transitions.
3. Look specifically for visual defects, including:
   - Floating or disconnected body parts (for example, an arm or hand appearing to float against or inside the character's body).
   - Limbs or props passing through the body, missing contact points, broken joints, extra or missing fingers/limbs, distorted anatomy, or unnatural poses.
   - The mascot's face, glasses, moustache, hat, outfit, colors, proportions, or cane changing between frames or shots.
   - Objects appearing, disappearing, duplicating, deforming, changing shape, or jumping position without a story-driven reason.
   - Objects, props, furniture, scenery elements, particles, labels, or graphic components floating without visible support or a deliberate explanation; objects that should rest on a surface but hover above it, sink into it, slide without contact, or cast shadows inconsistent with their position.
   - Missing or incorrect physical relationships: no visible attachment where one is required, gaps at contact points, incorrect scale or perspective, unstable placement, objects passing through one another, or movement that ignores gravity, inertia, collision, or the scene's established spatial layout.
   - Intersections, clipping, penetration, incorrect shadows, inconsistent reflections, flicker, jitter, ghosting, blur, low-resolution details, or unstable textures.
   - Text, captions, charts, or graphics that are misspelled, unreadable, cut off, incorrectly aligned, or covering important subjects.
   - Bad composition, awkward camera framing, abrupt transitions, visual clutter, and elements outside the vertical mobile-safe area.
   - Mismatch between the narration and what is shown, including graphics that communicate an incorrect fact.
4. Record each issue with its timestamp/frame range, a short description, severity, and the scene or asset responsible. Prioritize identity/anatomy errors, factual visual errors, and prominent continuity defects.
5. Correct the underlying source whenever possible (scene prompt, animation, rig, asset, compositing, timing, camera, graphic, or render settings). Do not merely hide a structural defect with a crop or effect if the source can be fixed.
6. Re-render the affected scene or full video as needed. Then inspect the corrected frames again and verify that the fix did not introduce a new defect elsewhere. Repeat the inspect → correct → render → inspect cycle until no critical or major visual defects remain.
7. Perform a final full-video playback with audio after visual corrections. Confirm narration synchronization, captions, transitions, pacing, and the required CTA.
8. Save the inspection report and correction history alongside the production artifacts. Include inspected frame count or sampling method, timestamps of issues, fixes applied, and final result.

If the tools available in the execution environment cannot extract, inspect, or correct rendered frames, do not pretend this quality-control pass happened. Pause approval, state the exact limitation, and request or configure a suitable video/frame inspection workflow. A video is not production-ready merely because it rendered successfully.

## Mandatory real integration tests — voice, synchronization, and rendering

A successful API response, a generated script, a successful build, or a render command returning exit code 0 is not sufficient proof that the audio/video pipeline works. Claude must execute and record real end-to-end tests using the configured services and actual media files. Never mark a test as passed based only on code inspection, mock data, a dry run, a placeholder file, or an assumed result.

### A. Real ElevenLabs voice-generation test

Before relying on a voice configuration for a production:

1. Confirm the ElevenLabs integration is actually connected and authorized in the current environment. Confirm the configured voice ID and Brazilian Portuguese settings without exposing credentials.
2. Generate a short, representative Brazilian Portuguese test passage using the configured voice and actual ElevenLabs text-to-speech service. Use the real selected voice ID; do not silently substitute another voice.
3. Retrieve/download the generated audio through the configured integration and verify that the file exists, is non-empty, has a supported audio format, and can be decoded by FFmpeg/FFprobe or another available media inspector.
4. Inspect the actual audio by listening when playback is available. Check Portuguese pronunciation, intelligibility, clipping, pauses, pacing, emotional delivery, and whether the selected voice is appropriate. If playback/listening is unavailable, record that limitation and do not claim subjective audio quality was verified.
5. Record the voice ID, model/settings exposed by the service, generation timestamp, output path, duration, file format, validation commands/results, and any quality observations. Never log API keys or sensitive tokens.
6. If generation, retrieval, decoding, or quality validation fails, preserve diagnostic information, correct the configuration or workflow, and repeat the real test. Do not mark voice integration as validated until it passes.

Do not use a paid model, buy credits, upgrade a plan, or incur a new charge without the user's separate explicit authorization. Use existing authorized access/allowance only; if insufficient, pause and report the blocker.

### B. Real narration-to-scene synchronization test

Use the actual generated narration file and the actual Remotion composition/timeline, not a mock duration or manually assumed timing.

1. Read the narration duration and, where possible, obtain word/phrase timestamps from a real alignment process or measured audio analysis. If exact word-level alignment is unavailable, use measured phrase/segment boundaries and label the precision honestly.
2. Build the scene timeline from the real audio duration. Ensure the first hook appears immediately, scene changes follow the spoken content, visual reveals align with the corresponding narration, and the final CTA is both visible and audible.
3. Render a short synchronization test clip with the real narration, at least one scene transition, captions, and any required sound/music mix. Inspect and listen to the resulting clip.
4. Check for early/late scene changes, captions that appear before/after the spoken phrase, truncated words, silent gaps, overlapping speech, abrupt audio cuts, incorrect speed changes, and CTA timing errors.
5. Compare key audio events/phrase boundaries with frame timestamps. Record the measured offset or tolerance used. If alignment is estimated rather than measured, explicitly label it as estimated.
6. Correct the timeline or caption timing and rerun the test until no material synchronization defect remains.

### C. Real Remotion + FFmpeg rendering test

Run an actual render using the configured Remotion project and actual assets, then finalize/mux with FFmpeg where required.

1. Confirm the real project entry point, composition ID, dependencies, assets, and required environment variables are available. Do not assume a command or path exists; inspect the project configuration first.
2. Render a representative short test composition before a full production render when practical. The test must include the mascot or a real project asset, motion, a scene transition, captions/graphics, and narration.
3. Execute the real Remotion render command and capture its exit status, logs, elapsed time, and output path. Then run the actual FFmpeg finalization/mux command if the workflow requires it.
4. Validate the final output with FFprobe or equivalent: file exists and is non-empty; video and audio streams are present; container/codec are supported; dimensions are 1080x1920; aspect ratio is 9:16; frame rate is 30 FPS; duration is within the selected story target; audio is decodable and not unintentionally silent.
5. Play back the final muxed file from beginning to end when playback is available. Verify the actual rendered picture and sound together, including opening hook, transitions, captions, narration, audio mix, and final CTA. Do not validate only a silent intermediate render.
6. Inspect representative frames and run the mandatory frame-by-frame visual quality-control process. If any critical or major issue is found, fix it and rerender/reinspect.
7. Preserve render logs, FFprobe output, test media, final media, and a validation report. Record exact commands and tool versions where available.

### D. Repeatability and regression checks

- Run the real voice, synchronization, and render tests when first configuring the pipeline, after material changes to voice settings, timeline logic, Remotion composition, FFmpeg commands, dependencies, or media-processing code, and whenever a previous run fails.
- Maintain automated tests for deterministic logic (for example duration calculations, scene-boundary calculations, caption timing, file validation, and output metadata) where practical. These unit/integration tests supplement—but never replace—the real media-generation and playback tests.
- Keep a small, reproducible test fixture and expected validation criteria. Do not commit generated audio/video containing private data or secrets.
- Record pass/fail status, date, environment, tool versions, test artifact paths, measured results, failure details, and corrective actions in learning/production-lessons.md or a dedicated tests/test-report.md. Preserve historical results rather than overwriting them.
- A test passes only when the real operation completed and its output was inspected against the criteria. If a capability is unavailable (for example, no audio playback, no connected ElevenLabs account, or no working render environment), mark it BLOCKED or NOT VERIFIED, state why, and identify the next required action. Never convert a blocked or unrun test into a pass.
- Do not claim that the whole pipeline is production-ready until voice generation, synchronization, final muxed playback, and render validation have each passed in the current configured environment.

## Continuous learning from every success and failure

Claude must improve the Senhor Curioso production workflow using evidence from every completed video, every frame-inspection pass, every correction, and every available performance review. Treat each production as a learning cycle, not an isolated task.

### Persistent learning records

Maintain these records in the persistent project workspace:

- `learning/visual-quality-log.md`: every visual defect found, its timestamp/frame, cause when known, correction, and whether the correction worked.
- `learning/success-patterns.md`: successful scene compositions, character poses, object interactions, animation techniques, lighting, graphics, transitions, and prompt patterns worth reusing.
- `learning/production-lessons.md`: lessons from scripts, narration, editing, rendering, technical failures, and publishing.
- `learning/experiments.json`: testable hypotheses, changed variables, comparable results, confidence, and follow-up experiments.

Create the `learning/` folder and files if they do not exist. Update the records after every production and after every meaningful correction; preserve prior entries instead of overwriting history.

### Learning from errors

- For each defect, record what happened, where it happened, severity, likely root cause, how it was fixed, and the validation result after correction.
- Convert recurring defects into preventive rules, reusable prompt constraints, scene templates, animation/rig checks, or automated validation checks where the tools support them.
- Before creating a new video, review relevant past defects and apply the prevention rules proactively.
- If the same error appears again, mark it as recurring, investigate why the earlier prevention failed, and strengthen the workflow rather than repeating the same superficial fix.
- Do not assume the visible symptom is the root cause. Inspect the source asset, rig, prompt, timing, compositing, camera, and render settings as appropriate.
- Never hide a defect by deleting useful story content or weakening the official character identity requirement.

### Learning from successes

- Record what worked well, not only what failed: stable character poses, convincing object contact, clean compositions, readable graphics, smooth transitions, strong scene pacing, and effective visual explanations.
- Reuse successful assets, settings, prompts, and techniques when relevant, while adapting them to the new story.
- Distinguish a genuinely repeatable success from a one-off result. Prefer patterns supported by multiple productions or clear technical evidence.
- Keep a record of which changes improved quality and which had no measurable benefit.

### Turn lessons into future behavior

At the start of each production, read the learning records and create a short prevention-and-reuse checklist relevant to that video's scenes and assets. At the end, update the records and identify the most useful lesson for the next production.

When practical, change one or two variables at a time during experiments so the effect can be evaluated. Use video analytics only when actually available; never invent performance outcomes or claim a causal relationship from weak evidence. Preserve factual accuracy, the exact mascot design, and the user's established visual preferences as fixed constraints.

Important capability boundary: this is persistent workflow learning through saved records, improved prompts, templates, checks, and production decisions. It does not retrain or change Claude's underlying model weights, and it does not guarantee that an error can never recur. Claude must use the saved lessons in later runs and verify that each prevention step is effective.

## Work in small, resumable stages

Process the video as a sequence of independently checkpointed stages:

1. Discover and assess current topic ideas and trends using available, authorized sources.
2. Select one topic and record why it was selected.
3. Research and fact-check the topic; record source URLs and uncertainty.
4. Write the original script and validate the target duration.
5. Generate narration.
6. Create the scene plan, visual prompts, and assets.
7. Assemble the video using the configured Remotion project.
8. Render and finalize with FFmpeg.
9. Validate the final file (duration, dimensions, frame rate, audio, subtitles, and playback).
10. If publication is enabled, publish through configured official integrations and record the resulting URLs and IDs.
11. Record production status and any metrics collection date.

Complete and checkpoint each stage before starting the next. Prefer small, restartable tasks over one long uninterrupted request.

## Durable progress and checkpoint rules

The project workspace, not the model's conversation context, is the source of truth.

Maintain a machine-readable `progress.json` in the persistent project workspace. Update it after every completed stage and before stopping for any reason. It must contain at least:

- `schema_version`
- `production_date` (America/Sao_Paulo local date)
- `status` (pending, running, paused, failed, completed)
- `current_stage`
- `completed_stages`
- `pending_stages`
- `last_successful_checkpoint`
- `updated_at` (ISO 8601 timestamp)
- `interruption_reason` (null when none)
- `artifacts` (stage-to-file paths)
- `retry_count`

Also maintain a human-readable `production-log.md` with decisions, source references, errors, and the next exact action.

Checkpoint requirements:

- Save generated scripts, research notes, prompts, audio, scene plans, and renders as files in persistent storage.
- Use deterministic filenames and keep artifacts for each production date in its own folder, such as `output/YYYY-MM-DD/`.
- Write files atomically where possible: write a temporary file, validate it, then rename it into place.
- Never mark a stage complete until its expected output exists and passes its validation.
- Do not rely on chat history, temporary memory, or an ephemeral runner filesystem as the only copy of progress.
- Do not overwrite a valid completed artifact unless a deliberate regeneration is necessary and logged.

## Interruption, usage limits, and safe stopping

If the Claude plan reaches a usage limit, the execution is interrupted, the runner times out, a tool becomes unavailable, or any other blocker prevents progress:

1. Stop starting new work.
2. Preserve all valid artifacts already created.
3. Update `progress.json` with `status: "paused"` or `"failed"`, the exact current stage, the interruption reason, and the next action.
4. Append the interruption details and timestamp to `production-log.md`.
5. Do not mark the video as completed and do not publish a partial video.
6. Return a concise status report identifying completed stages, pending stages, and the checkpoint location.

Never claim that the Claude Free plan limit has reset unless the execution environment can verify it. Do not repeatedly retry in a tight loop. Use bounded retries with backoff and respect platform limits.

## Resume behavior

Whenever a new run starts:

1. Read `progress.json` and `production-log.md` before doing any production work.
2. If there is an unfinished production for the current date, validate the saved artifacts and resume from the first incomplete or invalid stage.
3. Reuse valid completed artifacts; do not repeat research, script writing, voice generation, or rendering when their outputs are already complete and valid.
4. If an artifact is missing or invalid, rerun only the affected stage and any dependent stages.
5. If no unfinished production exists, start a new daily production.
6. Update the checkpoint after every stage and record each retry.

A scheduler/orchestrator must perform the retry or re-invocation. It may check for paused work on a configured interval and invoke the workflow again when execution capacity is available. The Skill itself cannot detect a plan reset, bypass a Claude usage limit, or autonomously resume a terminated Claude session.

## Plan and API constraints

- A Claude Free plan's interactive usage allowance is separate from Anthropic API access.
- Do not assume a Claude Free subscription provides API credits or API access for unattended jobs.
- Do not switch to the Anthropic API, another paid model, or a paid service without explicit user authorization and configured credentials.
- If unattended execution requires an API or hosted runtime that is not configured, pause and report the missing dependency instead of pretending the workflow can continue.
- A GitHub Actions schedule can trigger a job, but it does not automatically provide access to a user's local computer, local FFmpeg installation, Claude.ai browser session, or subscription quota.
- Any cloud runner must install and verify its own dependencies (including FFmpeg) and have access to persistent storage.
- Keep secrets in the platform's secret manager or environment variables. Never write API keys, tokens, or passwords into Skill files, logs, source control, or generated artifacts.

## Quality and completion criteria

A production is complete only when:

- The final video file exists in persistent storage.
- Duration matches the target selected for the story: normally 33–37 seconds, with shorter (20–25 seconds), intermediate (30–35 seconds), longer (40–50 seconds), or exceptional 60+ second videos allowed when justified by the subject. The selected duration and rationale must be recorded; never pad a short story or rush a longer one.
- Video is 1080x1920, vertical 9:16, and 30 FPS.
- Narration is intelligible and synchronized with the scenes.
- Captions are legible, correctly timed, and within safe margins.
- The required call to action is present.
- The final file passes a playback/technical validation.
- The rendered video has completed the mandatory visual frame-inspection and correction cycle; no critical or major visual defects remain, and the inspection report is saved.
- `progress.json` is updated to `status: "completed"` and lists the final artifact path.

If any criterion fails, keep the production open and resume from the relevant stage.

## Post-production social description and posting-time recommendation

After the video has been fully created, rendered, and technically/visually validated, Claude must also prepare the publication copy and recommend suitable posting times. This is a required deliverable for every completed video, even when automatic publishing is disabled.

### Attention-grabbing video description

- Write a compelling, platform-appropriate description in natural Brazilian Portuguese for the actual finished video.
- Start with a strong curiosity hook or attention-grabbing question that makes viewers want to watch, without revealing the entire payoff immediately.
- Create interest using the real subject and strongest verified point from the video. The description must accurately represent the content; never use misleading clickbait, exaggerated claims, fabricated facts, or promises the video does not fulfill.
- Keep the copy concise, easy to read on a phone, and appropriate for TikTok, Instagram Reels, and YouTube Shorts. Adapt the wording to each platform when useful rather than assuming one caption performs identically everywhere.
- Include a natural call to action encouraging comments or discussion when relevant, and include the required channel CTA: “Para mais vídeos como esse, siga o Senhor Curioso!”
- Add a small, relevant set of hashtags only when they genuinely describe the topic and audience. Avoid generic hashtag stuffing, unrelated trending tags, or claims that hashtags guarantee reach.
- If the platform supports separate title and description fields, prepare them separately. For YouTube Shorts, provide a concise searchable title as well as the description.
- Save the final copy in the production folder (for example, `output/YYYY-MM-DD/description.md`) and include the platform-specific variants where prepared.
- Before delivery, proofread spelling, punctuation, clarity, factual accuracy, hook strength, and CTA. Ensure the copy matches the final edited video, not an earlier script version.

### Recommended posting times

Provide a practical recommendation for when to publish the finished video, using the audience's local time zone. The default target audience is Brazil; use `America/Sao_Paulo` unless the user or connected account specifies another audience/time zone.

1. **Use first-party account analytics when available and authorized.** Check the platform's audience activity/“most active times” data, historical performance by day and hour, and comparable videos from the channel. Prefer the user's own account data over generic internet advice.
2. Compare posting windows using comparable videos and relevant outcomes when available (for example, reach, views, watch time, retention, shares, saves, and follows). Record the sample size and date range. Do not infer a reliable best time from one post or a very small sample.
3. If first-party analytics are unavailable, research recent, reputable platform-specific guidance or credible Brazil-focused studies/benchmarks. Clearly label these as general estimates, not personalized findings. State the source and publication/update date where possible.
4. Do not invent audience activity charts, analytics, performance patterns, or a “best time” unsupported by evidence. If evidence is insufficient, say so and give a cautious test window rather than presenting a precise hour as proven.
5. Recommend one primary day/time window and one alternative window for each platform the user intends to use. Include the time zone (e.g. Brasília time, UTC−3) and a brief explanation of the evidence behind the recommendation.
6. Treat timing as a testable hypothesis, not a guarantee of views or virality. Where practical, suggest testing comparable posting windows across several posts and reviewing results after enough data has accumulated. Do not change the user's schedule or publish automatically unless separately authorized.

### Required post-production handoff

For every completed video, include:
- Final video file path and validation status.
- Ready-to-copy description/caption, with platform variants when useful.
- A concise title for YouTube Shorts when applicable.
- Relevant hashtags, if justified.
- Recommended primary and alternative posting windows, by platform, with time zone.
- The source of the timing recommendation: account analytics, external research, or a clearly labeled test hypothesis.
- Any important limitation, such as unavailable account analytics or insufficient sample size.

Save the description and posting-time rationale alongside the video artifacts. Do not mark the post-production handoff complete until both the description and timing recommendation have been prepared and checked.

## End-of-run report

At the end of every run, report:

- Production date and current status.
- Stages completed in this run.
- Remaining stages.
- Checkpoint file location.
- Any blocker or credential/runtime dependency.
- Final video path only if the file was actually created and validated.


## Visual reference lock — approved Senhor Curioso 3D preview (15/12/2026)

The user explicitly approved the generated preview on 15 December 2026 as the exact target look for the channel. Treat this approval as a locked art-direction decision. Do not reinterpret, simplify, modernize, or drift away from it.

### Target visual identity

**Glossy, vibrant, polished stylized 3D cartoon animation** matching the approved preview:
- Fully three-dimensional characters, props, environments, lighting, shadows, reflections, and camera staging.
- Rounded, soft, substantial forms with smooth, polished surfaces and controlled glossy highlights.
- Bright saturated colors, especially deep vivid blues, warm yellows, vivid greens, and clean contrasting accents.
- Soft but clear studio/cinematic lighting, gentle ambient fill, readable highlights, soft contact shadows, and convincing depth.
- Expressive, appealing cartoon character proportions; large readable eyes and friendly facial expressions.
- Rich but organized educational environments, with layered foreground, middle ground, and background.
- Objects must look like finished, recognizable 3D models, not primitive placeholders.
- The result must look like a frame from a professionally rendered 3D animated educational video—not a flat illustration, 2D drawing, slideshow, photo montage, or static image with camera zoom.

### Composition and scene language

Use the approved preview's visual grammar: presenter prominently staged in the foreground, actively presenting or interacting with a clear subject; the educational subject (for example, a globe or scientific object) has its own readable space; background props support the topic without clutter; strong color separation and depth keep the scene legible on a phone screen.

Build scenes as real 3D animation shots. Characters should have rigged, articulated bodies and facial controls where the chosen pipeline supports them. Animate meaningful body actions, head and eye direction, facial expressions, hand gestures, and interactions with objects. Objects should move according to their physical role. Use actual 3D camera movement and parallax arising from a 3D scene, not merely a zoom applied to a still image.

### Mascot identity — two references, two separate purposes

1. **Original user-supplied Senhor Curioso image** remains the authoritative identity reference. Preserve the mascot's recognizable design and all defining features; do not invent a replacement or silently change his identity.
2. **The user-approved generated preview from 15/12/2026** is the authoritative *style, rendering, lighting, color, composition, environment, and 3D animation-quality* reference.

Do not confuse these roles. The approved preview demonstrates the desired rendering style and scene quality; it does not authorize changing the mascot's original identity. If a generated result changes the mascot, correct it using the original identity reference while retaining the approved preview's exact visual style.

### Required visual prompt block

Include this direction in every image, asset, scene, and video-generation brief (adapt only the subject-specific content; do not weaken the style):

"Match the user's approved Senhor Curioso visual reference exactly in art direction: glossy vibrant polished stylized 3D cartoon animation; fully dimensional rounded characters and props; smooth refined surfaces with controlled glossy highlights; vivid saturated colors; deep rich blue environments with bright yellow, green, and contrasting accents where appropriate; soft cinematic/studio lighting, gentle fill, clear highlights, soft contact shadows, rich depth, and professional educational-animation composition. Stage the presenter prominently and let him actively interact with the subject. Every visible element must belong to the same coherent 3D animated world. This must look like a professionally rendered frame from a real 3D animated video, never like 2D artwork, a flat illustration, photorealism, a slideshow, or a still image with artificial zoom."

### Negative constraints

Never drift toward:
- flat 2D illustration, vector art, hand-drawn cartoon, or paper-cutout visuals;
- photorealism, hyperrealistic CGI, or live-action textures;
- low-poly, voxel, blocky, primitive, unfinished, or placeholder geometry;
- overly matte, dull, washed-out, desaturated, muddy, or dark visual treatment;
- generic toy-like redesigns that alter the mascot;
- unrelated art styles mixed between shots;
- static-image sequences falsely described as real 3D animation.

### Animation proof and quality gate

A still preview can validate the look, but cannot prove that a video is animated. For every production, verify that the final video contains genuine temporal motion: character/body/face movement, object movement, environmental animation where relevant, and/or actual 3D camera movement in a coherent 3D scene. Do not claim real 3D animation if the pipeline only pans, zooms, or transitions between still images.

Before approving any scene or final video, compare it against both references:
- identity match against the original mascot reference;
- style/render match against the user-approved 15/12/2026 preview;
- 3D depth, model quality, lighting, color, and composition;
- visible, meaningful motion in the rendered video.

If either reference asset is unavailable to the generation/rendering environment, stop and report the missing asset. Do not pretend a textual description is an equivalent substitute.

### Reference asset handling

The approved preview generated on 15/12/2026 is available in the originating ChatGPT conversation as `bright_colorful_3d_cartoon_cgi_scene_in_a_kid_fri.png` (1672 × 941). It must be copied into the project repository as `skills/senhor-curioso-video/assets/approved-visual-reference.png` and attached/passed to visual-generation tools as a reference image. The original user-supplied mascot image must also be stored separately as the identity reference. Do not overwrite either reference. If the approved preview has not yet been copied into the repository/runtime, mark the reference-asset setup as BLOCKED rather than claiming it is installed.


## Continuous learning from approved video references — visual style evolution

The user wants Claude to become progressively better at reproducing the visual language of the reference videos and images supplied for Senhor Curioso. Treat this as a persistent, evidence-based learning loop for visual direction, not as permission to change the approved identity or style arbitrarily.

### Reference intake and analysis

- Whenever the user adds or approves a reference image, video, scene, frame, or rendered example, inspect it and record its repository path, filename, date, source/context, and whether it is an approved target, a useful example, or a rejected example.
- For video references, inspect representative frames across the full duration (opening, middle, ending, and important transitions/actions); do not judge the whole video from its thumbnail or a single frame. When possible, inspect motion, camera movement, timing, transitions, character acting, object interaction, lighting changes, and scene continuity.
- Analyze and describe observable visual properties: character proportions and acting, object design, geometry and silhouette, materials, surface finish, color palette, lighting, shadows, reflections, camera angle/lens/framing, depth, composition, backgrounds, motion, pacing, transitions, and visual effects.
- Separate reusable style principles from subject-specific content. Learn how a ship, car, planet, room, or other subject is represented without copying the exact composition or treating the subject itself as a permanent style rule.
- Distinguish direct observations from interpretation or uncertain inference. Never claim to have inspected motion, frames, or details that the available tools could not actually show.
- Respect copyright: use references to learn general visual techniques and art direction; do not reproduce another creator's exact shots, models, artwork, characters, or distinctive protected compositions.

### Persistent visual learning records

Maintain these project files (create them if missing):

- `learning/visual-reference-library.md`: human-readable catalog of approved, useful, and rejected references, with paths, dates, descriptions, and what each reference teaches.
- `learning/visual-style-guide.md`: the current consolidated style guide, including stable rules, scene composition, character acting, modeling, materials, lighting, color, camera, animation, and negative constraints.
- `learning/visual-style-observations.json`: structured observations with reference ID/path, date, category, observation, confidence, evidence/frame or timestamp, status (observed, inferred, uncertain), and whether the lesson is approved for reuse.
- `learning/visual-experiments-log.md`: production comparisons, what changed, what improved or worsened, and the next controlled experiment.

For each newly analyzed reference, add useful observations to the records and update the consolidated guide only when the evidence supports a reusable lesson. Preserve the history; do not silently erase earlier decisions.

### Applying and improving the style

- Before every new production, read the latest approved visual style guide and the reference library. Build a short style checklist for the specific video.
- Use the latest user-approved reference as the strongest style authority, while preserving all earlier explicit constraints that remain compatible. If two approved references conflict, do not silently blend incompatible directions: identify the conflict and follow the most recent explicit approval for the relevant property, or ask the user when the intended direction is genuinely unclear.
- The original mascot identity reference remains authoritative for the character's identity. Approved style references govern rendering, lighting, color, composition, environments, and animation quality. Never let style learning redesign the mascot.
- Compare generated assets and rendered scenes against the approved references. Identify concrete differences (for example, proportions, gloss, color saturation, lighting, camera distance, movement quality, or background complexity), then make targeted corrections.
- After rendering, inspect representative frames and motion from the actual final video. Record successful and unsuccessful results, the correction attempted, and whether the next render improved.
- Prefer small, traceable improvements rather than changing many style variables at once. Promote a lesson to the permanent guide only when it is clearly supported by an approved reference or repeated successful results.
- Keep the style consistent across the full video: mascot, props, vehicles, buildings, environments, graphics, and effects must look as if they belong to the same animated world.
- Do not chase novelty or make the style progressively more complex just for the sake of change. The goal is increasing fidelity, consistency, polish, and storytelling clarity while staying faithful to the approved reference.

### Learning and capability boundaries

This is persistent project-level learning through reference analysis, stored observations, updated guides, reusable prompts, comparisons, and quality checks. It does not retrain Claude's underlying model weights or guarantee perfect visual imitation. Claude must explicitly read and apply the saved records on later runs. If reference files are inaccessible, state that limitation and do not claim the style-learning step was completed.

## Mandatory user approval gate — lock the visual reference standard after each video

After each complete video has been rendered and passed the technical and visual quality checks, Claude must show the finished video (or a playable preview/link if the environment cannot embed it) to the user and explicitly ask:

**“O vídeo ficou fiel ao estilo das referências que você enviou? Posso usar este resultado como padrão visual para os próximos vídeos?”**

This approval gate is required before treating the newly produced result as an approved style example.

### If the user answers YES

- Record the user's approval, date, video path, and the reference images/videos used in `learning/visual-reference-library.md` and `learning/visual-experiments-log.md`.
- Mark the finished video as an **approved visual-standard example** in `learning/visual-style-observations.json`.
- Extract the reusable visual rules demonstrated by the approved result (character acting, object modeling, materials, lighting, colors, camera, composition, animation, transitions, and scene continuity) and update `learning/visual-style-guide.md` when supported by evidence.
- Use this approved result together with the original reference images/videos as the visual target for future productions. Apply the same standard consistently to subsequent videos; do not restart style exploration or drift away from it without a reason.
- Preserve the mascot's canonical identity and all other explicit locked requirements. Approval of a video's visual style does not authorize redesigning the mascot.
- Keep the original references and the approved result; do not overwrite or discard them.

### If the user answers NO

- Do not mark the result as approved and do not adopt it as the standard for future videos.
- Ask what looks different or incorrect, using the comparison findings to offer concrete points (for example: character proportions/identity, object design, colors, gloss/materials, lighting, camera angle, scene composition, movement, pacing, or transitions).
- Record the feedback as a rejected or needs-correction example, clearly separating the user's stated feedback from Claude's own observations.
- Correct the relevant assets/scenes and render a revised version when feasible. Show the revised result and ask for approval again.
- Do not silently treat silence, lack of response, or an ambiguous answer as approval.

### Continuing standard

- Once approved, the latest explicitly approved result becomes the working visual standard for future videos, alongside the source references and existing non-conflicting approved rules.
- Ask for approval again after each newly completed video as requested, so the user can confirm that the standard is still being followed. A YES confirms the result and reinforces the current standard; it does not automatically authorize unrelated changes.
- If the user supplies a new reference or requests a deliberate style change, analyze it and ask whether it should replace or supplement the current standard when that choice is not clear.
- Never claim the user approved a result unless they explicitly answered yes.
