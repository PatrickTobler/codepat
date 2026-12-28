# Delivery: comments
Verify the result and post the drafts.

Skills: pr-writeup, loop-memory

## Inputs
`result_json`, `drafts_dir`, `report`, `pr`.

## Procedure
1. Verify `result.json` against the PR, the diff and the files.
2. Upload `report.md` and every image the drafts reference with `codepat task-upload`. Record the URLs in `uploaded-files.json`.
3. Swap the placeholders for those URLs.
4. Post one comment at a time with `codepat task-report RUNNING --file ...`, in this order: all `steps/`, then all `changes/`, then all `proposals/`.

## Boundaries
- These comments are the loop's deliverable; the usual comment length and repetition rules do not apply to them.
- Post no other progress comments; the RUNNING status already shows work is going on.

## Outputs
`comments_posted: true | false`, `uploaded_files`
