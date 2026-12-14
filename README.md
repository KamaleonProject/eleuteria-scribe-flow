# Welcome to Eleuteria Writing Studio

## Project info

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

Follow these steps:
we use fnm (as system control version manager for Node.js) https://github.com/Schniz/fnm

You need to install Python 3.13 before run our installation scripts, which you can download from here:
https://www.python.org/downloads/release/python-3135/. Install the one you need for your OS.

Installation steps:

```sh
# Step 1: Install fnm (Fast Node Manager) to manage Node.js versions.
brew install fnm

# Step 2: install and use the node js version with this
fnm use

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Install the necessary dependencies to build our backend.
npm run build:backend:install

# Step 5: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- Fast API

## Naming conventions for PRs

| Type       | When to use?                                                 |
| ---------- | ------------------------------------------------------------ |
| `feat`     | New functionality                                            |
| `fix`      | Bug fixes                                                    |
| `refactor` | Change internal structure without change functionality       |
| `chore`    | Minor changes: updates, scripts, lint, configs               |
| `docs`     | Documentation changes                                        |
| `style`    | Format changes, spaces, commas, without impact functionality |
| `test`     | Add or improve tests                                         |
| `perf`     | Improve performance                                          |
| `build`    | Build changes, dependencies, CI/CD                           |

## Current Models And Relations Diagram

![Models And Relations](eleuteria_data_models.drawio.png)

## Backend setup

### To set up and run backend, you have two ways:

#### The Easy Way:

Run our installation script:

- `npm run build:backend:install`

And then:

- `npm run dev`

> Backend will be running on: http://localhost:8000. Front and Back will start together.

#### The Manual Way:

1—Install Poetry dependency manager running the following commands in Terminal:

- MacOS, Linux, WSL, Bash: `curl -sSL https://install.python-poetry.org | python3 -`

  > If you have installed Python through the Microsoft Store, replace "py" with "python" in the command above.

- Export Poetry to your path:
  - Terminal Zsh: `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc && source ~/.zshrc`
  - Terminal Bash: `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc && source ~/.bashrc`

2—After Poetry installation:

- run: `poetry config virtualenvs.in-project true`
- then run: `cd backend && poetry env activate`
- copy, paste and run the command it shows (should start with "source").

3—Install dependencies with:

- `poetry install`

4—you can run: `npm run dev`.

> Backend will be running on: http://localhost:8000. Front and Back will start together.

## Backend API Documentation

APIs: http://localhost:8000/redoc

## Manuscript sync use a different Backend

This part of the backend is made in Rust, so you have to install `Cargo` following the steps on this URL:

https://doc.rust-lang.org/cargo/getting-started/installation.html

Once done, you can do this:

- `cd backend-rust`
- `cargo run`
- WebSocket will be running at: `ws://localhost:9001/manuscript`

## Backend Testing

run tests with test coverage: `npm run test-backend`

## AI pull request review

Pull requests can get an inline review from Alibaba Open Code Review coordinated by OpenCode. Reviews never run automatically: a maintainer approves each run for the current commit with a comment.

### How to run it

1. Push your changes and open the pull request as usual.
2. Post a comment with `/ai-review` on the pull request. Each new commit needs a new `/ai-review` comment.
3. Wait for the **AI review (approved by comment command)** workflow to finish. Findings are published as inline comments on changed lines, with a summary in the review body. Each approved run also publishes an **AI review** status check on that commit (visible in the pull request Checks tab and usable as a required status check): it stays `pending` while the review runs and ends as `success` or `failure`. The full report summary appears in the workflow job summary; if there are no actionable findings, the status description says so.

### Good to know

- Only repository owners, organization members, and collaborators can approve a review; `/ai-review` comments from other users are ignored.
- It only reviews open pull requests whose branch belongs to this repository. Fork pull requests are refused so the API key is never exposed to untrusted code.
- Approval is tied to a run: if the pull request head changes while the review is running, stale comments are not published.
- The review reports only actionable correctness, security, or regression findings on changed lines. It never approves or blocks the pull request.
- The callers live in `.github/workflows/ai-review.yml` and `.github/workflows/lint-workflows.yml`, and call the reusable workflows from `KamaleonProject/workflows@v1`. The `OPENCODE_API_KEY` secret is configured in this repository, so no extra setup is needed per pull request.
- Workflow files are linted with actionlint by the **Lint workflows** check whenever `.github/workflows/**` changes.
