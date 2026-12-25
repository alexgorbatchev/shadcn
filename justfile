mod prototype "cli/justfile"

set dotenv-filename := ".env.local"
set positional-arguments

export NODE_DISABLE_COMPILE_CACHE := "1"

default:
    @just --list

storybook *args: llm-docs
    bun run storybook dev --host 127.0.0.1 -p 6006 --no-open "$@"

build:
    bun scripts/runValidation.ts bun scripts/build.ts

pack *args: build
    mkdir -p .tmp/packs
    bun scripts/runValidation.ts npm pack --pack-destination .tmp/packs "$@"

# Build before npm creates the archive, including publish --dry-run
publish *args: build
    bun scripts/runValidation.ts npm publish "$@"

# Push the files npm would publish as a commit on the `package` branch and print its SHA, which apps install by
package-commit: build
    #!/usr/bin/env bash
    set -euo pipefail
    git fetch --quiet origin main
    if [[ -n "$(git status --porcelain)" ]] || ! git merge-base --is-ancestor HEAD origin/main; then
        echo "package-commit: commit the change and push it to main first" >&2
        exit 1
    fi
    git_dir="$(git rev-parse --absolute-git-dir)"
    scratch="$(mktemp -d)"
    trap 'rm -rf "$scratch"' EXIT
    mkdir "$scratch/files"
    # The pinned npm leaves local patch settings out of the packed manifest.
    npm exec --yes --package=npm@12.2.0 -- npm pack --silent --pack-destination "$scratch" >/dev/null
    tar -xzf "$scratch"/*.tgz -C "$scratch/files" --strip-components=1
    export GIT_INDEX_FILE="$scratch/index"
    git -C "$scratch/files" --git-dir="$git_dir" --work-tree=. add --all --force .
    tree="$(git write-tree)"
    unset GIT_INDEX_FILE
    parent="$(git ls-remote origin refs/heads/package | cut -f1)"
    if [[ -n "$parent" ]]; then
        git fetch --quiet origin package
        if [[ "$(git rev-parse "$parent^{tree}")" == "$tree" ]]; then
            echo "$parent"
            exit 0
        fi
    fi
    message="$(jq -r .version package.json) from $(git rev-parse HEAD)"
    commit="$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "$message")"
    git push --quiet origin "$commit:refs/heads/package"
    echo "$commit"

# Generate the LLM index and Storybook reference pages
llm-docs:
    bun scripts/buildLlmDocs.ts

check: typecheck lint test-prototype test-package build-site test-preview test-site build-gallery

typecheck:
    bun run tsc --noEmit

lint: lint-source fmt-check unused

lint-source:
    bun run oxlint --deny-warnings src .storybook scripts cli templates/prototype/src templates/prototype/vite.config.ts

fmt-check:
    bun run oxfmt --check .

unused:
    bun run ts-unused check tsconfig.json

# Run the ordinary browser, native, prototype, package, and preview suites
# PrototypeWorkbench runs in test-prototype; native drag/drop stays in test-native.
test: llm-docs test-prototype test-stories (test-native "--exclude" ".storybook/__tests__/PrototypeWorkbench.test.tsx") test-package build-site test-preview test-site

test-prototype:
    just prototype test
    bun scripts/runValidation.ts bun run vitest run --config .storybook/vitest.prototype.config.ts --coverage

test-stories *args: llm-docs
    bun scripts/runValidation.ts bun scripts/runStorybookTests.ts stories "$@"

test-native *args:
    bun scripts/runValidation.ts bun run vitest run --config .storybook/vitest.native.config.ts "$@"

test-package: build
    bun scripts/runValidation.ts bun test scripts/__tests__ ./.storybook/__tests__/createStorybookViteConfig.test.ts

build-storybook: llm-docs
    bun scripts/runValidation.ts bun run storybook build

# Build the GitHub Pages artifact with the documentation at the root and Storybook under storybook/
build-site: build build-storybook
    NODE_ENV=production bun scripts/runValidation.ts bun scripts/site/buildSite.tsx

# Serve the complete release site locally
preview-site *args: build-site
    bun run vite preview --outDir .tmp/site --host 127.0.0.1 "$@"

# Check the built site under a GitHub Pages project path
test-site:
    bun scripts/runValidation.ts bun test scripts/sitePreview.test.ts

test-preview:
    bun scripts/runValidation.ts bun test scripts/storybookPreview.test.ts

test-coverage *args: llm-docs
    bun scripts/runValidation.ts bun run vitest run --config .storybook/vitest.coverage.config.ts --coverage
    bun scripts/runValidation.ts bun scripts/runStorybookTests.ts coverage "$@"

test-contrast *args: llm-docs
    bun scripts/runValidation.ts bun scripts/runStorybookTests.ts contrast "$@"

test-reduced-motion *args: llm-docs
    bun scripts/runValidation.ts bun scripts/runStorybookTests.ts reduced-motion "$@"

test-visual *args: llm-docs
    bun scripts/runValidation.ts bun scripts/runStorybookTests.ts visual Button.stories.tsx Badge.stories.tsx Card.stories.tsx Input.stories.tsx ScrollArea.stories.tsx "$@"

test-visual-update:
    just test-visual --update

build-gallery:
    bun run vite build --config scripts/snapshot-gallery/vite.config.ts

fix:
    bun run oxfmt --write .

# Install the locked development dependencies
install-dependencies:
    bun install --frozen-lockfile

install-browsers:
    bun run playwright install chromium webkit

# Prepare all test browsers and check the local preview prerequisite
setup: install-dependencies install-browsers
    devhost --version

# Start the devhost Storybook preview; flags such as --local pass through to devhost start
run *args: llm-docs
    devhost start --detach "$@"

# Browse saved visual regression baselines through devhost; flags pass through to devhost start
snapshots *args:
    devhost start --detach "$@" snapshots

# Remove ignored, reinstallable outputs and expired scratch files
clean:
    #!/bin/sh
    set -eu
    git config --no-includes --file .cleanup --list >/dev/null
    targets=$(git config --no-includes --file .cleanup --get-all clean.path) || test "$?" -eq 1
    printf '%s\n' "$targets" | while IFS= read -r target; do
        case "$target" in
            '') continue ;;
            /*|../*|*/../*|*/..|..|.|./*|*/./*) exit 1 ;;
            */) [ -d "$target" ] && [ ! -L "${target%/}" ] || continue ;;
            *) [ -f "$target" ] && [ ! -L "$target" ] || continue ;;
        esac
        git --literal-pathspecs clean -fdX -- "$target"
    done
    if [ -d .tmp ] && [ ! -L .tmp ] && git check-ignore -q -- .tmp/; then
        find .tmp -xdev -mindepth 1 -maxdepth 1 -type f -mtime +0 -ctime +0 \
            -exec git --literal-pathspecs clean -fX -- {} +
    fi
