# Demo
Show the feature on a PR preview as real users, with screenshots.

Skills: preview-demo, screens-and-checks, privacy-rules, loop-memory

## Inputs
`pr`, `head_sha`, `run_dir`, `idea_id`. The foreman starts this stage at the same time as the Standards and Spec reviews.

## Procedure
1. Comment `/deploy mainnet`. Wait with `codepat-wait-preview masumi-network/sokosumi <pr>`. Check `<preview>/signin` returns 200.
2. Use chrome-devtools MCP, one new isolated page per persona. Start at the preview root; click and type only, no URL jumps or JavaScript form filling. Email codes: `node ~/.local/share/codepat/current/scripts/mailbox.ts create|code <run>/mailbox-<persona>.json`.
3. Persona A, new user: sign up, quickest setup path, then use the feature start to finish. Free actions only.
4. Persona B, Patrick's account, only when real data adds something: make a mailbox, `node ~/.local/share/codepat/current/scripts/preview-account.ts adopt <pr> patrick@nmkr.io <mailbox address>`, sign in with the code. Look only: never send, post, save, create, delete, invite, pay, hire, run, connect, disconnect or change a setting.
5. Shoot each step per screens-and-checks to `demo/<persona>-NN-<slug>`. Record `checks.md`. Fix problems on screens this PR adds or changes. If the feature fails on the preview, shoot what the user sees anyway and say so in the step: Patrick always gets screenshots.
6. If `apps/web/e2e/` exists, commit the persona A path as a Playwright spec and run it at all three sizes with `E2E_BASE_URL=<preview> pnpm --filter web e2e`.
7. Fix anything broken, re-shoot changed steps, get fixes reviewed. End with `DEMO READY`.

## Boundaries
- Persona B screenshots and details go only into the Sokosumi task.
- No real data in the e2e spec.

## Outputs
- `outcome: demo_ready`
- `preview`: the preview URL.
- `resume_at: standards | visual`: where review continues (`standards` first pass, `visual` after a re-shoot).
