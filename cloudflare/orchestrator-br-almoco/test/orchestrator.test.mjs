import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import {
  ACTIONS,
  BrAlmocoOrchestratorStateV1,
  DEFAULTS,
  WRITER_WORKFLOW_NAMES,
  WORKFLOW_BY_ACTION,
  buildRepositorySnapshot,
  agendaSignature,
  agendaScoutGames,
  agendaScoutIntervalMs,
  computeWakePlan,
  orchestratorPhase,
  probeAgenda,
  mainSignalBlocked,
  chooseSlowCandidate,
  chooseFinalCandidate,
  chooseSafetyFinalCandidate,
  filterFinalCandidateByEvidenceLedger,
  collectNewFinals,
  collectRepositoryFinals,
  computeNextSlowAt,
  finalProbeIntervalMs,
  dateKeyBrt,
  dateKeyUtc,
  espnStateFromPayload,
  findActiveWriter,
  recentActionRunGuard,
  normalizeMode,
  parseDate,
  probeEspn,
  relevantFinalProbeGames,
} from "../src/index.js";

const NOW = parseDate("2026-09-03T17:30:00-03:00");

function baseFiles() {
  return {
    calendar: {
      gerado_em: "2026-09-03T17:00:00-03:00",
      jogos: [
        { event_id: "g1", rodada: 26, mandante: "A", visitante: "B", data_iso: "2026-09-05T16:00", estado: "pre", concluido: false, adiado: false, data_definir: false },
        { event_id: "g2", rodada: 26, mandante: "C", visitante: "D", data_iso: "2026-09-06T16:00", estado: "pre", concluido: false, adiado: false, data_definir: false },
      ],
    },
    results: { atualizado_em: "2026-09-03T17:00:00-03:00", resultados: [{ event_id: "r20", rodada: 20 }] },
    apuracao: { schema_version: 4, rodadas: [{ rodada: 20, jogos_apurados: 1 }] },
    ranking: { schema_version: 4 },
    apostasConfig: { rodadaInicialApostas: 20 },
    afAudit: { status: "ok", integridade: { partidas_2026_concluidas: 1 } },
    afBolao: { status: "ok" },
    tv: { atualizado_em: "2026-09-03T17:00:00-03:00", jogos: { g1: { canais: ["Premiere"] }, g2: { canais: ["Globo"] } } },
    tvAudit: { atualizado_em: "2026-09-03T17:00:00-03:00" },
    blocksAudit: { status: "ok", gerado_em: "2026-09-03T17:00:00-03:00", proximo_evento_em: "2026-09-04T21:00:00-03:00", criticos: [], avisos: [] },
    generalAudit: { status: "ok", gerado_em: "2026-09-03T17:00:00-03:00", criticos: [] },
    sourceStatus: { status: "ok", sincronizado: true, ultimo_sucesso: "2026-09-03T17:00:00-03:00", fingerprint: "src-ok" },
  };
}

function state() { return { lastDispatchAt: {} }; }

test("datas locais do repositório são interpretadas como BRT", () => {
  assert.equal(new Date(parseDate("2026-09-05T16:00")).toISOString(), "2026-09-05T19:00:00.000Z");
});

test("dateKeyBrt mantém o dia esportivo de Brasília", () => {
  assert.equal(dateKeyBrt(parseDate("2026-09-05T23:30:00-03:00")), "20260905");
});

test("dateKeyUtc reconhece a virada UTC sem confundir com o dia BRT", () => {
  const ms = parseDate("2026-09-05T21:00:00-03:00");
  assert.equal(dateKeyBrt(ms), "20260905");
  assert.equal(dateKeyUtc(ms), "20260906");
});

test("summary ESPN identifica FINAL por event_id", () => {
  const payload = { header: { competitions: [{ status: { type: { state: "post", completed: true } } }] } };
  assert.equal(espnStateFromPayload(payload), "post");
});

test("modo desconhecido sempre cai em shadow", () => {
  assert.equal(normalizeMode("ACTIVE"), "active");
  assert.equal(normalizeMode("qualquer"), "shadow");
});

test("snapshot íntegro reconhece cobertura completa de TV", () => {
  const snap = buildRepositorySnapshot(baseFiles(), NOW);
  assert.equal(snap.tv.games35d, 2);
  assert.equal(snap.tv.covered35d, 2);
  assert.equal(snap.tv.missing14d, 0);
  assert.equal(snap.tv.critical72h, 0);
});

test("cobertura completa não dispara TV só porque virou outro dia", () => {
  const snap = buildRepositorySnapshot(baseFiles(), NOW);
  assert.equal(chooseSlowCandidate(snap, state(), NOW, DEFAULTS), null);
});

test("TV com cobertura completa e auditoria vencida é revalidada sem MAIN", () => {
  const f = baseFiles();
  f.tvAudit.atualizado_em = "2026-09-01T17:00:00-03:00";
  f.generalAudit.status = "critical";
  f.generalAudit.criticos = [{codigo: "AUDITORIA_TV_MUITO_ANTIGA"}];
  const snap = buildRepositorySnapshot(f, NOW);
  assert.equal(snap.tv.missing35d, 0);
  assert.equal(chooseSlowCandidate(snap, state(), NOW, DEFAULTS).action, ACTIONS.TV);
  const st = state();
  st.lastDispatchAt[ACTIONS.TV] = new Date(NOW - 60_000).toISOString();
  assert.equal(chooseSlowCandidate(snap, st, NOW, DEFAULTS), null);
  f.tvAudit.atualizado_em = "2026-09-03T17:00:00-03:00";
  assert.equal(chooseSlowCandidate(buildRepositorySnapshot(f, NOW), state(), NOW, DEFAULTS), null);
  f.generalAudit.criticos.push({codigo: "AF_PREVISAO_INVALIDO"});
  assert.equal(chooseSlowCandidate(buildRepositorySnapshot(f, NOW), state(), NOW, DEFAULTS).action, ACTIONS.MAIN);
});

