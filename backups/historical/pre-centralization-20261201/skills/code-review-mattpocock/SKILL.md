---
name: code-review-mattpocock
description: "Review committed, staged or unstaged Git changes on two independent axes: repository standards and the originating spec. Use when a two-axis review is requested."
---

# Two-axis code review

## 1. Establish the scope and base

Use the requested scope. Confirm the Git ref resolves to a commit and inspect changed paths before reading hunks. Use the applicable comparison and report each selected scope:

- Committed branch changes: require a base ref, resolve it to a commit and run git diff <base-sha>...HEAD. Use git log <base-sha>..HEAD --oneline for commit context.
- Staged changes: compare HEAD to the index with git diff --cached. On a new repository with no commits, Git reports staged files against the empty tree.
- Unstaged changes: compare the index to the working tree with git diff.
- Untracked files: list them separately with git ls-files --others --exclude-standard. Read untracked content only if the requested scope includes it.

Use argument-safe Git invocations and append -- before path filters. For combined scope, inspect each comparison and deduplicate recurring findings. An empty comparison is a valid result. Review is read-only.

## 2. Find the spec

Prefer the brief or local spec supplied by the user, then project docs or a matching local spec file. Use issue links only if tracker access is available and authorized. If no spec is available, complete Standards and mark Spec as not assessed. No setup command or companion skill is required.

### 3. Identify the standards sources

Search the repo for every file that documents how code should be written. When `CODING_STANDARDS.md` or `CONTRIBUTING.md` exists, it must be on the list.

On top of whatever the repo documents, the Standards axis always carries the **smell baseline** below: a fixed set of Fowler code smells (_Refactoring_, ch.3) that applies even when a repo documents nothing. Two rules bind it:

- **The repo overrides.** A documented repo standard always wins; where it endorses something the baseline would flag, suppress the smell.
- **Always a judgement call.** Each smell is a labelled heuristic ("possible Feature Envy"), never a hard violation. Like any standard here, skip anything tooling already enforces.

Each smell reads *what it is* → *how to fix*; match it against the diff:

- **Mysterious Name**: a function, variable, or type whose name doesn't reveal what it does or holds. → rename it; if no honest name comes, the design's murky.
- **Duplicated Code**: the same logic shape appears in more than one hunk or file in the change. → extract the shared shape, call it from both.
- **Feature Envy**: a method that reaches into another object's data more than its own. → move the method onto the data it envies.
- **Data Clumps**: the same few fields or params keep travelling together (a type wanting to be born). → bundle them into one type, pass that.
- **Primitive Obsession**: a primitive or string standing in for a domain concept that deserves its own type. → give the concept its own small type.
- **Repeated Switches**: the same `switch`/`if`-cascade on the same type recurs across the change. → replace with polymorphism, or one map both sites share.
- **Shotgun Surgery**: one logical change forces scattered edits across many files in the diff. → gather what changes together into one module.
- **Divergent Change**: one file or module is edited for several unrelated reasons. → split so each module changes for one reason.
- **Speculative Generality**: abstraction, parameters, or hooks added for needs the spec doesn't have. → delete it; inline back until a real need shows.
- **Message Chains**: long `a.b().c().d()` navigation the caller shouldn't depend on. → hide the walk behind one method on the first object.
- **Middle Man**: a class or function that mostly just delegates onward. → cut it, call the real target direct.
- **Refused Bequest**: a subclass or implementer that ignores or overrides most of what it inherits. → drop the inheritance, use composition.

### 4. Assess the axes independently

Give each pass the scope, selected comparisons and relevant evidence. Use separate subagents when delegation is available and authorized for this task. Otherwise run two passes sequentially, keeping the criteria and findings independent.

- Standards: cite the documented rule and relevant file or hunk. Treat code smells as judgment calls. Skip issues already covered by tooling.
- Spec: cite the originating requirement and report missing behavior, scope creep or incorrect behavior. If no spec was supplied or found, mark this axis as not assessed.

### 5. Aggregate

Present the two reports under `## Standards` and `## Spec` headings, verbatim or lightly cleaned. Do **not** merge or rerank findings, because the two axes are deliberately separate (see _Why two axes_).

End with a one-line summary: total findings per axis, and the worst issue _within each axis_ (if any). Don't pick a single winner across axes: that's the reranking the separation exists to prevent.

## Why two axes

A change can pass one axis and fail the other:

- Code that follows every standard but implements the wrong thing → **Standards pass, Spec fail.**
- Code that does exactly what the issue asked but breaks the project's conventions → **Spec pass, Standards fail.**

Reporting them separately stops one axis from masking the other.
