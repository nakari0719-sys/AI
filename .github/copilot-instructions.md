# GitHub Copilot Instructions

This repository is a **project template** — a meta-tool for bootstrapping AI coding agent guidance for other projects. It is not a working application.

## Purpose

Provides reusable templates and skills for configuring OpenAI Codex (`AGENTS.md`) and GitHub Copilot (`.github/copilot-instructions.md`) in target projects.

## Key Files

| File | Purpose |
|------|---------|
| `AGENTS.md` | Codex context template (project profile with TODO placeholders) |
| `templates/config.toml` | Template for `~/.codex/config.toml` personal preferences |
| `templates/copilot-instructions-template.md` | Fillable template for `.github/copilot-instructions.md` in target projects |
| `templates/instructions/` | Example path-specific instruction templates |
| `skills/project-setup/SKILL.md` | Workflow to scaffold a new project from this template |
| `skills/copilot-setup/SKILL.md` | Workflow to add Copilot configuration to an existing project |
| `skills/refactoring/SKILL.md` | Behavior-preserving refactoring workflow |
| `skills/beginner-study/SKILL.md` | Generate beginner-friendly HTML study material |

## How to Work in This Repo

- **Setting up a new project**: Use `skills/project-setup/SKILL.md`. Target files go in the user-specified directory, not here.
- **Adding Copilot config to an existing project**: Use `skills/copilot-setup/SKILL.md`.
- **Modifying templates**: Edit files in `templates/` and `skills/project-setup/resources/`.
- **Do not add application code here.** This is a tooling and configuration repository.

## References

- `docs/development-guidelines.md`: Engineering workflow and coding standards for contributions to this repo
