# Agent Black Box: technical spike (capture, symbol leases, speculative merge, regression attribution, provenance), as of 16 Dec 2026

Scope: the technical half of a PRD for a recorder and coordinator for four AI coding agents (Claude Code, Codex CLI, Grok Build, Antigravity CLI) working on one git repo over a Tailscale tailnet. Everything marked **[ran]** was executed in this sandbox on 16 Dec 2026. The spike code lives in `/tmp/claude-0/s/297463451786/scratchpad/blackbox_spike/` (throwaway; event rules require fresh code at each event, so only the knowledge is reusable). Sandbox toolchain: git 2.43.0, Python 3.13.18, Node 22.23.5, Claude Code 2.1.348, Codex CLI 0.178.0.

Prototype files (all under `/tmp/claude-0/s/297463451786/scratchpad/blackbox_spike/proto/`): `make_repo.sh` (sample repo), `symgraph.py` (tree-sitter symbol graph), `leases.py` (lease store), `lease_server.py` (MCP server + hook endpoint), `client_test.py` (two-agent MCP client), `scenario.sh` (planted conflict + git notes + recorder log), `blackbox.py` (speculative merge + attribution), `bisect_step.py`, `demo.sh` + `demo_fmt.py` (one-command demo). Hook captures: `/tmp/claude-0/s/297463451786/scratchpad/blackbox_spike/hookcap/out/`.

---

## Q1. Capture: how to record every prompt, tool call, file read and diff from each agent tool (exact config)

### Takeaway
All four tools now ship Claude-Code-style lifecycle hooks with a JSON payload, so one recorder can ingest all of them. Claude Code and Grok Build can POST hooks straight to an HTTP endpoint. Codex and Antigravity need a one-line command shim that forwards stdin with curl. Claude Code's hook payloads are the richest **[ran]**: Read results carry the line range read, and Edit results carry a `structuredPatch` and a `gitDiff`. Its OpenTelemetry export adds cost, token and decision data, keyed by `prompt.id`. Codex adds OTel log events and a `notify` program. Antigravity and Grok Build document no OTel. Hooks miss edits made through shell commands, so git hooks and a filesystem watcher are needed as a universal backstop.

### Cited Findings

**Claude Code hooks: live capture [ran]**
- I ran a headless `claude -p` (model haiku, `--setting-sources project`) in a throwaway repo, with a command hook on SessionStart, UserPromptSubmit, PreToolUse, PostToolUse, PostToolUseFailure, Stop, SubagentStart, SubagentStop, SessionEnd, FileChanged and PermissionDenied. Each hook appended its stdin JSON to a JSONL file. Run 1 cost $0.0028 (from the result JSON). Captures: `/tmp/claude-0/s/297463451786/scratchpad/blackbox_spike/hookcap/out/events_run1.jsonl` and `result*.json`.
- Observed payload fields **[ran]**:
  - Every event: `session_id`, `transcript_path`, `cwd`, `hook_event_name`.
  - SessionStart adds `source:"startup"`.
  - UserPromptSubmit adds `prompt_id`, `permission_mode` and `prompt` (full text).
  - PreToolUse/PostToolUse add `prompt_id`, `permission_mode`, `effort:{level}`, `model` (e.g. `claude-haiku-5-5`), `context_window:{context_window_size}`, `tool_name`, `tool_input` and `tool_use_id`. PostToolUse also adds `tool_response` and `duration_ms`.
  - Stop adds `stop_hook_active`, `last_assistant_message`, `background_tasks` and `session_crons`. SessionEnd adds `reason:"other"`.
- `tool_response` shapes **[ran]**:
  - **Read**: `{"type":"text","file":{"filePath","content","numLines","startLine","totalLines"}}`. This gives the exact line range read, which is what context-gap analysis needs.
  - **Edit**: keys `filePath, gitDiff, newString, oldString, originalFile, replaceAll, structuredPatch, userModified`, where `structuredPatch=[{"oldStart":1,"oldLines":2,"newStart":1,"newLines":5,"lines":[...]}]`.
  - **Bash**: `{stdout, stderr, interrupted, isImage, noOutputExpected}`.
