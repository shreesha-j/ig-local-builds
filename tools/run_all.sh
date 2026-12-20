#!/bin/zsh
# Build pages one after another with a LOCAL coding model (qwen3-coder via Ollama) driving Claude Code. No Claude tokens.
# usage: nohup zsh tools/run_all.sh [slug ...] > logs/all.log 2>&1 &      (default: paper kinetic sixlooks fivetools)
# Each build is committed on its own (undo one: git revert <commit>). Serve first: python3 -m http.server 8552 --bind 127.0.0.1
ROOT=${0:A:h:h}; cd $ROOT; mkdir -p logs .claude-local
typeset -A POST=(paper instagram_DhELXmcBvvD kinetic instagram_Deb92wnISDm sixlooks instagram_Dgm_wQBm9eR fivetools instagram_Dg-_O-mCUu8)
M=${CODER:-qwen3-coder-64k}
SK=/Users/sreeshaj/Documents/Work/temp/Local_project/.claude/skills
for s in ${=${*:-paper kinetic sixlooks fivetools}}; do
  echo "$(date +%H:%M) start: $s"
  CLAUDE_CONFIG_DIR=$ROOT/.claude-local ANTHROPIC_BASE_URL=http://127.0.0.1:11434 ANTHROPIC_AUTH_TOKEN=ollama ANTHROPIC_API_KEY= \
  ANTHROPIC_MODEL=$M ANTHROPIC_DEFAULT_HAIKU_MODEL=$M ANTHROPIC_DEFAULT_SONNET_MODEL=$M ANTHROPIC_DEFAULT_OPUS_MODEL=$M \
  CLAUDE_CODE_MAX_CONTEXT_TOKENS=65536 CLAUDE_CODE_AUTO_COMPACT_WINDOW=65536 CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1 \
  claude -p "Read tools/BUILD.md, then builds/$s/BRIEF.md, and build the page builds/$s/ following them exactly. Your slug is $s and your post is posts/${POST[$s]}. Work step by step until the 'Done when' list in BRIEF.md is fully met." \
    --model $M --permission-mode acceptEdits --add-dir $SK/ditto-site --add-dir $SK/ditto-real-art \
    --allowedTools "Read" "Edit" "Write" "Glob" "Grep" "Bash(python3:*)" "Bash($SK/ditto-real-art/.venv/bin/python:*)" "Bash(node:*)" "Bash(ls:*)" "Bash(mkdir:*)" "Bash(cp:*)" "Bash(mv:*)" "Bash(cd:*)" "Bash(sed:*)" "Bash(grep:*)" "Bash(head:*)" "Bash(tail:*)" "Bash(cat:*)" "Bash(wc:*)" "Bash(file:*)" "Bash(curl -s http://127.0.0.1:8552:*)" \
    --disallowedTools "Bash(rm:*)" "Bash(git:*)" "Agent" "WebFetch" "WebSearch" \
    --output-format stream-json --verbose > logs/$s.jsonl 2>&1 || echo "$(date +%H:%M) builder exited with an error: $s"
  if [[ -n $(git status --porcelain -- builds/$s) ]]; then
    git add -A -- builds/$s && git commit -q -m "Local build: $s" && echo "$(date +%H:%M) committed: $s"
  else echo "$(date +%H:%M) no changes: $s"; fi
done
echo "$(date +%H:%M) ALL DONE"
