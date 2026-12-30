<p>
  <a href="https://labs.grayy.io/?utm_source=github&utm_medium=opensource&utm_campaign=grayylabs"><img src="https://raw.githubusercontent.com/grayylabs/.github/main/profile/hero.png" width="880" alt="Grayy Labs. We let the dawgs out."></a>
</p>

Grayy Labs makes open source tools for people building with AI. The names are silly. The testing isn't.

## <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/grayylabs/.github/main/profile/watchdawg-dark.png"><img src="https://raw.githubusercontent.com/grayylabs/.github/main/profile/watchdawg-light.png" height="36" align="absmiddle" alt=""></picture>Watchdawg

Cleans up your codebase and shows you that nothing broke. It finds code that drifted apart, stopped halfway
or is used by nobody, and tidies it. Then it runs your old code and your new code side by side.

In a project of 21,375 lines, Claude Code alone found none of the five hidden errors, where the program says
all is well and it isn't. **Watchdawg found all five, in both runs.** We built that project ourselves and hid
the faults in it. [How we measured it](https://github.com/grayylabs/watchdawg/blob/main/docs/EVALS.md)

```sh
claude plugin marketplace add grayylabs/watchdawg
claude plugin install watchdawg@watchdawg
```

Then start a new session and say "clean this up".
**[See Watchdawg, or install it in Codex](https://github.com/grayylabs/watchdawg#install)**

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

**[labs.grayy.io](https://labs.grayy.io/?utm_source=github&utm_medium=opensource&utm_campaign=grayylabs)** ·
The open source side of [Grayy](https://grayy.io/?utm_source=github&utm_medium=opensource&utm_campaign=grayylabs),
for questions that aren't black and white. Prowl and Pawse both began there, because we needed them.
