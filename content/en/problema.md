# The problem

Asking an agent to code "a feature" usually fails for four predictable reasons:

- **Code without a contract.** The agent fills gaps by inventing requirements nobody asked for.
- **Blind self-review.** The same model that wrote the code declares it "done" and misses edge cases.
- **Context loss.** Opening a new session or working with teammates drops decisions and forces re-explaining the repo.
- **Rotting lessons.** Hard-won fixes stay buried in chat history and the same bug returns two weeks later.

OpenSpec solves the first point (specifications before code). This factory adds the rest: isolated execution, independent review with tests, deterministic state in git, and continuous improvement with `/curar`.