- A tool call denied by permissions produced PreToolUse but **no PostToolUse**. The final `-p` JSON lists it under `permission_denials`. **[ran]**
- Untrusted workspace **[ran]**: Claude Code printed "Ignoring 4 permissions.allow entries from .claude/settings.json: this workspace has not been trusted". The project hooks still ran in `-p` mode. Each agent machine must trust the repo once, or set `hasTrustDialogAccepted` as the message says.
- Transcript **[ran]**: `transcript_path` = `~/.claude/projects/<cwd with / replaced by ->/<session_id>.jsonl`. Record `type`s seen: `user, assistant, attachment, system, queue-operation, last-prompt, tools-used, cost-state, data-flow-records, api-request-route, atis-latch, derived-from`. user/assistant records carry `uuid, parentUuid, promptId, sessionId, gitBranch, cwd, version, isSidechain, timestamp`. `cost-state` carries `totalCostUSD, totalLinesAdded, totalLinesRemoved`. This format is internal and undocumented, so use hooks as the primary feed and the transcript only as a backfill.
- The docs list many more events: SessionStart, Setup, UserPromptSubmit, UserPromptExpansion, PreToolUse, PermissionRequest, PermissionDenied, PostToolUse, PostToolUseFailure, PostToolBatch, Notification, SubagentStart, SubagentStop, TaskCreated, TaskCompleted, Stop, StopFailure, Interrupt, FileChanged, WorktreeCreate, WorktreeRemove, PreCompact, PostCompact, SessionEnd and others. Handler types are `command`, `http` (POSTs the input JSON; `url`, `headers`, `allowedEnvVars`), `mcp_tool`, `prompt` and `agent`. `"async": true` runs in the background. Exit 2 blocks; on PreToolUse, `hookSpecificOutput.permissionDecision:"deny"` with `permissionDecisionReason` denies. — [Claude Code hooks reference](https://code.claude.com/docs/en/hooks)
- PostToolUse `duration_ms` "Excludes time spent in permission prompts and PreToolUse hooks". PostToolUseFailure carries `error`, `is_interrupt` and `duration_ms`. SessionStart `source` is one of startup/resume/clear/compact/fork. — [Claude Code hooks reference](https://code.claude.com/docs/en/hooks)
- **HTTP hook to the lease server [ran]**: the PreToolUse `type:"http"` hook below, run as agent-b, got the server's JSON deny. Claude Code blocked the Edit and reported "Lease conflict: shop/pricing.py::apply_discount is leased by agent-a. Call acquire_lease or pick another task." The file was unchanged. The config used:
```json
{"hooks":{"PreToolUse":[{"matcher":"Edit|Write|MultiEdit","hooks":[
  {"type":"http","url":"http://127.0.0.1:8765/hook/pretooluse","timeout":5,"headers":{"X-Agent-Id":"agent-b"}}]}],
 "PostToolUse":[{"matcher":"*","hooks":[{"type":"command","command":"/path/rec.sh"}]}]}}
```

**Claude Code OpenTelemetry: live capture [ran]**
- I wrote a 20-line Python OTLP/HTTP-JSON sink on 127.0.0.1:4318 (`hookcap/otlp_sink.py`) and ran Claude Code with these variables:
```bash
CLAUDE_CODE_ENABLE_TELEMETRY=1 OTEL_METRICS_EXPORTER=otlp OTEL_LOGS_EXPORTER=otlp OTEL_TRACES_EXPORTER=otlp \
OTEL_EXPORTER_OTLP_PROTOCOL=http/json OTEL_EXPORTER_OTLP_ENDPOINT=http://127.0.0.1:4318 \
OTEL_METRIC_EXPORT_INTERVAL=2000 OTEL_LOGS_EXPORT_INTERVAL=1000 OTEL_LOG_USER_PROMPTS=1 OTEL_LOG_TOOL_DETAILS=1 \
CLAUDE_CODE_ENHANCED_TELEMETRY_BETA=1 OTEL_RESOURCE_ATTRIBUTES="agent.id=agent-a,team=blackbox"
```
  The sink received `/v1/logs` and `/v1/metrics`, but **no `/v1/traces` POST**, even with the beta flag set.
- Log events seen (scope `com.anthropic.claude_code.events`, attribute `event.name`) **[ran]**: `managed_settings_resolved, hook_registered, hook_execution_start, hook_execution_complete, plugin_loaded, user_prompt, api_request, tool_decision, tool_result, assistant_response`.
  - `api_request` carries `model`, input/output/cache tokens, `cost_usd`, `cost_usd_micros`, `duration_ms`, `ttft_ms` and `request_id`.
  - `tool_result` carries `tool_name`, `tool_use_id`, `success`, `duration_ms`, `tool_input` (with OTEL_LOG_TOOL_DETAILS=1) and input/result sizes.
  - `tool_decision` carries `decision`, `source` and `permission_mode`.
- Resource attributes **[ran]**: `service.name=claude-code`, `service.version=2.1.348`, `host.arch`, `os.type`, `os.version`, plus my `agent.id` and `team` from `OTEL_RESOURCE_ATTRIBUTES`. That variable is how to stamp agent identity on the telemetry.
- Every log record also carried `session.id`, `user.id`, `organization.id`, `user.account_uuid`, `user.account_id` and **`user.email`** **[ran]**. I redacted the email in the saved captures.
- Metrics seen **[ran]**: `claude_code.session.count`, `token.usage`, `cost.usage`, `lines_of_code.count`, `code_edit_tool.decision` and `active_time.total`.
- Docs:
  - Variables: `OTEL_LOG_USER_PROMPTS` (prompts are redacted by default), `OTEL_LOG_TOOL_DETAILS`, `OTEL_LOG_TOOL_CONTENT` (needs tracing; 60 KB limit), `OTEL_LOG_ASSISTANT_RESPONSES` and `OTEL_LOG_RAW_API_BODIES`.
  - Traces are beta and need `CLAUDE_CODE_ENHANCED_TELEMETRY_BETA=1` plus `OTEL_TRACES_EXPORTER`. Span names: `claude_code.interaction` > `claude_code.llm_request`, `claude_code.hook`, `claude_code.tool` > `claude_code.tool.blocked_on_user`, `claude_code.tool.execution`.
  - `prompt.id` is a "UUID v4 identifier linking all events produced while processing a user prompt".
  - `user.email` is "Always included when available".
  - Protocols: `grpc`, `http/json`, `http/protobuf`. Defaults: metrics every 60000 ms, logs every 5000 ms.
  — [Claude Code monitoring](https://code.claude.com/docs/en/monitoring-usage)
- Managed-settings form from the docs: `{"env":{"CLAUDE_CODE_ENABLE_TELEMETRY":"1","OTEL_METRICS_EXPORTER":"otlp","OTEL_LOGS_EXPORTER":"otlp","OTEL_EXPORTER_OTLP_PROTOCOL":"grpc","OTEL_EXPORTER_OTLP_ENDPOINT":"https://collector.example.com:4317","OTEL_EXPORTER_OTLP_HEADERS":"Authorization=Bearer example-token"}}` — [Claude Code monitoring](https://code.claude.com/docs/en/monitoring-usage)

**Codex CLI**
- **[ran]** In `@openai/codex` 0.178.0 (Apache-2.0, npm), `codex features list` shows `hooks  stable  true`, meaning hooks are on by default. `codex --help` lists `exec`, `resume`, `mcp`, `agents`, `queue`, `archive` and `migrate-rollouts` ("Inspect or migrate legacy local sessions to paginated thread history").
- Hook events: PreToolUse, PermissionRequest, PostToolUse, PreCompact, PostCompact, UserPromptSubmit, SubagentStop, Stop, PreModelRequest, PostModelRequest, Interrupt, SessionStart, SubagentStart and SessionEnd. — [Codex hooks](https://learn.chatgpt.com/docs/hooks) (redirected from developers.openai.com/codex/hooks)
- Payload: shared fields `session_id, transcript_path, cwd, hook_event_name, model`, plus `turn_id` (a Codex extension) and `permission_mode`. PreToolUse/PostToolUse add `tool_name, tool_use_id, tool_input`, with `tool_response` on Post. UserPromptSubmit adds `prompt`. PostModelRequest adds `status, error, token_usage`. — [Codex hooks](https://learn.chatgpt.com/docs/hooks)
- Matchers:
  - Shell and `exec_command` match "Bash".
  - **`apply_patch` matches "apply_patch", "Edit" or "Write"**, so one Edit matcher catches Codex file edits.
  - MCP tools match `mcp__server__tool`.
  - Hosted tools such as WebSearch are not covered.
  — [Codex hooks](https://learn.chatgpt.com/docs/hooks)
- Deny uses the same `hookSpecificOutput.permissionDecision:"deny"` JSON, or exit 2 with the reason on stderr. `"ask"`, `continue` and `suppressOutput` are unsupported on PreToolUse. — [Codex hooks](https://learn.chatgpt.com/docs/hooks)
- Locations: `/etc/codex/hooks.json`, `~/.codex/hooks.json`, a trusted project's `.codex/hooks.json`, or inline `[hooks]` in `config.toml`. Default timeout 600 s. Non-managed hooks must be reviewed and trusted (`/hooks`). "Treat tool hooks as a useful guardrail, not a complete enforcement boundary." — [Codex hooks](https://learn.chatgpt.com/docs/hooks)
- Hooks are "not supported with cloud orchestration" (Codex cloud tasks). — [Codex advanced config](https://learn.chatgpt.com/docs/config-file/config-advanced)
- OTel is off by default:
```toml
[otel]
environment = "staging"
exporter = { otlp-http = { endpoint = "https://otel.example.com/v1/logs", protocol = "binary", headers = { "x-otlp-api-key" = "${OTLP_TOKEN}" } } }
log_user_prompt = false
```
  Events emitted: `codex.conversation_starts, codex.api_request, codex.sse_event, codex.websocket_request, codex.websocket_event, codex.user_prompt, codex.agent_response, codex.guardian_assessment, codex.tool_decision, codex.tool_result`. — [Codex advanced config](https://learn.chatgpt.com/docs/config-file/config-advanced)
- `notify = ["python3", "/path/to/notify.py"]` belongs in user-level config only. It fires only on `agent-turn-complete` and passes one JSON argument with `type, thread-id, turn-id, cwd, input-messages, last-assistant-message`. — [Codex advanced config](https://learn.chatgpt.com/docs/config-file/config-advanced); "notify is user-level only" — [search summary of the same docs](https://developers.openai.com/codex/config-advanced)
- Session storage: state lives under `CODEX_HOME` (default `~/.codex`), with transcripts in, for example, `~/.codex/history.jsonl` (`persistence = "none"` turns this off). — [Codex advanced config](https://learn.chatgpt.com/docs/config-file/config-advanced)
- `~/.codex/sessions/YYYY/MM/DD/rollout-<timestamp>-<uuid>.jsonl` with `{timestamp,type,payload}` lines and a first-line `session_meta` comes from community sources only. One post claims `.jsonl.zst`. — [Daniel Vaughan blog](https://codex.danielvaughan.com/2026/03/30/codex-cli-session-analytics-jsonl-rollout); [toolpath-codex crate](https://docs.rs/toolpath-codex/0.4.0/src/toolpath_codex/paths.rs.html)

**Antigravity CLI (`agy`)**
- Events: SessionStart, PreToolUse, PostToolUse, PreInvocation, PostInvocation, Stop. There is **no UserPromptSubmit**, so prompts must come from the transcript.
- Config: workspace `.agents/hooks.json`, global `~/.gemini/config/hooks.json` ("Hooks in `~/.gemini/antigravity-cli/settings.json` aren't loaded").
- Stdin payload: `conversationId, workspacePaths, cwd, transcriptPath` ("persistent `transcript.jsonl`"), `toolCall.name`, `toolCall.args`.
- Tool names: `run_command, write_file, edit_file, read_file`.
- To block: exit 0 and print `{"decision":"deny"}`. "Non-zero exits, timeouts, and invalid JSON are treated as execution failures", which are logged and ignored, so the hook **fails open**.
- No OpenTelemetry is mentioned.
— [Antigravity hooks docs](https://antigravity.google/docs/hooks.md)
- A forum user reports that PreToolUse fires in the `agy` CLI but not in the IDE or desktop app (unofficial). — [Google AI forum](https://discuss.ai.google.dev/t/do-antigravity-ide-2-0-actually-execute-plugin-hooks-pretooluse-posttooluse-or-is-that-cli-only-right-now/176814)

**Grok Build (ex-Cursor)**
- Events: SessionStart, SessionEnd, UserPromptSubmit, PreToolUse, PostToolUse, PostToolUseFailure, PermissionDenied, Stop, StopFailure, Notification, SubagentStart, SubagentStop, PreCompact, PostCompact.
- Files: `~/.grok/hooks/*.json` and `<project>/.grok/hooks/*.json`. Handler `type` is `"command"` or **`"http"`** (`url`, `timeout`).
- Payload is camelCase: `hookEventName, sessionId, cwd, workspaceRoot, toolName, toolInput`. Env vars: `GROK_HOOK_EVENT, GROK_HOOK_NAME, GROK_SESSION_ID, GROK_WORKSPACE_ROOT`.
- To deny: print `{"decision":"deny","reason":"..."}` or exit 2. Errors fail open unless `"failClosed": true`.
- **Grok reads `.claude/settings.json` and `.cursor/hooks.json`**. Project hooks need trust (`/hooks-trust` or `--trust`).
- No OTel or transcripts are mentioned.
— [Grok Build hooks](https://docs.grok.com/build/features/hooks) (redirected from docs.x.ai)

**Fallbacks that work for any tool**
- Edits done through Bash (`sed`, `python -c`) are seen only as Bash commands by tool hooks. The diff is visible in git, though: the spike's attribution step works purely from commits plus git notes **[ran]**.
- Git hooks: `prepare-commit-msg` adds `Agent-Id:` and `Agent-Session:` trailers, and `post-commit` writes a note. I tested trailers and notes manually **[ran]**, not as installed hooks.
- `watchdog` 7.1.1 is on PyPI **[ran: pip index]** for a filesystem watcher (licence not checked).
- git-ai has agents call `git-ai checkpoint` from agent hooks, says it "doesn't use Git hooks", and covers Claude Code, Codex, Cursor, Gemini and others. — [git-ai README](https://github.com/acunniffe/git-ai)

### Inferences
- **One recorder endpoint, four adapters.** `POST /v1/hooks/{tool}` takes the raw hook JSON plus `X-Agent-Id`:
  - Claude Code and Grok Build use `type:"http"` hooks directly. Grok also picks up the committed `.claude/settings.json`.
  - Codex and Antigravity use a command shim: `curl -s -m 2 -X POST -H "X-Agent-Id: $AGENT_ID" --data-binary @- https://svc.<tailnet>.ts.net/v1/hooks/codex || true`. It must always exit 0, so the recorder never blocks the agent.
  - The normalizer maps camelCase (Grok) and `toolCall.*` (Antigravity) into one event schema (Q7).
- **Which capture path for which signal:**
  - Prompts: UserPromptSubmit (Claude, Codex, Grok) or the transcript (Antigravity).
  - Reads: PostToolUse Read/read_file, with Claude's `file.startLine`/`numLines` as the range.
  - Diffs: Claude `structuredPatch`; Codex `apply_patch` input; Antigravity `edit_file`/`write_file` args; git diff as ground truth for all.
  - Cost/tokens: Claude OTel `api_request`, Codex `codex.sse_event` or PostModelRequest `token_usage`.
- Use `OTEL_RESOURCE_ATTRIBUTES=agent.id=<a>` per agent. Drop `user.email` at the recorder (a privacy risk on a shared dashboard).
- Run the recorder as an async PostToolUse hook (`"async": true`) so it adds no latency. Only the lease check must be synchronous.

### Gaps
- The `-p` run sent no Claude Code traces. I did not test an interactive session, a longer `OTEL_TRACES_EXPORT_INTERVAL`, or whether the beta needs an account flag.
- I could not confirm in a single run that hook `prompt_id` equals OTel `prompt.id`. Both are UUIDs per prompt, but I overwrote the run-2 hook log before comparing (run-2 OTel `prompt.id` was 2ffabb15…; the surviving hook log is from a later run).
- I did not run Codex, Antigravity or Grok Build hooks live (no logins in the sandbox). Their payload shapes come from docs only. The Codex config examples above are built from the documented schema; the fetch tool's example was not verbatim.
- Codex 0.178.0 calls rollout files "legacy" (`migrate-rollouts`). The new "paginated thread history" storage format was not researched.
- Grok Build's CLI binary name and pricing were not checked.

---

## Q2. OpenTelemetry GenAI semantic conventions, and a collector config that forwards to the recorder

### Takeaway
The GenAI conventions (`gen_ai.*`, including `invoke_agent` and `execute_tool` agent spans) are still **Development** status. They have moved out of the main semconv repo into `open-telemetry/semantic-conventions-genai`. None of the four coding agents emits `gen_ai.*`: Claude Code uses its own `claude_code.*` names **[ran]** and Codex uses `codex.*`. So the recorder should store vendor events as-is and map them to `gen_ai.*` only on export. For a hackathon, skip the collector: the recorder can accept OTLP/HTTP JSON directly, as my 20-line sink did **[ran]**.

### Cited Findings
- opentelemetry.io's GenAI pages now say "GenAI semantic conventions have moved to the OpenTelemetry GenAI semantic conventions repository" and link https://github.com/open-telemetry/semantic-conventions-genai. Former sub-pages: agent spans, MCP, events, metrics. — [opentelemetry.io GenAI](https://opentelemetry.io/docs/specs/semconv/gen-ai/); [agent spans page](https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-agent-spans/index.md)
- The new repo covers spans, metrics and events for "GenAI clients, MCP (Model Context Protocol), and provider-specific conventions". Its Releases section was empty when fetched, and its Schema URL section says "TODO". — [semantic-conventions-genai](https://github.com/open-telemetry/semantic-conventions-genai)
- From search snippets of the official agent-spans page and secondary sources:
  - Agent spans are "Development".
  - `gen_ai.operation.name` is Required, with values including `invoke_agent` and `execute_tool`. Span names are `invoke_agent {agent_name}` and `execute_tool {tool_name}`.
  - Attributes include `gen_ai.tool.name`, `gen_ai.tool.call.id` and `gen_ai.agent.name`.
  - "existing instrumentations on v1.36.0 or earlier SHOULD NOT change the version of the GenAI conventions that they emit by default".
  — [search snippet of agent-spans page](https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-agent-spans/index.md); [Honeycomb agents docs](https://docs.honeycomb.io/send-data/use-cases/agents.md); [Dash0 explainer](https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained)
- Claude Code emits `claude_code.*` events and spans, not `gen_ai.*` **[ran]**; span names are in [Claude Code monitoring](https://code.claude.com/docs/en/monitoring-usage). Codex emits `codex.*` events — [Codex advanced config](https://learn.chatgpt.com/docs/config-file/config-advanced).
- **[ran]** A stdlib-only `ThreadingHTTPServer` that accepts POSTs to `/v1/logs` and `/v1/metrics` with `content-type: application/json` worked as the OTLP endpoint for Claude Code with `OTEL_EXPORTER_OTLP_PROTOCOL=http/json`. That needs no collector or protobuf. File: `hookcap/otlp_sink.py`.

### Inferences
- Draft collector config for the svc node (not run in this pass):
```yaml
receivers:
  otlp:
    protocols:
      grpc: { endpoint: 127.0.0.1:4317 }
      http: { endpoint: 127.0.0.1:4318 }
processors:
  batch: {}
  attributes/scrub:            # drop PII before storage
    actions:
      - { key: user.email, action: delete }
      - { key: user.account_uuid, action: delete }
exporters:
  otlphttp/recorder:
    endpoint: http://127.0.0.1:8700/v1/otlp   # recorder appends /v1/logs etc.
    encoding: json
  file/raw: { path: /var/lib/blackbox/otlp.jsonl }
service:
  pipelines:
    logs:    { receivers: [otlp], processors: [attributes/scrub, batch], exporters: [otlphttp/recorder, file/raw] }
    metrics: { receivers: [otlp], processors: [batch], exporters: [otlphttp/recorder] }
    traces:  { receivers: [otlp], processors: [batch], exporters: [otlphttp/recorder] }
```
  Publish it to the tailnet with `tailscale serve`, as in the tailscale notes. Agents then set `OTEL_EXPORTER_OTLP_ENDPOINT=https://svc.<tailnet>.ts.net:4318`.
- Export mapping: `claude_code.tool_result`/`codex.tool_result` become `execute_tool {tool_name}` spans with `gen_ai.tool.name` and `gen_ai.tool.call.id`=tool_use_id. One agent session becomes an `invoke_agent {agent_id}` span with `gen_ai.conversation.id`=session_id. Label it "experimental (Development) conventions".

### Gaps
- I could not open the new repo's docs folder (404s on guessed paths; `gh api` was blocked for this repo in this session). So the exact attribute list, requirement levels, release version and the `OTEL_SEMCONV_STABILITY_OPT_IN` value are unverified.
- The collector config above is unrun: no `otelcol-contrib` in the sandbox, and I did not open the collector docs.

---

## Q3. The lease server: MCP spec and SDKs, Streamable HTTP over the tailnet, tree-sitter symbol graph, lease semantics, prototype

### Takeaway
The prototype works end to end **[ran]**:
- tree-sitter extracts functions, classes, methods and fields plus call edges.
- An MCP server on the **`mcp` 2.3.0** Python SDK (protocol **2026-07-28**) grants and denies symbol leases over Streamable HTTP. It was tested from the SDK's own client and from **Claude Code 2.1.348 as an MCP client**.
- A Claude Code `http` PreToolUse hook makes the lease binding, actually blocking a conflicting Edit.

Watch three things: `mcp` 2.x renamed `FastMCP` to `MCPServer`; DNS-rebinding protection rejects any Host header not allow-listed (add the MagicDNS name); and name-based call resolution is approximate.

### Cited Findings

**MCP spec and SDKs**
- "The **current** protocol version is **2026-07-28**." Every request declares its version in `_meta` (`io.modelcontextprotocol/protocolVersion`) and, on Streamable HTTP, in the `MCP-Protocol-Version` header. `server/discover` returns versions, capabilities and identity in one request. For interop with "handshake-based protocol revisions (`2025-11-25` and earlier)" there is a backward-compatibility section. — [MCP versioning](https://modelcontextprotocol.io/specification/versioning)
- **[ran]** PyPI `mcp` latest is **2.3.0** (MIT); `mcp.types.LATEST_PROTOCOL_VERSION == "2026-07-28"`. Importing `mcp.server.fastmcp` fails with: "This is mcp 2.x, where FastMCP was renamed to MCPServer (from mcp.server.mcpserver import MCPServer) … see the migration guide at https://py.sdk.modelcontextprotocol.io/v2/migration/#fastmcp-renamed-to-mcpserver or pin 'mcp<2'".
- **[ran]** npm: `@modelcontextprotocol/sdk` latest is **1.32.2** (MIT; the v1 line). The v2 TypeScript SDK is split into **`@modelcontextprotocol/server` 2.5.0, `@modelcontextprotocol/client` 2.5.0, `@modelcontextprotocol/core` 2.5.0**, plus `@modelcontextprotocol/node` 2.1.2, `/express` 2.0.2 and `/inspector` 2.19.0 (from `npm search`). The standalone `fastmcp` PyPI package is 4.2.10.
- **[ran]** `MCPServer.streamable_http_app(streamable_http_path='/mcp', json_response=False, stateless_http=False, session_idle_timeout=1800, max_sessions=10000, transport_security=None, host='127.0.0.1')`. The default `TransportSecuritySettings` has `enable_dns_rebinding_protection=True` and `allowed_hosts=["127.0.0.1:*","localhost:*","[::1]:*"]`. With `allowed_hosts` extended, POST `/mcp` with `Host: evil.example.com` returned **421**. `Host: svc.tail1234.ts.net` (allow-listed) passed the host check: it returned 400 for my bare ping, the same as 127.0.0.1, which fits the missing protocol headers.
- **[ran]** Tool return types: tools returning `list[dict]` came back as `structured_content={"result":[...]}`. Tools returning a plain `dict` came back as one JSON **text** content block. Use TypedDict or pydantic return types if clients need structured output.
- **[ran]** `mcp.client.client.Client(url)` opened 2 sessions in 129 ms. An `acquire_lease` round trip on localhost took 3.5 ms.
- **[ran]** Claude Code as client: `claude -p … --mcp-config mcp.json --strict-mcp-config --allowedTools mcp__leases__symbol_neighbors mcp__leases__acquire_lease`, with `{"mcpServers":{"leases":{"type":"http","url":"http://127.0.0.1:8766/mcp"}}}`. It called both tools, returned the correct callers, and the server logged `agent-c acquire … grant`.
- Client configs for the tailnet URL (Claude `claude mcp add --transport http`, Codex `[mcp_servers.x] url=`, Antigravity `agy mcp add --type http`) are in the earlier note — `/home/user/Pomodoro-Timer/research_notes/Two reusable hackathon PRDs/tailscale_four_agents.md`, citing [Claude Code MCP](https://code.claude.com/docs/en/mcp), [Codex MCP](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) and [Antigravity MCP](https://antigravity.google/docs/ide-mcp).

**tree-sitter**
- **[ran]** `tree-sitter` 0.27.0 (MIT), `tree-sitter-python` 0.25.0 (MIT), `tree-sitter-language-pack` 2.2.0 (MIT; 426 languages in its manifest), `tree-sitter-javascript` 0.25.0, `tree-sitter-typescript` 0.23.2; npm `web-tree-sitter` 0.27.3 (MIT). API used: `Language(tspython.language())`, `Parser(lang)`, `Query(lang, src)`, `QueryCursor(q).captures(node)`, which returns a dict of capture name to nodes.
- **[ran]** On the sample repo `symgraph.py` found 11 symbols (class `Cart`, fields `Cart.currency` and `Cart.items`, 4 methods, constant `TAX_RATE`, 3 functions) and 4 call edges (`Cart.total→compute_total`, `Cart.cheapest_after_discount→apply_discount`, `compute_total→apply_discount`, `compute_total→add_tax`) in 48 ms. `symbols_for_lines("shop/pricing.py",13,14)` maps to `compute_total`.
- **[ran]** Scale: on the `mcp` package (124 files, 28,027 lines) it extracted 2,397 symbols and 4,586 call sites in 0.16 s.
- **[ran]** Language pack: there is no `get_parser` in 2.2.0. Use `get_language("typescript")` plus `get_tags_query("typescript")`. The tags query returned the captures `definition.function, definition.class, definition.method, definition.field, definition.interface, reference.call, name` on a TS snippet, which gives multi-language symbols without hand-written queries.

**Lease semantics, as implemented and tested [ran]** (`leases.py`, SQLite; `BEGIN IMMEDIATE` for atomic all-or-nothing grants)
- Modes: `edit` changes the body; `signature` changes the interface or semantics, which affects callers.
- Rules:
  - R1: deny if another agent holds any lease on the symbol (`held`, with holder, mode and expiry).
  - R2: deny a `signature` lease if another agent holds a lease on a caller (`caller_held`).
  - R3: deny any lease on a symbol whose callee is under another agent's `signature` lease (`callee_changing`). `allow_callee_change=true` turns this into a grant with a warning.
  - Unknown symbols are denied (`unknown_symbol`).
  - TTL with `renew` (fails once expired), `release` (one lease or all of an agent's), and `who_holds`.
- Two-agent test results:
  - A got a signature lease on `apply_discount` (TTL 2 s).
  - B was denied the same symbol (`held`).
  - B was denied `Cart.cheapest_after_discount` (`callee_changing`), then granted it with a warning when forced.
  - B was granted a signature lease on `add_tax`.
  - B was denied `nope` (`unknown_symbol`).
  - After 2.5 s, A's renew returned `renewed:false` and B was granted `apply_discount`.
  - B's release-all freed 3 leases.
  - Every decision landed in `lease_events`, which feeds attribution.
- Enforcement through hooks: `POST /hook/pretooluse` maps Edit `old_string` to a line range, then to symbols, and calls `check_edit`. Its JSON deny was honoured by Claude Code (Q1).

### Inferences
- MCP tool set to ship: `list_symbols(file_prefix)`, `symbol_neighbors(symbol_id)`, `acquire_lease(agent_id, symbol_ids[], mode, ttl_s, intent, allow_callee_change)`, `renew_lease`, `release_lease`, `who_holds`, plus `check_edit(agent_id, file, start_line, end_line)` and `my_leases(agent_id)`. Hook endpoints: `/hook/pretooluse` for Claude Code and Grok (http hooks) and a command shim for Codex and Antigravity (Codex `apply_patch` matches "Edit"; Antigravity uses `edit_file`/`write_file`).
- Run on svc with `allowed_hosts=["127.0.0.1:*","localhost:*","svc.<tailnet>.ts.net:*"]` behind `tailscale serve`. Require a bearer token if it is ever Funnelled.
- Default policy: unleased edits are allowed with a warning (`additionalContext`). Held symbols are denied. Hooks fail open in Antigravity and Grok by default and in Claude unless `onFailure:"block"`, so treat leases as **coordination, not security**.
- Improvement over the spike: the hook shim should run tree-sitter on the agent's **local** file and send symbol IDs, because the server's copy of the repo drifts from each agent's worktree.

### Gaps
- Call resolution is by simple name. There are no imports or types, so common names (`add`, `append`) give false edges and dynamic calls are missed. I did not evaluate precise options (stack-graphs, SCIP or LSP indexers).
- I did not test the MCP server across a real tailnet (no tailscaled in the sandbox), from Codex, Antigravity or Grok Build as clients, or with old 2025-11-25 clients.

---

## Q4. Speculative merge: conflict detection without a worktree, then tests in a temporary worktree

### Takeaway
`git merge-tree --write-tree --name-only --messages A B` detects textual conflicts in about 3 ms with no index or worktree. Folding clean branches with `git commit-tree` and testing the result in a detached `git worktree` took 0.3 s in total **[ran]**. The check also caught the case that matters most: two agent branches that merge cleanly as text but fail a test together.

### Cited Findings
- `--write-tree` mode "Performs a merge, but does not make any new commits and does not read from or write to either the working tree or index." Output is the tree OID, then conflicted file info, then informational messages. Exit 0 means clean, 1 means conflicts, anything else is an error. `--stdin` takes batch merges (exit 0 for clean and conflicted alike). `--quiet` exits early. Don't parse the free-form messages; parse the conflicted-file section and the exit status. The docs' example chains into `git commit-tree $NEWTREE -p $BRANCH1 -p $BRANCH2`. — [git-merge-tree docs](https://git-scm.com/docs/git-merge-tree)
- **[ran]** `blackbox.py specmerge` on the planted repo (git 2.43.0):
  - `agent/a + agent/b`: clean (3.3 ms).
  - `agent/a + agent/c`: exit 1, `CONFLICT (content): Merge conflict in shop/pricing.py` (3.1 ms).
  - `agent/b + agent/c`: clean (2.3 ms).
  - Combined: folded a+b with `commit-tree`, skipped c. `git worktree add --detach` took 7.6 ms. pytest gave **"1 failed, 3 passed"** in 0.27 s. Whole command 0.30 s.
  - Each branch alone was green (a: 3 passed, b: 4 passed, c: 3 passed).

### Inferences
- Run specmerge on every agent push (PostToolUse on `git push`, or a 60 s poll of `refs/heads/agent/*` on svc). Show a matrix of pairwise text conflicts plus the combined test verdict. Block the human merge button on red.
- Real repos need the worktree reused (`git worktree add` once, then `git checkout --detach <commit>`), with dependencies cached, plus a fast test subset and a full run in the background.

### Gaps
- The `--write-tree` version (2.38) is not stated on the docs page I opened; it comes from background knowledge and the task brief.
- I timed only a toy repo. Large-repo timing is unmeasured.

---

## Q5. Regression attribution: bisect across agent commits, map the failing test to symbols, then to agent and prompt, and find the context gap

### Takeaway
On the planted repo, attribution **[ran]** found the culprit in 1.0–1.7 s:
- `git bisect run` found the first bad commit.
- `pytest --cov-context=test` showed which symbols the failing test executes.
- Each agent commit's diff was mapped to symbols, and its git note gave the agent, session and prompt.
- The recorder log showed that agent-a changed `apply_discount` without ever reading `shop/cart.py`, which holds a caller, and had been denied a signature lease because agent-b held that caller.

Two real pitfalls surfaced and were fixed: naive bisect blames the wrong commit when the failing test doesn't exist on older commits, and semantic conflicts show up as a "bad merge with two good parents".

### Cited Findings (all [ran]; `blackbox.py attribute`, `bisect_step.py`, `scenario.sh`, `demo.sh`)
- Planted scenario:
  - base: `apply_discount(price, pct)` takes a percent.
  - agent-b (Codex) adds `Cart.cheapest_after_discount` calling `apply_discount(p, pct)` with a percent, plus `test_cheapest`.
  - agent-a (Claude Code) switches `apply_discount` to a fraction, updates `compute_total` to pass `pct / 100`, and updates its own test.
  - Each branch is green. Merged, `test_cheapest` fails with `assert -900 == 45.0`.
- **Pitfall 1 (naive bisect)**: on commits without `test_cheapest`, pytest exits **4** ("not found"). `git bisect run` treats exit codes 1–127 (except 125) as bad, so naive bisect blamed agent-a's commit `4971277` alone, which is wrong. Fix: `bisect_step.py` maps 0→good, 1→bad, 4/5 (not found / no tests collected)→good, anything else→125 (skip).
- **Merge-commit history** (b merged, then a): fixed bisect found `merge agent/a` as first bad in 2 runs (0.54 s), with `first_bad_is_merge: true`. Both parents are good: the signature of a semantic conflict. The tool then scores the agent commits on both sides.
- `--first-parent` bisect found the same merge in 1 run. **Linear (rebased) history**: first bad was agent-a's rebased commit `c2b25b4` in 1 run.
- Coverage: `pytest --cov=shop --cov-context=test --cov-report= <test>`, then `coverage json --show-contexts -o cov.json`. The per-line contexts showed the failing test executes `Cart.__init__, Cart.add, Cart.cheapest_after_discount, Cart.items, apply_discount`.
- Changed symbols: `git diff -U0 <commit>^1 <commit>` hunks mapped through `symbols_for_lines`. agent-a changed `apply_discount` and `compute_total` (overlap with the test: `apply_discount`). agent-b changed `Cart.cheapest_after_discount`.
- Output of `demo.sh` (whole pipeline 3.0 s wall):
```
first bad: <merge> (merge=True); naive bisect said <agent-a commit>
most likely: agent-a via claude-code, session sess-a-01
prompt: Make apply_discount take a fraction instead of a percent; keep compute_total behaviour
context gap: changed shop/pricing.py::apply_discount but never read shop/cart.py (it holds caller shop/cart.py::Cart.cheapest_after_discount)
context gap: changed shop/pricing.py::compute_total but never read shop/cart.py (it holds caller shop/cart.py::Cart.total)
lease denied earlier: {'symbol_id': 'shop/pricing.py::apply_discount', 'mode': 'signature', 'reason': 'caller_held', 'holder': 'agent-b', 'caller': 'shop/cart.py::Cart.cheapest_after_discount'}
other side of the interaction: ['agent-b']
```
- Scoring used: overlap count + 2 × (gaps whose neighbour the failing test executes) + lease denials. agent-a scored 4, agent-b 1.
- Coverage-context options are documented by pytest-cov and coverage.py. I relied on the installed tools' behaviour and did not open their docs.

### Inferences
- The report must name **both agents** for merge-type failures. The "who should have known" call comes from the context gap: changed a symbol whose callers' files were never read, or edited a caller without reading the callee's current version, or proceeded after a denied lease.
- In linear history the blamed commit depends on merge order. Present it as "the commit that exposed it", with the other side listed.
- Flaky tests poison bisect. Re-run the failing test 3 times before bisecting, and map flaky results to 125.
- Coverage runs only on the bad commit (one test), so the overhead is small.

### Gaps
- Not tested: multi-commit agent branches, squash merges (notes and diff mapping get coarser), or non-Python tests (`--cov-context` is Python-only; JS needs another coverage source).

---

## Q6. Line-level provenance in git notes, plus alternatives

### Takeaway
Git notes work for per-commit agent metadata **[ran]**. A JSON note in `refs/notes/blackbox` survived a rebase via `notes.rewriteRef`, pushes only with an explicit refspec, and is **not fetched by a plain clone**. GitHub has not displayed notes since 2014, so also put coarse provenance in commit trailers (visible on GitHub). Store line-level ranges in the note using the **Agent Trace 0.1.0** record shape, which is CC BY 4.0, has listed supporters, and leaves storage open.

### Cited Findings
- **[ran]** Write: `git notes --ref=blackbox add -f -m '{"v":1,"agent_id":"agent-a","tool":"claude-code","session_id":"sess-a-01","prompt_sha256_16":"…","prompt":"…"}' <commit>`. Read: `git log --notes=blackbox --format='%h %an%n%N'`.
- **[ran]** Rebase: with `git config notes.rewriteRef refs/notes/blackbox`, `git rebase agent/b` copied agent-a's note to the rebased commit `c2b25b4`.
- **[ran]** Push and fetch:
  - `git push origin 'refs/notes/*:refs/notes/*'` put `refs/notes/blackbox` on the bare remote.
  - A fresh `git clone` had **0** notes.
  - `git fetch origin 'refs/notes/*:refs/notes/*'` brought **4**.
  - Trailers read back with `%(trailers:key=Agent-Id,valueonly)` gave `agent-b`.
- GitHub: an 14 Aug 2014 update says notes display "is no longer supported" (it was announced in 2010). — [GitHub blog: Git Notes Display](https://github.blog/news-insights/the-library/git-notes-display/) (via search summary)
- Agent Trace:
  - Version 0.1.0, status RFC, January 2026.
  - Required fields: `version, id (UUID), timestamp (RFC 3339), files`. Optional: `vcs{type,revision}`, `tool{name,version}`, `metadata`.
  - `files[].path` holds `conversations[]`, each with `ranges[]{start_line,end_line,content_hash?,contributor?}`, `contributor{type: human|ai|mixed|unknown, model_id?}`, `url` and `related`.
  - Storage is intentionally unspecified (files, git notes or databases). Licence CC BY 4.0.
  - Partners: Amp, Amplitude, Cline, Cloudflare, Cognition, git-ai, Jules, OpenCode, Tapes, Vercel.
  — [agent-trace.dev](https://agent-trace.dev/); repo [cursor/agent-trace](https://github.com/cursor/agent-trace)
- git-ai (Apache-2.0): agents call `git-ai checkpoint`, and at commit it builds an "Authorship Log" linking line ranges to sessions, stored as a git note (`git log --show-notes="ai"`). It claims it survives rebase, cherry-pick, squash, amend and pull, but not `filter-repo`. It ships `git ai blame` and `git ai stats` and follows its own "Git AI standard" v3.0.0. — [git-ai README](https://github.com/acunniffe/git-ai). A secondary source says notes live under `refs/notes/ai`. — [search summary](https://github.com/acunniffe/git-ai)
- Claude Code adds a `Co-Authored-By:` trailer by default; it is configurable via `attribution.commit`. — earlier note citing [Claude Code settings](https://code.claude.com/docs/en/settings-reference#attribution-commit)

### Inferences
- Use three layers:
  1. Trailers (`Agent-Id`, `Agent-Session`, `Agent-Prompt-Sha`), added by a `prepare-commit-msg` hook.
  2. A per-commit note in `refs/notes/blackbox`: an Agent Trace record built from Edit `structuredPatch` `newStart/newLines` per file, with `contributor.type:"ai"` and `model_id`, plus our `metadata.agent_id/session_id/prompt_id/lease_ids`.
  3. The full prompt and tool log in the recorder DB, never in git, because prompts may hold secrets.
- Add `remote.origin.fetch +refs/notes/*:refs/notes/*` and a push refspec to the repo setup script, or the notes silently won't sync.

### Gaps
- Line-range notes in Agent Trace shape were designed but not built in the spike, which stored per-commit JSON only.
- git-ai's notes ref and standard document were not opened directly, and I did not check whether it is Agent-Trace-conformant.

---

## Q7. Data model, APIs and MCP tools, storage and UI, and architecture (plain, AWS for KAIROS, Databricks for DeveloperWeek)

### Takeaway
Plain stack: one svc node on the tailnet runs the recorder (OTLP plus hook ingest), the lease MCP server, the merge/attribution runner and the dashboard. Storage is SQLite for leases (transactional) and DuckDB for analytics; DuckDB read the heterogeneous hook JSONL directly **[ran]**. The AWS variant swaps in managed ingest, storage and Bedrock summaries. The Databricks variant lands events in Delta tables and asks Genie, but Free Edition quotas and its restricted outbound network mean the lease server must stay on the tailnet.

### Cited Findings
- **[ran]** DuckDB 2.0.1 (MIT): `read_json_auto('events.jsonl', union_by_name=true)` loaded mixed hook payloads. Nested access worked (`tool_input.file_path`). A timeline query (`ORDER BY ts`) and `list(DISTINCT tool_input.file_path) … GROUP BY agent_id` (files read per agent) both ran.
- **[ran]** SQLite with `BEGIN IMMEDIATE` gave atomic multi-symbol lease grants in a single process. Multi-process contention was not tested.
- Databricks Free Edition:
  - Serverless only. "One SQL warehouse, limited to a 2X-Small cluster size". "Max of 5 concurrent job tasks per account". "One active pipeline per pipeline type".
  - "Up to 3 Databricks Apps per account", running "up to 24 hours after being started". One AI Search endpoint. One Lakebase project.
  - Model serving: no GPU, "Certain models not available".
  - "outbound internet access is restricted to a limited set of trusted domains". No account console. "may not be used for commercial purposes".
  - Exceeding quota shuts compute down "for the rest of the day" without deleting data.
  — [Databricks Free Edition limitations](https://docs.databricks.com/aws/en/getting-started/free-edition-limitations)
- Genie on Free Edition: community-reported soft limits of about 20 questions/min in the UI and about 5/min via the API (unofficial). — [Databricks community thread](https://community.databricks.com/t5/generative-ai/are-there-limits-set-for-agent-mode-in-databricks-free-edition/m-p/155797)
- Crusoe Managed Inference:
  - OpenAI-compatible at `https://api.inference.crusoecloud.com/v1`, with a key from Console > Security > Inference API Key.
  - Model IDs look like `meta-llama/Llama-3.3-70B-Instruct`, `openai/gpt-oss-120b`, `deepseek-ai/DeepSeek-V3-0324`; `GET /v1/models` lists them.
  - Five serverless models were deprecated on 12 Sep 2026.
  - Alternate hosts appear in third-party docs.
  — search summary of [Crusoe managed inference overview](https://docs.crusoecloud.com/managed-inference/overview), [Crusoe quickstart](https://docs.crusoecloud.com/quickstart/getting-started-with-managed-inference), [LiteLLM Crusoe provider](https://docs.litellm.ai/docs/providers/crusoe)
- Bedrock in India: AWS blogs describe Claude access from ap-south-1 via geographic (India) cross-region inference (Mumbai↔Hyderabad) and via global cross-region inference. The model lists differ between posts. — [AWS ML blog: India CRIS](https://aws.amazon.com/blogs/machine-learning/amazon-bedrock-expands-claude-model-availability-to-india-cross-region-inference/); [AWS ML blog: Global CRIS India](https://aws.amazon.com/blogs/machine-learning/access-anthropic-claude-models-in-india-on-amazon-bedrock-with-global-cross-region-inference)

### Inferences

**Data model (one recorder DB; every table carries `agent_id`)**
| Table | Key columns |
|---|---|
| agents | agent_id, tool (claude-code/codex/grok-build/antigravity), model, host (tailnet name), branch, worktree |
| sessions | session_id, agent_id, started_at, ended_at, transcript_path, base_commit, end_reason |
| prompts | prompt_id, session_id, ts, text (redactable), sha256 |
| events | event_id, ts, agent_id, session_id, prompt_id, kind (prompt/tool_pre/tool_post/tool_fail/stop/session_start/session_end/lease/commit/test/otel), tool_name, tool_use_id, file_path, payload (JSON), source (hook/otel/transcript/git/fs) |
| reads | session_id, file_path, start_line, end_line, file_sha, ts (from Read `file.startLine/numLines`) |
| edits | session_id, tool_use_id, file_path, hunks (structuredPatch), symbol_ids[], ts |
| symbols / edges | commit, symbol_id (`path::Qual.name`), kind, file, start_line, end_line, parent / commit, src, dst, kind |
| leases / lease_events | as in `leases.py` (Q3) |
| commits | sha, agent_id, session_id, prompt_ids[], branch, parents[], note (Agent Trace JSON) |
| spec_merges | run_id, ts, branches[], pair_results, combined_commit, tests_rc, failing_tests[], duration_ms |
| test_runs / test_cov | run_id, commit, test_id, outcome, duration / commit, test_id, symbol_id |
| incidents | incident_id, test_id, first_bad, is_merge, suspects (JSON as in Q5), summary (LLM), status |

**APIs**
- Recorder:
  - `POST /v1/hooks/{tool}` (raw hook JSON; `X-Agent-Id`).
  - `POST /v1/otlp/v1/{logs|metrics|traces}` (OTLP/HTTP JSON).
  - `GET /v1/timeline?agent=&since=`, `GET /v1/sessions/{id}`.
  - `GET /v1/stream` (SSE for the dashboard).
- Lease MCP (Streamable HTTP `/mcp`): `list_symbols, symbol_neighbors, acquire_lease, renew_lease, release_lease, who_holds` (built and tested) plus `check_edit, my_leases` (to add). Plain HTTP: `POST /hook/pretooluse` (tested).
- Merge/attribution: `POST /v1/specmerge {branches[]}` returns the Q4 JSON. `POST /v1/attribute {test_id, good, bad}` returns the Q5 JSON. `GET /v1/incidents/{id}`.

**Plain architecture (tailnet)**
- 4 agent laptops or containers. Hooks POST to `https://svc.<tailnet>.ts.net/v1/hooks/*`; OTel goes to `:4318`.
- The svc node runs:
  - recorder (Starlette/uvicorn) with DuckDB and SQLite;
  - lease MCP server (`mcp` 2.3.0);
  - runner (a bare repo clone plus a reused worktree pool; specmerge on push; attribution on red);
  - dashboard (a static page: timeline swimlanes per agent, lease board, merge matrix, incident card).
- Everything is published with `tailscale serve`, as in the tailscale notes.

**AWS variant (KAIROS, AWS jury)** — not run in this pass
- Hooks go to API Gateway HTTP API, then a Lambda normalizer, then Firehose, then S3 (raw JSONL to Parquet, queried with Athena).
- Leases live in DynamoDB (conditional writes, TTL attribute).
- The runner is an ECS/Fargate task or a small EC2 node on the tailnet.
- Incident summaries come from Bedrock Claude via India cross-region inference. Metrics and alarms go to CloudWatch. The dashboard is on S3+CloudFront or Amplify.
- The lease MCP server can stay on the tailnet node with DynamoDB as its store.

**Databricks variant (DeveloperWeek, Databricks challenge)** — not run
- Hand off JSONL/Parquet in batches from svc to a Unity Catalog Volume, then a single Lakeflow pipeline into bronze/silver/gold Delta tables (`events`, `leases`, `incidents`).
- A Genie space answers "which agent broke test X this hour" in natural language. A Databricks App (up to 3, 24 h runtime) hosts the dashboard.
- Leases and hooks stay on the tailnet, because Free Edition outbound traffic is restricted and nothing there can reach the tailnet.
- Optional: Crusoe (another DeveloperWeek sponsor) as the OpenAI-compatible model for incident narratives.

### Gaps
- I opened no AWS service docs (API Gateway, Firehose, DynamoDB TTL, CloudWatch) and verified no quotas. The AWS variant is architecture only.
- Not verified: Databricks Volume upload API and CLI, whether Genie is on Free Edition, and Foundation Model API availability. Crusoe docs were seen only via search summaries, not opened.

---

## Q8. Module split for four parallel agents, interface contracts, seed data and demo script; libraries and licences; risks

### Takeaway
Split by component, with humans owning `contracts/`:
- A: capture and recorder.
- B: symbol graph and lease MCP.
- C: speculative merge, attribution and notes.
- D: dashboard, seed data and demo.

The demo is a 3-second script **[ran]** that builds the planted repo, shows the merge matrix, merges red and prints the attribution card. Licences are all permissive (MIT, BSD-3 or Apache-2.0). The biggest risks are hooks that fail open, edits that bypass the Edit matcher, symbol-mapping drift across worktrees, privacy of captured prompts and emails, and undocumented transcript formats.

### Cited Findings
- **[ran]** Licences from installed metadata:

  | Package | Version | Licence |
  |---|---|---|
  | mcp | 2.3.0 | MIT |
  | tree-sitter | 0.27.0 | MIT |
  | tree-sitter-python | 0.25.0 | MIT |
  | tree-sitter-language-pack | 2.2.0 | MIT |
  | coverage | 7.18.0 | Apache-2.0 |
  | pytest | 9.2.0 | MIT |
  | pytest-cov | 7.1.0 | MIT |
  | duckdb | 2.0.1 | MIT |
  | uvicorn | 0.58.0 | BSD-3-Clause |
  | starlette | 1.10.0 | BSD-3-Clause |
  | httpx | 0.29.0 | BSD-3-Clause |
  | @modelcontextprotocol/sdk (npm) | 1.32.2 | MIT |
  | web-tree-sitter (npm) | 0.27.3 | MIT |
  | @openai/codex (npm) | 0.178.0 | Apache-2.0 |

  Also seen: opentelemetry-sdk and opentelemetry-exporter-otlp 1.46.1 on PyPI (licence not checked).
- **[ran]** `demo.sh` (build repo, specmerge, merge b then a, attribute) completed in 3.0 s wall time (output in Q5).
- Hooks are guardrails, not enforcement: Codex says so explicitly; Antigravity ignores failing hooks; Grok fails open unless `failClosed`. — [Codex hooks](https://learn.chatgpt.com/docs/hooks); [Antigravity hooks](https://antigravity.google/docs/hooks.md); [Grok Build hooks](https://docs.grok.com/build/features/hooks)
- Claude Code OTel always includes `user.email` when available. — [Claude Code monitoring](https://code.claude.com/docs/en/monitoring-usage); confirmed **[ran]**
- In an untrusted workspace, project permission rules are ignored **[ran]**. Codex project hooks need a trusted project; Grok project hooks need `/hooks-trust`. — [Codex hooks](https://learn.chatgpt.com/docs/hooks); [Grok Build hooks](https://docs.grok.com/build/features/hooks)

### Inferences

**Module split and contracts (commit `contracts/` in hour 0; humans approve changes)**
| Agent (tool) | Owns | Consumes / produces (contract) |
|---|---|---|
| A, Claude Code | `capture/`: hook shims and configs for 4 tools, normalizer, OTLP endpoint, recorder REST + SSE, DuckDB/SQLite store | produces `contracts/event.schema.json` events; serves `/v1/timeline`, `/v1/stream` |
| B, Codex | `leases/`: tree-sitter symgraph (Python + TS via tags queries), lease store, MCP server, `/hook/pretooluse` | `contracts/symbol_id.md` (`path::Qual.name`), `contracts/lease_tools.json` (MCP tool schemas above); emits `kind:"lease"` events to A |
| C, Antigravity CLI (or a 2nd Claude) | `runner/`: specmerge, bisect wrapper, coverage→symbols, context gap, scorer, notes writer | `contracts/attribution_report.schema.json` (the Q5 JSON), `contracts/note.schema.json` (Agent Trace + metadata); reads A's events and B's graph |
| D, Grok Build | `web/` dashboard (timeline swimlanes, lease board, merge matrix, incident card), `seed/` (scenario + events JSONL), `demo/` script, README | reads A's REST/SSE and C's reports; fixtures = the seed events so D never waits on A |

- **Seed data**: write at the event, modelled on `scenario.sh`. It needs 3 agent branches (one semantic conflict, one textual conflict), a recorder log with prompts, reads, edits, Bash test runs and one lease denial, and git notes and trailers per commit.
- **Demo script beats**:
  1. Four agents' swimlanes fill live.
  2. Agent B's Edit is blocked by a lease (the Q1 http hook).
  3. The merge matrix shows a+b "clean but red" and a+c conflicting.
  4. Humans merge anyway and main goes red.
  5. The incident card names agent-a, its prompt, "never read shop/cart.py" and "lease denied: caller_held by agent-b", with one click to the note on the commit.
- **Dogfooding**: the team can run Black Box on its own four build agents at the event. It is good for the pitch but adds failure risk, so keep a recorded fallback.

**Risks and mitigations**
- Fail-open hooks and bypasses: Bash edits, `sed` and generated files bypass Edit matchers. Use git diff as ground truth, a post-commit lease audit, and an optional watchdog.
- Worktree drift: the lease server's file copy differs from each agent's. Map symbols client-side in the shim and key symbol IDs on name, not lines.
- Call-graph precision: name-based edges cause false denials. Show warnings rather than denials for low-confidence edges.
- Privacy: prompts, tool inputs and `user.email` in OTel. Scrub at ingest, keep prompts out of git (hash only in trailers), and never Funnel the recorder.
- Format churn: the Claude transcript is undocumented; Codex rollouts are "legacy" in 0.178.0; Antigravity docs are inconsistent on paths. Prefer hooks and OTel, and version the normalizer per tool.
- MCP version skew: 2026-07-28 is stateless per request; older clients use the handshake. `mcp` 2.3.0 still created sessions for the 2.3.0 client and worked with Claude Code 2.1.348 **[ran]**. Untested with others.
- Bisect pitfalls: test-not-found and flaky tests. Use the exit-code wrapper and re-runs (Q5).
- Hackathon rules: everything must be written fresh at each event. The spike is reference knowledge only.
- Trust prompts: each agent machine must trust the repo once (Claude permissions, Codex `/hooks`, Grok `/hooks-trust`) before hooks or permissions apply.

### Gaps
- Not built: the dashboard, the Codex/Antigravity/Grok shims, and the multi-language symbol graph. Time estimates per module are not measured.
- Not tested over a real tailnet or with four simultaneous agents.

---

## Q9. What was run (exact commands and results) and what could not be opened

### Takeaway
Every core risk was exercised hands-on in this sandbox:
- live Claude Code hook and OTel capture;
- the MCP lease server called by both the SDK client and Claude Code;
- a hook-enforced lease denial;
- tree-sitter extraction;
- merge-tree speculative merge;
- bisect plus coverage attribution with context gaps;
- git notes across rebase, push and fetch;
- DuckDB queries;
- a 3-second end-to-end demo.

Not run: other vendors' agents live, a real tailnet, the OTel collector, and any cloud (AWS, Databricks, Crusoe).

### Cited Findings (sandbox, 16 Dec 2026; paths under `/tmp/claude-0/s/297463451786/scratchpad/blackbox_spike/`)
1. `uv venv .venv && uv pip install mcp==2.3.0 tree-sitter==0.27.0 tree-sitter-python==0.25.0 tree-sitter-language-pack==2.2.0 pytest==9.2.0 pytest-cov==7.1.0 coverage==7.18.0 duckdb==2.0.1 httpx`. OK.
2. Claude Code hook capture, run 1: `claude -p "<read calc.py, add mul via Edit, run python>" --model haiku --max-turns 6 --setting-sources project --output-format json` with command hooks on 10 events. 8 events recorded; the Edit was denied (untrusted workspace); $0.0028.
3. Run 2: the same with `--permission-mode acceptEdits --allowedTools "Bash(python3 *)"` and the OTel env vars, against `hookcap/otlp_sink.py`. Result "12". Hooks captured SessionStart, UserPromptSubmit, Pre/Post for Read, Edit and Bash, Stop and SessionEnd. The sink got logs and metrics, no traces.
4. `python proto/lease_server.py repo_base 8765 svc.tail1234.ts.net` then `python proto/client_test.py`. All lease cases behaved as designed (Q3). Host check: allowed host passed, `evil.example.com` got 421.
5. Claude Code as agent-b with the `http` PreToolUse hook. Edit blocked with "Lease conflict: shop/pricing.py::apply_discount is leased by agent-a…"; file unchanged; `permission_denials` listed the Edit.
6. Claude Code as an MCP client (`--mcp-config`, server on :8766). `symbol_neighbors` and `acquire_lease` both succeeded.
7. `python proto/symgraph.py repo_base`: 11 symbols, 4 edges, 48 ms. On the mcp package: 2,397 symbols in 0.16 s. TS tags query OK.
8. `proto/scenario.sh repo_sc`, then `python proto/blackbox.py specmerge repo_sc main agent/a agent/b agent/c`. Results in Q4.
9. `python proto/blackbox.py attribute repo_sc <base> integration tests/test_cart.py::test_cheapest` (and `--first-parent`, and `linear`). Results in Q5. The first attempt crashed because of pitfall 1 (pytest exit 4), which led to `bisect_step.py`. One run failed on my own argument-order mistake and was rerun.
10. Notes: `git push origin 'refs/notes/*:refs/notes/*'` to a bare remote. Clone showed 0 notes; explicit fetch 4. The rebase kept the note. (The local git printed a harmless "push negotiation failed" warning.)
11. DuckDB `read_json_auto(..., union_by_name=true)` over the hook logs: timeline and reads-per-agent queries OK.
12. `npm install @openai/codex@0.178.0`: `codex features list` shows hooks stable/true. `codex --help` and `codex migrate-rollouts --help` were inspected. It was not run against a model (no login).
13. `proto/demo.sh repo_demo`: end to end in 3.0 s (the first attempt failed on shell quoting; fixed with `demo_fmt.py`).

### Inferences
- The riskiest assumptions hold for Claude Code: hooks see reads, diffs and prompts; an HTTP hook can veto an edit; MCP over Streamable HTTP works with the current SDK and spec. The other three tools rest on documentation of near-identical hook systems.

### Gaps (sources I could not open or that lacked the content)
- [Claude Code hooks reference](https://code.claude.com/docs/en/hooks): 306k characters. I read 0–200k; the rest (some event schemas, such as SubagentStop and FileChanged details) was not read. Live capture covers the main events.
- [Claude Code monitoring](https://code.claude.com/docs/en/monitoring-usage): read 0–100k of 190k; the `tool_decision` event definition was cut off.
- The OTel GenAI semconv repo docs folder: guessed raw/blob paths returned 404; `gh api` was blocked for that repo in this session.
- developers.openai.com Codex pages 308-redirect to learn.chatgpt.com (opened there). The rollout file layout comes only from community sources.
- No Crusoe, git-ai standard or GitHub 2014 blog page was opened directly (search summaries only). No AWS service docs were opened.
- Not available in the sandbox: Tailscale, the OTel collector, and logins for Codex, Antigravity and Grok Build.
