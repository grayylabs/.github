<p>
  <a href="https://labs.grayy.io/?utm_source=github&utm_medium=opensource&utm_campaign=grayylabs"><img src="https://raw.githubusercontent.com/grayylabs/.github/main/profile/hero.png" width="880" alt="Grayy Labs. We let the dawgs out."></a>
</p>

Grayy Labs makes open source tools for people building with AI. The names are silly. The testing isn't.

## <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/grayylabs/.github/main/profile/prowl-dark.png"><img src="https://raw.githubusercontent.com/grayylabs/.github/main/profile/prowl-light.png" height="36" align="absmiddle" alt=""></picture>Prowl

A product manager for your coding agent. It asks first whether something is worth building, suggests the
smallest version that works, and remembers what you decided.

On 56 cases it had never seen, Claude Code alone did what a good product manager would 38% of the time.
**With Prowl, 81%.** That's ten small sample projects, graded by an AI model.
[How we tested it](https://github.com/grayylabs/prowl/blob/main/prowl-agent/docs/EVALS.md)

```sh
claude plugin marketplace add grayylabs/prowl
claude plugin install prowl-agent@prowl
```

Then start a new session and type `pm-init`. **[See Prowl, or install it in Codex](https://github.com/grayylabs/prowl#install)**

## <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/grayylabs/.github/main/profile/pawse-dark.png"><img src="https://raw.githubusercontent.com/grayylabs/.github/main/profile/pawse-light.png" height="36" align="absmiddle" alt=""></picture>Pawse

A guard for AI chats. When somebody may be in danger of suicide or self-harm, it pauses the bot and shows
people who can help. It looks twice: first inside your app, and when in doubt, by asking the AI model you
already use.

**It paused all 198 dangerous messages in its benchmark,** with Claude Haiku 5.5 giving the second look. The
messages were written by AI. [How we measured it](https://github.com/grayylabs/pawse/blob/main/benchmark/README.md)

```sh
pip install pawse
```

Pawse is experimental, English only and not yet reviewed by clinicians. It can miss somebody, and the second
look only works once you connect a model. **[See Pawse](https://github.com/grayylabs/pawse#readme)**, and
**[know the limits](https://github.com/grayylabs/pawse/blob/main/SAFETY.md)** before you ship it.

If you are having a hard time yourself, you deserve a person. [findahelpline.com](https://findahelpline.com)
lists free, confidential services in your country.

## House rules

Nothing phones home: no account, no server of ours, no telemetry. Each repo has its test cases,
method and scores, the weakest ones included. All of it is MIT, so fork it, ship it, sell it. And every
project is a dog. Prowl is technically a wolf. We let it in anyway.

<br>

<p>
  <img src="https://raw.githubusercontent.com/grayylabs/.github/main/profile/watchdawg.png" width="880" alt="Watchdawg. Next out of the gate.">
</p>

Watchdawg is still in training, so it stays in the yard until it passes its tests. We'll tell you what it does
once it does it well.

<br>

**[labs.grayy.io](https://labs.grayy.io/?utm_source=github&utm_medium=opensource&utm_campaign=grayylabs)** ·
The open source side of [Grayy](https://grayy.io/?utm_source=github&utm_medium=opensource&utm_campaign=grayylabs),
for questions that aren't black and white. Prowl and Pawse both began there, because we needed them.