test("TV crítica dispara somente se a última busca já respeitou backoff", () => {
  const f = baseFiles();
  f.tv.atualizado_em = "2026-09-03T12:00:00-03:00";
  f.tvAudit.atualizado_em = f.tv.atualizado_em;
  f.tv.jogos.g1.canais = [];
  const snap = buildRepositorySnapshot(f, NOW);
  const dec = chooseSlowCandidate(snap, state(), NOW, DEFAULTS);
  assert.equal(dec.action, ACTIONS.TV);
  assert.match(dec.reason, /72h/);
});

test("fronteira de bloco tem precedência no slow path", () => {
  const f = baseFiles();
  f.blocksAudit.proximo_evento_em = "2026-09-03T17:33:00-03:00";
  const snap = buildRepositorySnapshot(f, NOW);
  const dec = chooseSlowCandidate(snap, state(), NOW, DEFAULTS);
  assert.equal(dec.action, ACTIONS.BLOCKS);
});

test("auditoria crítica de blocos dispara imediatamente", () => {
  const f = baseFiles();
  f.blocksAudit.status = "critical";
  f.blocksAudit.criticos = ["x"];
  const snap = buildRepositorySnapshot(f, NOW);
  assert.equal(chooseSlowCandidate(snap, state(), NOW, DEFAULTS).action, ACTIONS.BLOCKS);
});

test("checkpoint de bloco vencido sozinho NÃO dispara workflow", () => {
  const f = baseFiles();
  f.blocksAudit.gerado_em = "2026-09-03T14:00:00-03:00";
  f.blocksAudit.proximo_evento_em = "2026-09-03T15:00:00-03:00";
  const snap = buildRepositorySnapshot(f, NOW);
  assert.equal(chooseSlowCandidate(snap, state(), NOW, DEFAULTS), null);
});

test("circuit breaker bloqueia repetição imediata do mesmo workflow", () => {
  const runs = [{
    name: "Sincronizar blocos de apostas",
    status: "completed",
    conclusion: "failure",
    created_at: new Date(NOW - 60_000).toISOString(),
  }];
  const guard = recentActionRunGuard(runs, ACTIONS.BLOCKS, NOW, DEFAULTS);
  assert.equal(guard.blocked, true);
  assert.match(guard.reason, /circuit breaker/);
});

test("guard externo de FINAL cobre os primeiros 15 min; ledger event-level cobre o período posterior", () => {
  const run4m = [{
    name: "Atualizar Brasileirao (ESPN)",
    status: "completed",
    conclusion: "success",
    created_at: new Date(NOW - 4 * 60_000).toISOString(),
  }];
  assert.equal(recentActionRunGuard(run4m, ACTIONS.FINAL, NOW, DEFAULTS)?.blocked, true);
  const run16m = [{ ...run4m[0], created_at: new Date(NOW - 16 * 60_000).toISOString() }];
  assert.equal(recentActionRunGuard(run16m, ACTIONS.FINAL, NOW, DEFAULTS), null);
});

test("2.0.2: mesma evidência FINAL fica bloqueada mesmo depois de 15 min", () => {
  const f = baseFiles();
  f.calendar.jogos[0].data_iso = "2026-09-03T16:00";
  const snap = buildRepositorySnapshot(f, NOW);
  const pending = { g1: new Date(NOW - 20 * 60_000).toISOString() };
  const selected = chooseFinalCandidate(snap, pending, NOW, DEFAULTS);
  const first = filterFinalCandidateByEvidenceLedger(snap, { finalEvidenceLedger: {} }, selected);
  assert.equal(first.selected.action, ACTIONS.FINAL);
  const signature = first.selected.finalEvidenceSignatures.g1;
  const second = filterFinalCandidateByEvidenceLedger(snap, {
    finalEvidenceLedger: { g1: { signature, trigger: "confirmed", dispatchedAt: new Date(NOW - 16 * 60_000).toISOString() } },
  }, selected);
  assert.equal(second.selected, null);
  assert.deepEqual(second.blockedIds, ["g1"]);
});

test("2.0.2: safety anterior não bloqueia FINAL posteriormente confirmado", () => {
  const f = baseFiles();
  f.calendar.jogos[0].data_iso = "2026-09-03T15:00";
  const snap = buildRepositorySnapshot(f, NOW);
  const safety = chooseSafetyFinalCandidate(snap, { finalSafetyLastAttempt: {} }, NOW, DEFAULTS);
  const s1 = filterFinalCandidateByEvidenceLedger(snap, { finalEvidenceLedger: {} }, safety);
  const safetySignature = s1.selected.finalEvidenceSignatures.g1;
  const pending = { g1: new Date(NOW - 1_000).toISOString() };
  const confirmed = chooseFinalCandidate(snap, pending, NOW, DEFAULTS);
  const s2 = filterFinalCandidateByEvidenceLedger(snap, {
    finalEvidenceLedger: { g1: { signature: safetySignature, trigger: "safety", dispatchedAt: new Date(NOW - 20 * 60_000).toISOString() } },
  }, confirmed);
  assert.equal(s2.selected.action, ACTIONS.FINAL);
  assert.equal(s2.blockedIds.length, 0);
});

test("falha de blocos mantém backoff externo por 6h", () => {
  const runs = [{
    name: "Sincronizar blocos de apostas",
    status: "completed",
    conclusion: "failure",
    created_at: new Date(NOW - 2 * 3_600_000).toISOString(),
  }];
  const guard = recentActionRunGuard(runs, ACTIONS.BLOCKS, NOW, DEFAULTS);
  assert.equal(guard.blocked, true);
  assert.match(guard.reason, /6h/);
});

