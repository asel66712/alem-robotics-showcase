<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Robot photo controls reuse the existing three site setting keys and private image uploads so the public page and admin dashboard share one persisted source.
- The BIOGLOW model photo follows the same path as the robot photos: one site_settings key, private upload, server-signed URL, so it persists without a schema change.
- Render project language sections from the existing (ҚАЗ), (ENG), and (РУС) markers with a browser-safe parser and semantic color tokens; this preserves saved content and requires no database changes.
