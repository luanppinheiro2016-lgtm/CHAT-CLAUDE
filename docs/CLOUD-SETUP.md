# Cloud setup

## Current deployment mode

The repository has a GitHub Actions scheduled foundation check at 11:00 UTC daily (08:00 in Brasília when UTC-3 applies), plus manual execution through Actions. This currently runs type-checking and a safe dry-run only.

## Why publication is not live yet

The user selected cloud hosting and automatic publication. Automatic publication is the intended target, but it must not be represented as active until the official platform integrations, permissions, credentials, rendering pipeline, storage, and quality checks exist and have passed tests.

Claude Code's interactive login is not interchangeable with an Anthropic API key. If the production agent uses the Anthropic API, create an API key separately and store it as a GitHub Actions secret named ANTHROPIC_API_KEY.

## Configure secrets

In GitHub: Settings → Secrets and variables → Actions. Add only the secrets required by implemented connectors. Never commit .env files or tokens.

Potential future secrets:
- ANTHROPIC_API_KEY
- ELEVENLABS_API_KEY
- YOUTUBE_DATA_API_KEY and OAuth credentials for the channel
- TikTok app credentials and authorized publishing tokens
- Instagram/Meta app credentials and authorized account token
- Storage credentials for generated video assets

## Enable production only after validation

1. Implement and test each connector.
2. Verify platform API scopes and account eligibility.
3. Verify upload/publishing behavior using private, draft, or test modes where available.
4. Implement a quality gate and duplicate-publication protection.
5. Confirm costs, retry policy, observability, and emergency pause.
6. Only then change DRY_RUN to false in the workflow and enable platform-specific flags.

Do not enable a platform flag unless its adapter is implemented. Platform APIs can change and may require app review or account-specific permissions.