test("falha antiga de blocos não bloqueia para sempre", () => {
  const runs = [{
    name: "Sincronizar blocos de apostas",
    status: "completed",
    conclusion: "failure",
    created_at: new Date(NOW - 7 * 3_600_000).toISOString(),
  }];
  assert.equal(recentActionRunGuard(runs, ACTIONS.BLOCKS, NOW, DEFAULTS), null);
});

test("apuração só dispara quando realmente diverge dos resultados", () => {
  const f = baseFiles();
  f.apuracao.rodadas[0].jogos_apurados = 0;
  const snap = buildRepositorySnapshot(f, NOW);
  const dec = chooseSlowCandidate(snap, state(), NOW, DEFAULTS);
  assert.equal(dec.action, ACTIONS.APURAR);
  assert.match(dec.reason, /R20/);
});

test("AF só dispara quando reconhece menos resultados", () => {
  const f = baseFiles();
  f.afAudit.integridade.partidas_2026_concluidas = 0;
  const snap = buildRepositorySnapshot(f, NOW);
  assert.equal(chooseSlowCandidate(snap, state(), NOW, DEFAULTS).action, ACTIONS.MAIN_AF);
});


test("mesma divergência AF entra em backoff e não repete Action", () => {
  const f = baseFiles();
  f.afAudit.integridade.partidas_2026_concluidas = 0;
  const snap = buildRepositorySnapshot(f, NOW);
  const st = state();
  st.afLastAttempt = { signature: "1:0", at: new Date(NOW - 30 * 60_000).toISOString() };
  assert.equal(chooseSlowCandidate(snap, st, NOW, DEFAULTS), null);
});

test("nova divergência AF não fica presa no backoff da divergência anterior", () => {
  const f = baseFiles();
  f.results.resultados.push({ event_id: "r21", rodada: 21 });
  f.apuracao.rodadas.push({ rodada: 21, jogos_apurados: 1 });
  f.afAudit.integridade.partidas_2026_concluidas = 1;
  const snap = buildRepositorySnapshot(f, NOW);
  const st = state();
  st.afLastAttempt = { signature: "1:0", at: new Date(NOW - 10 * 60_000).toISOString() };
  assert.equal(chooseSlowCandidate(snap, st, NOW, DEFAULTS).action, ACTIONS.MAIN_AF);
});

test("snapshot velho sozinho NÃO dispara Atualizar Brasileirão", () => {
  const f = baseFiles();
  f.calendar.gerado_em = "2026-09-01T10:00:00-03:00";
  f.results.atualizado_em = "2026-09-01T10:00:00-03:00";
  f.generalAudit.gerado_em = "2026-09-01T10:00:00-03:00";
  const snap = buildRepositorySnapshot(f, NOW);
  assert.equal(chooseSlowCandidate(snap, state(), NOW, DEFAULTS), null);
});

test("jogo TBA/adiado vira calendar_watch sem disparar MAIN por idade", () => {
  const f = baseFiles();
  f.calendar.jogos.push({ event_id: "late", rodada: 21, mandante: "E", visitante: "F", data_iso: null, estado: "pre", concluido: false, adiado: true, data_definir: true });
  const snap = buildRepositorySnapshot(f, NOW);
  assert.equal(snap.pendingCalendar, 1);
  assert.equal(chooseSlowCandidate(snap, state(), NOW, DEFAULTS), null);
  assert.equal(orchestratorPhase(snap, NOW, DEFAULTS), "calendar_watch");
});

test("jogo recente não é tratado como AO VIVO pelo orquestrador", () => {
  const f = baseFiles();
  f.calendar.jogos[0].data_iso = "2026-09-03T16:30";
  const snap = buildRepositorySnapshot(f, NOW);
  assert.equal(relevantFinalProbeGames(snap, NOW, DEFAULTS).length, 0);
});

test("fast path começa apenas perto do horário provável de FINAL", () => {
  const f = baseFiles();
  f.calendar.jogos[0].data_iso = "2026-09-03T16:00";
  const snap = buildRepositorySnapshot(f, NOW);
  assert.deepEqual(relevantFinalProbeGames(snap, NOW, DEFAULTS).map((g) => g.id), ["g1"]);
});

test("recovery path mantém jogo elegível até 12h após kickoff", () => {
  const f = baseFiles();
  f.calendar.jogos[0].data_iso = "2026-09-03T10:00";
  const snap = buildRepositorySnapshot(f, NOW);
  assert.deepEqual(relevantFinalProbeGames(snap, NOW, DEFAULTS).map((g) => g.id), ["g1"]);
  const muitoAntigo = parseDate("2026-09-03T22:00:01-03:00");
  assert.equal(relevantFinalProbeGames(snap, muitoAntigo, DEFAULTS).length, 0);
});

test("recovery path reduz polling ESPN para 5 minutos depois de +300 min", () => {
  const f = baseFiles();
  f.calendar.jogos[0].data_iso = "2026-09-03T15:30";
  let snap = buildRepositorySnapshot(f, NOW);
  assert.equal(finalProbeIntervalMs(relevantFinalProbeGames(snap, NOW, DEFAULTS), NOW, DEFAULTS), 60_000);
  f.calendar.jogos[0].data_iso = "2026-09-03T10:00";
  snap = buildRepositorySnapshot(f, NOW);
  assert.equal(finalProbeIntervalMs(relevantFinalProbeGames(snap, NOW, DEFAULTS), NOW, DEFAULTS), 5 * 60_000);
});

test("FINAL consolidado no calendário mas ausente em resultados vira pendência", () => {
  const f = baseFiles();
  f.calendar.jogos[0].estado = "post";
  f.calendar.jogos[0].concluido = true;
  const snap = buildRepositorySnapshot(f, NOW);
  assert.ok(collectRepositoryFinals(snap, {}, NOW).g1);
});

