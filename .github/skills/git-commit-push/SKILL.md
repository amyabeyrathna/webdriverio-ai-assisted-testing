---
name: git-commit-push
description: "Review Git changes, run tests, create conventional commits, and push changes to the remote branch."
argument-hint: "commit, push, or both"
user-invocable: true
disable-model-invocation: false
---

# Git Commit and Push Skill

## Objective

Safely manage Git commits and pushes for this WebdriverIO
AI-assisted testing project.

## Workflow

### 1. Inspect Git status

- Run `git status`.
- Identify the current branch.
- Check whether the branch tracks a remote branch.
- Identify modified, added, deleted, and untracked files.
- Check for existing staged changes.

### 2. Review changes

- Run `git diff`.P
- Run `git diff --cached` to inspect staged changes.P
- Review untracked files individually.
- Understand the purpose of each change.
- Identify unrelated changes that should not be included.

### 3. Security checks

Never commit:P
- `.env` or files containing credentials.
- API keys, access tokens, passwords, or secrets.
- `node_modules/`.
- Generated reports or temporary files unless explicitly requested.

Check `.gitignore` where appropriate.

If sensitive information is detected, stop and report it.

### 4. Prepare commit message

Follow Conventional Commits.

Format:

`<type>(<scope>): <description>`

Examples:

- `feat(ai): add AI locator suggestion`
- `test(login): add invalid credential scenarios`
- `fix(wdio): resolve browser configuration issue`
- `docs(readme): update project setup instructions`
- `chore(deps): update dependencies`

Use the actual changes to determine the commit type and scope.

### 5. Stage and commit

- Stage only the relevant files.
- Never blindly use `git add .` or `git add -A`.
- Review the staged diff again.
- Create a concise, meaningful commit message.
- Execute the commit only when the user has requested a commit.

### 6. Push changes

Only push when the user explicitly requests a push
or commit and push.

Before pushing:

- Verify the current branch.
- Verify the remote repository.
- Verify the upstream branch.
- Ensure the commit is based on the expected branch history.

Push using the appropriate upstream configuration.

Never use `git push --force` or `git push --force-with-lease`
unless explicitly requested and separately confirmed.

Never push directly to main or master unless explicitly authorized.

### 7. Final report

After completion, report:

- Current branch.
- Files committed.
- Commit hash.
- Commit message.
- Tests executed and results.
- Push status and remote branch.

If an operation fails, explain the failure.
Never claim a commit or push succeeded without verification.
