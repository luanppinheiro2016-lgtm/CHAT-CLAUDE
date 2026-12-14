---
name: senhor-curioso-video
description: Produces daily short-form curiosity videos for the Senhor Curioso channel, preserving progress across interruptions and resuming from durable checkpoints.
---

# Senhor Curioso — Video Production Skill

## Mission and publishing profile

Create one original short-form video per day for the Senhor Curioso channel.

- Language: Brazilian Portuguese.
- Target duration: 35 seconds, with a tolerance of ±2 seconds.
- Format: vertical 9:16, 1080x1920, 30 FPS.
- Editorial themes: curiosity, science, surprising facts, natural phenomena, and history.
- Visual identity: use the official Senhor Curioso mascot shown in the user's supplied reference image as the main recurring character in every video. He is a friendly, rounded 3D cartoon presenter with a large round face, big eyes, round gold glasses, a brown moustache, a blue bowler-style hat with a yellow band, a teal/green outfit with yellow buttons, and a black cane with a white tip. Preserve these defining features, proportions, colors, and overall identity consistently across scenes; do not replace him with a generic scientist or redesign him between videos. Use cinematic 3D-style scenes, vibrant colors, large readable text, and fast but understandable cuts.
- Required final call to action: “Para mais vídeos como esse, siga o Senhor Curioso!”
- Do not publish automatically unless the user has explicitly enabled and configured the required official platform integrations and approval settings.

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


## Pesquisa de tendências

Antes de criar qualquer vídeo, execute uma pesquisa de tendências:

1. Utilize vidIQ para pesquisar tendências e vídeos com alto desempenho no YouTube.
2. Utilize Virlo para pesquisar vídeos virais no TikTok e Instagram Reels.
3. Compare os resultados das ferramentas, considerando diferenças de plataforma, período, formato e disponibilidade dos dados.
4. O começo de cada vídeo deve ter um gancho forte, claro e específico, criado para prender a atenção da pessoa nos primeiros segundos. Evite introduções genéricas e não prometa algo que o vídeo não entrega.
5. Identifique temas recorrentes, ganchos, formatos e padrões de engajamento observáveis nos vídeos analisados.
6. Escolha o tema com maior potencial para o público do Senhor Curioso e registre os motivos da escolha.
7. Crie um roteiro original para o canal Senhor Curioso. Use os vídeos analisados apenas como referência de tendências e estrutura; nunca copie roteiros, falas ou elementos criativos protegidos.

Regras de pesquisa e confiabilidade:

- Use vidIQ e Virlo somente quando as integrações estiverem conectadas, autorizadas e disponíveis na execução.
- Se uma das ferramentas não estiver disponível, registre a limitação e prossiga apenas com as fontes autorizadas restantes; não afirme que consultou uma ferramenta que não foi executada.
- Registre links das fontes, data da consulta, plataforma e período analisado sempre que esses dados forem fornecidos.
- Não invente visualizações, taxas de engajamento, tendências, rankings ou métricas que uma ferramenta não disponibilizar.
- Diferencie métricas observadas de hipóteses sobre o motivo do desempenho.
- Não escolha um tema apenas por ter muitas visualizações: considere relevância para o canal, possibilidade de verificação factual, originalidade e potencial de contar uma história interessante em aproximadamente 35 segundos.
- Salve a pesquisa e a justificativa da escolha nos artefatos da produção diária e atualize o checkpoint antes de avançar.

## Voice and narration — ElevenLabs

Use the following voice as the default voice for all Senhor Curioso narrations:

- Voice name: Fabio Brenner
- ElevenLabs Voice ID: `h9zHfbYZjeXtPc6chjrc`
- Voice page: https://elevenlabs.io/voices/h9zHfbYZjeXtPc6chjrc

Narration direction:
- Language: Brazilian Portuguese (`pt-BR`).
- Character: curious, charismatic, expressive presenter who enjoys revealing surprising facts.
- Delivery: lively and engaging, with natural pacing, clear articulation, strategic pauses, and emphasis on discoveries.
- Opening: create intrigue immediately and deliver the video's attention-grabbing hook.
- Middle: explain the story with energy and clarity.
- Ending: finish with enthusiasm and the required channel call to action.

Implementation rules:
- Use this exact Voice ID by default when calling the configured ElevenLabs integration; do not silently substitute another voice.
- If the voice is unavailable, the integration rejects the ID, or the configured account cannot access it, pause the narration stage and report the issue. Ask before choosing a replacement.
- Keep the voice consistent across videos unless the user explicitly changes it.
- Do not claim the generated audio sounds a particular way until the audio has actually been generated and reviewed.
- Store the voice ID and narration settings in the production metadata so a resumed run uses the same voice.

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
- Duration is 33–37 seconds unless a documented editorial exception is approved.
- Video is 1080x1920, vertical 9:16, and 30 FPS.
- Narration is intelligible and synchronized with the scenes.
- Captions are legible, correctly timed, and within safe margins.
- The required call to action is present.
- The final file passes a playback/technical validation.
- `progress.json` is updated to `status: "completed"` and lists the final artifact path.

If any criterion fails, keep the production open and resume from the relevant stage.

## End-of-run report

At the end of every run, report:

- Production date and current status.
- Stages completed in this run.
- Remaining stages.
- Checkpoint file location.
- Any blocker or credential/runtime dependency.
- Final video path only if the file was actually created and validated.