test("probe ESPN usa SCOREBOARD como fonte primária com User-Agent browser-like", async () => {
  const originalFetch = globalThis.fetch;
  const seen = [];
  globalThis.fetch = async (input, init = {}) => {
    const url = String(input);
    seen.push({ url, init });
    if (url.includes('/scoreboard?')) {
      return new Response(JSON.stringify({ events: [{ id: "g1", status: { type: { state: "post", completed: true } } }] }), { status: 200, headers: { "content-type": "application/json" } });
    }
    throw new Error(`summary não deveria ser necessário: ${url}`);
  };
  try {
    const out = await probeEspn([{ id: "g1", kickoffMs: parseDate("2026-09-03T16:00") }], NOW);
    assert.equal(out.states.g1.state, "post");
    assert.match(out.states.g1.source, /^scoreboard:/);
    assert.equal(out.errors.length, 0);
    assert.equal(out.diagnostics.strategy, "scoreboard_primary_browser_ua+summary_confirmation_non_post+safety_clock");
    assert.ok(seen.some((x) => x.url.includes('/scoreboard?')));
    assert.equal(seen.some((x) => x.url.includes('/summary?')), false);
    const call = seen.find((x) => x.url.includes('/scoreboard?'));
    assert.match(call.init.headers["user-agent"], /^Mozilla\/5\.0/);
    assert.equal(call.init.cache, "no-store");
    assert.equal(call.init.headers["cache-control"], "no-cache");
    assert.equal(call.init.cf, undefined);
  } finally { globalThis.fetch = originalFetch; }
});

test("regressão 1.1.6: fetch ESPN não combina cache no-store com cf.cacheTtl", async () => {
  const originalFetch = globalThis.fetch;
  let captured = null;
  globalThis.fetch = async (input, init = {}) => {
    captured = init;
    return new Response(JSON.stringify({
      events: [{ id: "g1", status: { type: { state: "post", completed: true } } }]
    }), { status: 200, headers: { "content-type": "application/json" } });
  };
  try {
    const out = await probeEspn([{ id: "g1", kickoffMs: parseDate("2026-09-03T16:00") }], NOW);
    assert.equal(out.states.g1.state, "post");
    assert.equal(captured.cache, "no-store");
    assert.equal(captured.cf, undefined);
    assert.equal(captured.headers["cache-control"], "no-cache");
  } finally { globalThis.fetch = originalFetch; }
});

test("2.0.3: summary individual corrige scoreboard congelado em in após provável FINAL", async () => {
  const originalFetch = globalThis.fetch;
  const seen = [];
  globalThis.fetch = async (input) => {
    const url = String(input);
    seen.push(url);
    if (url.includes('/scoreboard?')) {
      return new Response(JSON.stringify({
        events: [{ id: "g1", status: { type: { state: "in", completed: false } } }]
      }), { status: 200, headers: { "content-type": "application/json" } });
    }
    if (url.includes('/summary?event=g1')) {
      return new Response(JSON.stringify({
        header: { competitions: [{ status: { type: { state: "post", completed: true } } }] }
      }), { status: 200, headers: { "content-type": "application/json" } });
    }
    throw new Error(`fetch mock não previsto: ${url}`);
  };
  try {
    const out = await probeEspn([{ id: "g1", kickoffMs: parseDate("2026-09-03T16:00") }], NOW);
    assert.equal(out.states.g1.state, "post");
    assert.equal(out.states.g1.source, "summary");
    assert.deepEqual(out.diagnostics.summaryOverrides, ["g1"]);
    assert.ok(seen.some((u) => u.includes('/scoreboard?')));
    assert.ok(seen.some((u) => u.includes('/summary?event=g1')));
  } finally { globalThis.fetch = originalFetch; }
});

test("probe ESPN consulta scoreboard BRT+UTC e cai para summary por event_id só se necessário", async () => {
  const originalFetch = globalThis.fetch;
  const seen = [];
  globalThis.fetch = async (input, init = {}) => {
    const url = String(input); seen.push(url);
    if (url.includes('/scoreboard?')) {
      return new Response(JSON.stringify({ events: [] }), { status: 200, headers: { "content-type": "application/json" } });
    }
    if (url.includes('/summary?event=g1')) {
      return new Response(JSON.stringify({ header: { competitions: [{ status: { type: { state: "post", completed: true } } }] } }), { status: 200, headers: { "content-type": "application/json" } });
    }
    throw new Error(`fetch mock não previsto: ${url}`);
  };
  try {
    const out = await probeEspn([{ id: "g1", kickoffMs: parseDate("2026-09-05T21:00:00-03:00") }], NOW);
    assert.equal(out.states.g1.state, "post");
    assert.equal(out.states.g1.source, "summary");
    assert.equal(out.errors.length, 0);
    assert.ok(seen.some((u) => u.includes('dates=20260905')));
    assert.ok(seen.some((u) => u.includes('dates=20260906')));
    assert.ok(seen.some((u) => u.includes('/summary?event=g1')));
    assert.deepEqual(out.diagnostics.summaryHits, ["g1"]);
  } finally { globalThis.fetch = originalFetch; }
});

test("falha de scoreboard e summary fica diagnosticada, mas não remove a safety net temporal", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response('bloqueado', { status: 403 });
  try {
    const out = await probeEspn([{ id: "g1", kickoffMs: parseDate("2026-09-03T15:30") }], NOW);
    assert.equal(out.states.g1, undefined);
    assert.equal(out.diagnostics.unresolved.includes("g1"), true);
    assert.equal(out.errors.length, 1);
  } finally { globalThis.fetch = originalFetch; }
});

test("safety trigger temporal chama Atualizar Brasileirão a partir de T+110 sem depender da ESPN", () => {
  const f = baseFiles();
  f.calendar.jogos[0].data_iso = "2026-09-03T15:40"; // T+110 em NOW 17:30
  const snap = buildRepositorySnapshot(f, NOW);
  const dec = chooseSafetyFinalCandidate(snap, { finalSafetyLastAttempt: {} }, NOW, DEFAULTS);
  assert.equal(dec.action, ACTIONS.FINAL);
  assert.equal(dec.safetyTrigger, true);
  assert.deepEqual(dec.eventIds, ["g1"]);
  assert.match(dec.reason, /Safety trigger/);
});

