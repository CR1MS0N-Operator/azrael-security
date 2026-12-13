# Terminal commands reference

The interactive terminal on the homepage is a browser-only xterm.js simulation. It never connects to the visitor's machine or to a remote host. This page documents the command registry as it exists on `main`.

## Launching and keyboard behavior

1. Scroll to **Your shell. A different perspective.** on the homepage.
2. Select **Launch interactive terminal**.
3. Type commands at the `guest@azrael-security:~$` prompt.

- `Tab` completes commands and command-specific arguments.
- Up/down arrows move through command history.
- `Ctrl+L` and the `clear` command clear the visible screen.
- `Escape` leaves the terminal and moves focus to **Continue to contact**.
- Unknown commands use edit distance to suggest a close match when one exists.

## Command registry

There are exactly **21 registered command names** (`neofetch` is an alias for `fastfetch`).

| Command | Arguments / examples | Behavior |
|---|---|---|
| `help` | none | Prints the grouped command reference. |
| `about` | none | Prints the Azrael Security / CR1MS0N-Operator profile summary. |
| `whoami` | none | Prints the operator profile and current focus. |
| `projects` | none | Lists portfolio projects with technologies and links. |
| `skills` | none | Lists offensive security, development, and infrastructure skills. |
| `contact` | none | Shows contact and collaboration routes. |
| `ls` | optional ignored path | Lists the simulated portfolio file tree. |
| `pwd` | none | Prints the simulated working directory. |
| `clear` | none | Clears the terminal. |
| `fastfetch` | none | Prints an Azrael-themed system-information panel. |
| `neofetch` | none | Alias for `fastfetch`. |
| `history` | none | Prints the professional research-journey milestones. |
| `ps` | none | Displays projects as simulated running processes. |
| `attack-sim` | list or one technique | Runs a console-only attack simulation. See below. |
| `grep` | `grep <term>` | Searches curated portfolio content and prints file-style matches. |
| `tour` | none | Starts the guided portfolio tour. |
| `sudo` | arbitrary text | Easter egg responses; no privilege escalation exists. |
| `cowsay` | optional message | Renders the message in cowsay ASCII art. |
| `sl` | none | Steam-locomotive typo joke followed by real `ls` output. |
| `wget` | `wget resume.pdf` | Simulates downloading the resume. |
| `ssh` | `ssh CR1MS0N-Operator` | Simulates connecting to the career-opportunities host. |

`telnet` and `man` are not registered commands.

## `attack-sim` usage

```text
attack-sim                  List available simulations
attack-sim <technique>      Run one simulation
```

Available techniques:

| Technique key | Scenario |
|---|---|
| `kerberoast` | Request and crack service-account ticket material |
| `golden-ticket` | Forge a Kerberos golden ticket |
| `as-rep-roast` | Capture and crack AS-REP roastable account material |
| `dcsync` | Abuse replication rights to request password data |
| `lateral-movement` | Move from an initial host to a second system |

The exact key is **`as-rep-roast`**, not `asrep`.

Output is educational console text. Each simulation presents phases, simulated command output, detection opportunities, and notes about automation coverage. No packets are sent and no real credentials, tickets, hosts, or tools are used.

## Guided tour

`tour` starts a nine-step guided interaction:

1. Welcome narrative
2. `whoami`
3. Project orientation
4. `projects`
5. Choice to run or skip a Kerberoasting demonstration
6. Optional `attack-sim kerberoast`
7. `skills`
8. Contact-oriented narrative
9. Completion and return to the normal prompt

Press Enter on narrative steps to continue. Type `skip` at a tour prompt to exit early.

## Search behavior

`grep` searches the terminal's curated `portfolioContent` data, not the repository filesystem. It reports simulated file names and line numbers and groups matches by file. The completion helper includes terms such as `kerberoast`, `golden-ticket`, `as-rep-roast`, `dcsync`, `lateral-movement`, `lant3rn`, `active-directory`, `mitre`, `python`, and `proxmox`.

## Content accuracy caveat

The command implementations are presentation content. Some outputs intentionally mimic shell lore or contain simplified operational claims, and a few legacy strings may lag the current site. This document describes what the registry currently does; it does not endorse every simulated output as a live external link or current project status.
