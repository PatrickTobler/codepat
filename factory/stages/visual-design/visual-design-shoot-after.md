# Visual design: shoot after
Redeploy, re-shoot every changed screen and run the checks.

## Inputs
`pr`, `head_sha`, `before_dir`, `changed_screens`, `run_dir`.

## Procedure
1. Comment `/deploy mainnet --reset-db`. Wait until ready as in the preview stage.
2. Sign up again with a new mailbox (`mailbox.ts`), same click-and-type rules as before.
3. Re-shoot every screen you changed into `<run_dir>/after/`: same sizes, same state, same data, light and dark.
4. For every change take a close crop of the changed area, before and after: `changes/N-before.png` and `changes/N-after.png`. A change without both is dropped.
5. On each changed screen at each size, run `ux-checks.js`, check console and failed requests, and run `lighthouse_audit` (`mode: snapshot`, `device: mobile`) once at phone size. Record in `checks.md`. A change may not worsen any result; contrast must pass in both themes.
6. Check every image for real names, emails, chats or customer data.
7. End the turn with `READY FOR REVIEW`.

Skills: preview-demo, screens-and-checks, privacy-rules

## Boundaries
- Never use Patrick's account, buy or spend credits, send invites or write to the database.
- Comment `/deploy mainnet --reset-db` again after every push.

## Outputs
`after_dir`, `changes_dir`, `checks_md`, `status: READY FOR REVIEW`, `dropped: list`