test("safety trigger não dispara antes de T+110 e respeita retry de 15 minutos", () => {
  const f = baseFiles();
  f.calendar.jogos[0].data_iso = "2026-09-03T15:41"; // T+109
  let snap = buildRepositorySnapshot(f, NOW);
  assert.equal(chooseSafetyFinalCandidate(snap, { finalSafetyLastAttempt: {} }, NOW, DEFAULTS), null);

  f.calendar.jogos[0].data_iso = "2026-09-03T15:40";
  snap = buildRepositorySnapshot(f, NOW);
  const recent = { finalSafetyLastAttempt: { g1: new Date(NOW - 4 * 60_000).toISOString() } };
  assert.equal(chooseSafetyFinalCandidate(snap, recent, NOW, DEFAULTS), null);
  const old = { finalSafetyLastAttempt: { g1: new Date(NOW - 16 * 60_000).toISOString() } };
  assert.equal(chooseSafetyFinalCandidate(snap, old, NOW, DEFAULTS).action, ACTIONS.FINAL);
});

test("safety trigger desaparece assim que o event_id entra em resultados", () => {
  const f = baseFiles();
  f.calendar.jogos[0].data_iso = "2026-09-03T15:40";
  f.results.resultados.push({ event_id: "g1", rodada: 26 });
  const snap = buildRepositorySnapshot(f, NOW);
  assert.equal(chooseSafetyFinalCandidate(snap, { finalSafetyLastAttempt: {} }, NOW, DEFAULTS), null);
});

test("FINAL ESPN confirmado por event_id chama Atualizar Brasileirão robusto imediatamente", () => {
  const f = baseFiles();
  f.calendar.jogos[0].data_iso = "2026-09-03T16:00";
  const snap = buildRepositorySnapshot(f, NOW);
  const pending = collectNewFinals(snap, { g1: { state: "post" } }, {}, NOW);
  assert.ok(pending.g1);
  assert.equal(DEFAULTS.finalDebounceSeconds, 0);
  assert.equal(chooseFinalCandidate(snap, pending, NOW).action, ACTIONS.FINAL);
});

test("FINAL já presente em resultados é deduplicado na memória", () => {
  const f = baseFiles();
  f.results.resultados.push({ event_id: "g1", rodada: 26 });
  f.apuracao.rodadas.push({ rodada: 26, jogos_apurados: 1 });
  f.afAudit.integridade.partidas_2026_concluidas = 2;
  const snap = buildRepositorySnapshot(f, NOW);
  const pending = collectNewFinals(snap, { g1: { state: "post" } }, { g1: "2026-09-03T20:00:00Z" }, NOW);
  assert.equal(pending.g1, undefined);
});

test("writer/publicador ativo bloqueável é reconhecido", () => {
  assert.ok(findActiveWriter([{ name: "Atualizar Brasileirao (ESPN)", status: "in_progress" }]));
  assert.ok(findActiveWriter([{ name: "Deploy site (GitHub Pages)", status: "in_progress" }]));
});

test("integração: safety trigger dispara workflow robusto mesmo quando ESPN devolve 403", async () => {
  const files = baseFiles();
  files.calendar.jogos[0].data_iso = "2026-09-03T15:30"; // T+120
  files.calendar.gerado_em = "2026-09-03T17:29:00-03:00";
  files.results.atualizado_em = "2026-09-03T17:29:00-03:00";
  files.generalAudit.gerado_em = "2026-09-03T17:29:00-03:00";
  files.blocksAudit.gerado_em = "2026-09-03T17:29:00-03:00";
  files.tv.atualizado_em = "2026-09-03T17:29:00-03:00";

  const repoFiles = {
    "dados-br/calendario-completo.json": files.calendar,
    "resultados.json": files.results,
    "dados-br/apuracao.json": files.apuracao,
    "dados-br/ranking-apostas.json": files.ranking,
    "dados-br/apostas-config.json": files.apostasConfig,
    "dados-br/auditoria-probabilidades.json": files.afAudit,
    "dados-br/probabilidades-bolao.json": files.afBolao,
    "dados-br/transmissoes-tv.json": files.tv,
    "dados-br/auditoria-transmissoes-tv.json": files.tvAudit,
    "dados-br/auditoria-blocos-apostas.json": files.blocksAudit,
    "dados-br/auditoria-geral.json": files.generalAudit,
    "dados-br/status-atualizacao.json": files.sourceStatus,
  };
  const storageMap = new Map();
  const ctx = { storage: { async get(k) { return storageMap.get(k); }, async put(k,v) { storageMap.set(k, structuredClone(v)); } } };
  const env = { ORCHESTRATOR_MODE: "active", GITHUB_REPOSITORY: "LAERCIOREHEM/BRASILEIRAO2026ALMOCO", GITHUB_BRANCH: "main", GITHUB_TOKEN: "token" };
  const dispatches = [];
  const originalFetch = globalThis.fetch;
  const originalNow = Date.now;
  Date.now = () => NOW;
  globalThis.fetch = async (input, init = {}) => {
    const url = new URL(typeof input === "string" ? input : input.url);
    if (url.hostname === "api.github.com" && url.pathname.includes("/contents/")) {
      const path = decodeURIComponent(url.pathname.split("/contents/")[1]);
      const payload = repoFiles[path];
      const content = Buffer.from(JSON.stringify(payload), "utf8").toString("base64");
      return new Response(JSON.stringify({ type: "file", content }), { status: 200, headers: { "content-type": "application/json" } });
    }
    if (url.hostname === "site.api.espn.com") return new Response("forbidden", { status: 403 });
    if (url.hostname === "api.github.com" && url.pathname.endsWith("/actions/runs")) {
      return new Response(JSON.stringify({ workflow_runs: [] }), { status: 200, headers: { "content-type": "application/json" } });
    }
    if (url.hostname === "api.github.com" && url.pathname.includes("/actions/workflows/") && url.pathname.endsWith("/dispatches")) {
      dispatches.push(JSON.parse(init.body));
      return new Response(JSON.stringify({ workflow_run_id: 999, html_url: "https://github.test/run/999" }), { status: 200, headers: { "content-type": "application/json" } });
    }
    throw new Error(`fetch mock não previsto: ${url}`);
  };
  try {
    const durable = new BrAlmocoOrchestratorStateV1(ctx, env);
    const response = await durable.tick();
    const body = await response.json();
    assert.equal(body.action, ACTIONS.FINAL);
    assert.equal(body.result, "dispatched");
    assert.equal(dispatches.length, 1);
    assert.deepEqual(dispatches[0].inputs, { coleta_completa: "false", forcar_af: "false", event_ids: "g1" });
    const persisted = storageMap.get("state");
    assert.ok(persisted.finalSafetyLastAttempt.g1);
    assert.equal(persisted.lastFastProbeDiagnostics.unresolved.includes("g1"), true);
  } finally {
    globalThis.fetch = originalFetch;
    Date.now = originalNow;
  }
});

test("agenda signature muda somente quando agenda muda", () => {
  const f = baseFiles();
  const a = buildRepositorySnapshot(f, NOW);
  const sig1 = a.agendaSignature;
  f.calendar.jogos[0].data_iso = "2026-09-05T16:30";
  const b = buildRepositorySnapshot(f, NOW);
  assert.notEqual(sig1, b.agendaSignature);
  assert.equal(sig1, agendaSignature(a.games));
});

test("planner fica em SLEEP longe de jogo e acorda em T-6h", () => {
  const f = baseFiles();
  f.calendar.jogos[0].data_iso = "2026-09-05T16:00";
  f.calendar.jogos[1].data_iso = "2026-09-06T16:00";
  const now = parseDate("2026-09-04T00:00:00-03:00");
  const snap = buildRepositorySnapshot(f, now);
  const plan = computeWakePlan(snap, now, DEFAULTS);
  assert.equal(plan.phase, "sleep");
  assert.equal(plan.nextWakeAtMs, parseDate("2026-09-04T12:00:00-03:00"));
});

test("planner entra em PRE_GAME nas seis horas anteriores", () => {
  const f = baseFiles();
  f.calendar.jogos[0].data_iso = "2026-09-03T21:00";
  const snap = buildRepositorySnapshot(f, NOW);
  assert.equal(orchestratorPhase(snap, NOW, DEFAULTS), "pre_game");
  assert.equal(agendaScoutIntervalMs(snap, NOW, DEFAULTS), 30 * 60_000);
});

test("fonte preservada entra em source_degraded e não dispara MAIN por idade", () => {
  const f = baseFiles();
  f.sourceStatus = { status: "preservado", sincronizado: false, fingerprint: "erro-x" };
  f.calendar.jogos = [];
  const snap = buildRepositorySnapshot(f, NOW);
  assert.equal(orchestratorPhase(snap, NOW, DEFAULTS), "source_degraded");
  assert.equal(chooseSlowCandidate(snap, state(), NOW, DEFAULTS), null);
});

test("agenda scout detecta reagendamento sem GitHub Action prévia", async () => {
  const f = baseFiles();
  f.calendar.jogos[0].data_iso = "2026-09-03T21:00";
  const snap = buildRepositorySnapshot(f, NOW);
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input) => {
    const url = new URL(typeof input === "string" ? input : input.url);
    if (url.pathname.endsWith("/summary")) {
      return new Response(JSON.stringify({
        header: { competitions: [{ date: "2026-09-04T01:30:00Z", status: { type: { state: "pre", completed: false } } }] }
      }), { status: 200, headers: { "content-type": "application/json" } });
    }
    throw new Error(`fetch não previsto: ${url}`);
  };
  try {
    const out = await probeAgenda(snap, NOW, DEFAULTS);
    assert.equal(out.reachable, true);
    assert.equal(out.changes.length >= 1, true);
  } finally { globalThis.fetch = originalFetch; }
});

test("mesmo sinal MAIN entra em backoff persistente", () => {
  const selected = { action: ACTIONS.MAIN, mainSignalSignature: "agenda:abc", signalBackoffMinutes: 120 };
  const st = { mainSignalLast: { signature: "agenda:abc", at: new Date(NOW - 30 * 60_000).toISOString() } };
  assert.equal(mainSignalBlocked(st, selected, NOW, DEFAULTS)?.blocked, true);
});

test("matriz de ações não possui ação de AO VIVO nem módulos descontinuados", () => {
  const actions = Object.values(ACTIONS).join(" ").toLowerCase();
  for (const forbidden of ["aovivo", "ao_vivo", "publico", "melhores", "elenco", "fair"]) {
    assert.equal(actions.includes(forbidden), false);
  }
  // O nome histórico do workflow de TV contém “ao vivo”, mas o novo motor
  // só consegue despachá-lo pela ação transmissoes_tv, cujo input é modo=tv.
  assert.ok(WRITER_WORKFLOW_NAMES.has("Buscar transmissões ao vivo do Brasileirão"));
  assert.deepEqual(WORKFLOW_BY_ACTION[ACTIONS.TV].inputs, { modo: "tv" });
  assert.equal(Object.values(WORKFLOW_BY_ACTION).some((spec) => spec.inputs?.modo === "aovivo"), false);
});

test("próximo slow check é antecipado pela fronteira de bloco", () => {
  const f = baseFiles();
  f.blocksAudit.proximo_evento_em = "2026-09-03T17:40:00-03:00";
  const snap = buildRepositorySnapshot(f, NOW);
  const next = computeNextSlowAt(snap, NOW, DEFAULTS);
  assert.equal(new Date(next).toISOString(), new Date(parseDate("2026-09-03T17:35:00-03:00")).toISOString());
});

test("orquestrador usa coleta incremental nos fluxos automáticos", () => {
  assert.deepEqual(WORKFLOW_BY_ACTION[ACTIONS.FINAL].inputs, { coleta_completa: "false", forcar_af: "false" });
  assert.deepEqual(WORKFLOW_BY_ACTION[ACTIONS.MAIN].inputs, { coleta_completa: "false", forcar_af: "false" });
  assert.deepEqual(WORKFLOW_BY_ACTION[ACTIONS.MAIN_AF].inputs, { coleta_completa: "false", forcar_af: "true" });
});

test("ações automáticas possíveis são somente as seis aprovadas", () => {
  assert.deepEqual(Object.values(ACTIONS).sort(), [
    "apurar_apostas",
    "atualizar_brasileirao_final",
    "atualizar_brasileirao",
    "atualizar_brasileirao_forcar_af",
    "none",
    "sincronizar_blocos_apostas",
    "transmissoes_tv",
  ].sort());
});

test("browser não arma polling AO VIVO nem injeta resultado provisório", () => {
  const here = dirname(fileURLToPath(import.meta.url));
  const html = readFileSync(resolve(here, "../../../index.html"), "utf8");
  assert.match(html, /const ESPN_LIVE_DISABLED = true;/);
  assert.match(html, /function espnLiveArmar\(\) \{\s*if \(ESPN_LIVE_DISABLED\) return;/);
  assert.doesNotMatch(html, /ESPN · resultado recém-finalizado/);
  const fn = html.match(/function resultadosComFinaisRecentesESPN\(listaBase\) \{[\s\S]*?\n\}/)?.[0] || "";
  assert.doesNotMatch(fn, /state\.espnLive/);
});


test("integração: ACTIVE despacha Atualizar Brasileirão no mesmo tick e envia event_id", async () => {
  const files = baseFiles();
  files.calendar.jogos[0].data_iso = "2026-09-03T16:00";
  files.calendar.gerado_em = "2026-09-03T17:35:00-03:00";
  files.results.atualizado_em = "2026-09-03T17:35:00-03:00";
  files.generalAudit.gerado_em = "2026-09-03T17:35:00-03:00";
  files.blocksAudit.gerado_em = "2026-09-03T17:35:00-03:00";
  files.tv.atualizado_em = "2026-09-03T17:35:00-03:00";

  const repoFiles = {
    "dados-br/calendario-completo.json": files.calendar,
    "resultados.json": files.results,
    "dados-br/apuracao.json": files.apuracao,
    "dados-br/ranking-apostas.json": files.ranking,
    "dados-br/apostas-config.json": files.apostasConfig,
    "dados-br/auditoria-probabilidades.json": files.afAudit,
    "dados-br/probabilidades-bolao.json": files.afBolao,
    "dados-br/transmissoes-tv.json": files.tv,
    "dados-br/auditoria-transmissoes-tv.json": files.tvAudit,
    "dados-br/auditoria-blocos-apostas.json": files.blocksAudit,
    "dados-br/auditoria-geral.json": files.generalAudit,
    "dados-br/status-atualizacao.json": files.sourceStatus,
  };

  const storageMap = new Map();
  const ctx = {
    storage: {
      async get(key) { return storageMap.get(key); },
      async put(key, value) { storageMap.set(key, structuredClone(value)); },
    },
  };
  const env = {
    ORCHESTRATOR_MODE: "active",
    GITHUB_REPOSITORY: "LAERCIOREHEM/BRASILEIRAO2026ALMOCO",
    GITHUB_BRANCH: "main",
    GITHUB_TOKEN: "token-exclusivo-teste",
  };

  const dispatches = [];
  const originalFetch = globalThis.fetch;
  const originalNow = Date.now;
  let clock = parseDate("2026-09-03T17:40:00-03:00");
  Date.now = () => clock;
  globalThis.fetch = async (input, init = {}) => {
    const url = new URL(typeof input === "string" ? input : input.url);
    if (url.hostname === "api.github.com" && url.pathname.includes("/contents/")) {
      const path = decodeURIComponent(url.pathname.split("/contents/")[1]);
      const payload = repoFiles[path];
      assert.ok(payload, `arquivo mock ausente: ${path}`);
      const content = Buffer.from(JSON.stringify(payload), "utf8").toString("base64");
      return new Response(JSON.stringify({ type: "file", content }), { status: 200, headers: { "content-type": "application/json" } });
    }
    if (url.hostname === "site.api.espn.com") {
      return new Response(JSON.stringify({ events: [{ id: "g1", status: { type: { state: "post", completed: true } } }] }), { status: 200, headers: { "content-type": "application/json" } });
    }
    if (url.hostname === "api.github.com" && url.pathname.endsWith("/actions/runs")) {
      return new Response(JSON.stringify({ workflow_runs: [] }), { status: 200, headers: { "content-type": "application/json" } });
    }
    if (url.hostname === "api.github.com" && url.pathname.includes("/actions/workflows/") && url.pathname.endsWith("/dispatches")) {
      dispatches.push({ url: url.pathname, body: JSON.parse(init.body) });
      return new Response(JSON.stringify({
        workflow_run_id: 34054483168,
        html_url: "https://github.com/LAERCIOREHEM/BRASILEIRAO2026ALMOCO/actions/runs/34054483168",
      }), { status: 200, headers: { "content-type": "application/json" } });
    }
    throw new Error(`fetch mock não previsto: ${url}`);
  };

  try {
    const durable = new BrAlmocoOrchestratorStateV1(ctx, env);
    const first = await durable.tick();
    const firstBody = await first.json();
    assert.equal(firstBody.action, ACTIONS.FINAL);
    assert.equal(firstBody.result, "dispatched");
    assert.equal(dispatches.length, 1);
    assert.match(dispatches[0].url, /atualizar-brasileirao\.yml\/dispatches$/);
    assert.deepEqual(dispatches[0].body, { ref: "main", inputs: { coleta_completa: "false", forcar_af: "false", event_ids: "g1" } });
    const persisted = storageMap.get("state");
    assert.ok(persisted.pendingFinals.g1); // dispatch != publicação
    assert.ok(persisted.finalEvidenceLedger.g1);
    assert.equal(persisted.finalEvidenceLedger.g1.trigger, "confirmed");
    const lastDecision = persisted.recentDecisions.at(-1);
    assert.equal(lastDecision.workflow.httpStatus, 200);
    assert.equal(lastDecision.workflow.workflowRunId, 34054483168);

    // Regressão real de 06/10: depois de 15 min a mesma pendência não pode
    // reabrir Atualizar Brasileirão indefinidamente.
    clock += 16 * 60_000;
    const second = await durable.tick();
    const secondBody = await second.json();
    assert.equal(secondBody.action, ACTIONS.NONE);
    assert.equal(dispatches.length, 1, "mesmo event_id + mesma evidência deve ser one-shot");
  } finally {
    globalThis.fetch = originalFetch;
    Date.now = originalNow;
  }
});

test("integração 2.0: fonte preservada dispara UMA recuperação e bloqueia tempestade de MAIN", async () => {
  const files = baseFiles();
  files.calendar.jogos[0].data_iso = "2026-09-03T21:00"; // 3h30 para o jogo
  files.calendar.jogos[1].data_iso = "2026-09-06T16:00";
  files.sourceStatus = {
    status: "preservado",
    sincronizado: false,
    fingerprint: "mesmo-erro-espn",
    ultima_tentativa: "2026-09-03T17:20:00-03:00",
    ultimo_sucesso: "2026-09-02T10:00:00-03:00",
  };
  const repoFiles = {
    "dados-br/calendario-completo.json": files.calendar,
    "resultados.json": files.results,
    "dados-br/apuracao.json": files.apuracao,
    "dados-br/ranking-apostas.json": files.ranking,
    "dados-br/apostas-config.json": files.apostasConfig,
    "dados-br/auditoria-probabilidades.json": files.afAudit,
    "dados-br/probabilidades-bolao.json": files.afBolao,
    "dados-br/transmissoes-tv.json": files.tv,
    "dados-br/auditoria-transmissoes-tv.json": files.tvAudit,
    "dados-br/auditoria-blocos-apostas.json": files.blocksAudit,
    "dados-br/auditoria-geral.json": files.generalAudit,
    "dados-br/status-atualizacao.json": files.sourceStatus,
  };
  const storageMap = new Map();
  const ctx = { storage: { async get(k) { return storageMap.get(k); }, async put(k, v) { storageMap.set(k, structuredClone(v)); } } };
  const env = { ORCHESTRATOR_MODE: "active", GITHUB_REPOSITORY: "LAERCIOREHEM/BRASILEIRAO2026ALMOCO", GITHUB_BRANCH: "main", GITHUB_TOKEN: "token" };
  const dispatches = [];
  const originalFetch = globalThis.fetch;
  const originalNow = Date.now;
  let clock = NOW;
  Date.now = () => clock;
  globalThis.fetch = async (input, init = {}) => {
    const url = new URL(typeof input === "string" ? input : input.url);
    if (url.hostname === "api.github.com" && url.pathname.includes("/contents/")) {
      const path = decodeURIComponent(url.pathname.split("/contents/")[1]);
      const payload = repoFiles[path];
      assert.ok(payload, `arquivo mock ausente: ${path}`);
      return new Response(JSON.stringify({ type: "file", content: Buffer.from(JSON.stringify(payload), "utf8").toString("base64") }), { status: 200, headers: { "content-type": "application/json" } });
    }
    if (url.hostname === "site.api.espn.com" && url.pathname.endsWith("/summary")) {
      return new Response(JSON.stringify({ header: { competitions: [{ date: "2026-09-04T00:00:00Z", status: { type: { state: "pre", completed: false } } }] } }), { status: 200, headers: { "content-type": "application/json" } });
    }
    if (url.hostname === "site.api.espn.com" && url.pathname.endsWith("/scoreboard")) {
      return new Response(JSON.stringify({ events: [] }), { status: 200, headers: { "content-type": "application/json" } });
    }
    if (url.hostname === "api.github.com" && url.pathname.endsWith("/actions/runs")) {
      return new Response(JSON.stringify({ workflow_runs: [] }), { status: 200, headers: { "content-type": "application/json" } });
    }
    if (url.hostname === "api.github.com" && url.pathname.includes("/actions/workflows/") && url.pathname.endsWith("/dispatches")) {
      dispatches.push(JSON.parse(init.body));
      return new Response(JSON.stringify({ workflow_run_id: 1, html_url: "https://example.test/run/1" }), { status: 200, headers: { "content-type": "application/json" } });
    }
    throw new Error(`fetch mock não previsto: ${url}`);
  };
  try {
    const durable = new BrAlmocoOrchestratorStateV1(ctx, env);
    const first = await (await durable.tick()).json();
    assert.equal(first.action, ACTIONS.MAIN);
    assert.equal(first.result, "dispatched");
    assert.equal(dispatches.length, 1);
    assert.equal(dispatches[0].inputs.coleta_completa, "false");

    clock += 5 * 60_000;
    const second = await (await durable.tick()).json();
    assert.equal(second.action, ACTIONS.NONE);
    assert.match(second.reason, /mesmo sinal MAIN/);
    assert.equal(dispatches.length, 1, "não pode criar segundo workflow para o mesmo erro");
  } finally {
    globalThis.fetch = originalFetch;
    Date.now = originalNow;
  }
});
