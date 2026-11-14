// compare29.mjs (pre-run 29, public comparison). TESTNET-10 ONLY. Private records in <run_dir>/private/compare29.jsonl.
// Candidates: the verified hostname list in the bot's private config (desk_list + extra, REVIEW-01); raw-address nodes are
// never used. Prints counts, local numbers and fee figures only: no host, port, id, key or address.
//   --check    every candidate: synced, testnet-10, DAA moving (two reads 10 s apart), p2p id (aliases counted once)
//   --paired   desk + the first passing public node with a p2p id distinct from the desk: N samples (--samples, default 6,
//              --gap 60 s) of fee estimate, mempool size and the tip block's tx count on both; one normal transaction
//              (key 0 -> key 0, 100 sompi/gram) to the desk at sample 2 and one to that public node at sample 3, and when
//              each shows up on the other node
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const KIT = process.env.STORM_KIT; const U = (f) => "file:///" + path.join(KIT, f).replace(/\\/g, "/");
const { CFG, P, connect, to, massOf } = await import(U("lib.mjs")); const { keyAddress } = await import(U("covenant.mjs"));
const k = createRequire(import.meta.url)(CFG.kaspa_sdk);
const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i > 0 ? process.argv[i + 1] : d; }; const has = (n) => process.argv.includes("--" + n);
const BOT = JSON.parse(fs.readFileSync(arg("botcfg"), "utf8").replace(/^\uFEFF/, ""));
// retry 1 (03:55Z): the public node's websocket dropped between 60 s samples (3 of 6 reads and the public submit failed with
// "WebSocket is not connected"); every public read and the public submit now open a fresh connection and close it after.
const LIST = [...BOT.desk_list, ...BOT.extra].filter((u) => /^wss?:\/\/[a-z]/i.test(u) && !/\/\/\d{1,3}(\.\d{1,3}){3}/.test(u));
const REC = P("private", "compare29.jsonl"); const rec = (o) => fs.appendFileSync(REC, JSON.stringify({ ts: new Date().toISOString(), ...o }) + "\n");
const out = (o) => console.log(JSON.stringify(o)); const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const open = async (u) => { const c = new k.RpcClient({ url: u, encoding: k.Encoding.Borsh, networkId: "testnet-10" }); await to(c.connect({ timeoutDuration: 8000, retryInterval: 0 }), 10000, "connect"); return c; };
const probe = async (c) => { const s = await to(c.getServerInfo(), 8000); const i = await to(c.getInfo(), 8000); const d1 = Number((await to(c.getBlockDagInfo(), 8000)).virtualDaaScore); await sleep(10000); const d2 = Number((await to(c.getBlockDagInfo(), 8000)).virtualDaaScore);
  return { net: s.networkId, synced: !!s.isSynced, version: s.serverVersion, id: String(i.p2pId), mempool: Number(i.mempoolSize), daa_moved: d2 - d1 }; };
const desk = await connect(CFG.main_node_url, 3); const dp = await probe(desk);
if (dp.net !== "testnet-10" || !dp.synced) { out({ refuse: "desk not tn10/synced" }); process.exit(2); }
const res = await Promise.all(LIST.map(async (u, n) => { try { const c = await open(u); const p = await probe(c); return { n: n + 1, u, c, ...p, ok: p.net === "testnet-10" && p.synced && p.daa_moved > 0 }; } catch (e) { return { n: n + 1, ok: false, why: /timeout/i.test(String(e?.message)) ? "timeout" : "error" }; } }));
const pass = res.filter((r) => r.ok); const ids = new Map(); for (const r of pass) { if (!ids.has(r.id)) ids.set(r.id, []); ids.get(r.id).push(r.n); }
const alias = [...ids.values()].filter((v) => v.length > 1).map((v) => v.join("=")).join(" ");
const summary = { at: new Date().toISOString(), desk: { version: dp.version, mempool: dp.mempool, daa_moved: dp.daa_moved }, candidates: LIST.length, passing: pass.length, distinct_ids: ids.size, aliases: alias || "-", same_as_desk: pass.filter((r) => r.id === dp.id).map((r) => r.n), failed: res.filter((r) => !r.ok).map((r) => `${r.n}:${r.why || (r.synced === false ? "not synced" : r.daa_moved <= 0 ? "daa still" : "other")}`), versions: [...new Set(pass.map((r) => r.version))] };
out({ check: summary }); rec({ step: "check", ...summary, per: res.map((r) => ({ n: r.n, ok: r.ok, why: r.why, version: r.version, mempool: r.mempool, daa_moved: r.daa_moved, id_group: r.ok ? [...ids.keys()].indexOf(r.id) + 1 : null })) });
if (has("paired")) {
  const pub = pass.find((r) => r.id !== dp.id); if (!pub) { out({ paired: "NO SEND: no free distinct public node", distinct_ids: ids.size }); process.exit(0); }
  const N = Number(arg("samples", "6")), GAP = Number(arg("gap", "60")) * 1000;
  const lines = fs.readFileSync(CFG.keys_file, "utf8").trim().split(/\r?\n/).map((s) => s.trim()).filter(Boolean); const pk0 = new k.PrivateKey(lines[0]); const A0 = keyAddress(0);
  const bag = ((await to(desk.getUtxosByAddresses({ addresses: [A0] }), 90000)).entries || []).filter((e) => !e.isCoinbase && BigInt(e.amount) >= 2_000_000_000n && BigInt(e.amount) <= 3_000_000_000n);
  const mkTx = (e) => { const outs = (fee) => [new k.PaymentOutput(new k.Address(A0), BigInt(e.amount) - fee)]; const fee = BigInt(massOf(k.createTransaction([e], outs(100000n), 0n, undefined, 1))) * 100n; return { tx: k.signTransaction(k.createTransaction([e], outs(fee), 0n, undefined, 1), [pk0], true), fee }; };
  const sample = async (c) => { const f = await to(c.getFeeEstimate({}), 8000); const e = f.estimate || f; const i = await to(c.getInfo(), 8000); const di = await to(c.getBlockDagInfo(), 8000); let tipTx = null;
    try { const b = await to(c.getBlock({ hash: di.tipHashes[0], includeTransactions: true }), 8000); tipTx = (b.block?.transactions || []).length; } catch {}
    const r = (x) => (x == null ? null : Math.round(Number(x.feerate ?? x) * 100) / 100);
    return { pri: r(e.priorityBucket), nor: r(e.normalBuckets?.[0]), low: r(e.lowBuckets?.[0]), mempool: Number(i.mempoolSize), tip_txs: tipTx }; };
  const seen = async (c, id, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { try { const m = await to(c.getMempoolEntry({ transactionId: id, includeOrphanPool: false, filterTransactionPool: false }), 5000); if (m?.mempoolEntry) return Date.now() - t0; } catch {} await sleep(250); } return null; };
  const rows = []; const sub = [];
  for (let s = 1; s <= N; s++) {
    const t = new Date().toISOString(); let d, p; try { d = await sample(desk); } catch (e) { d = { err: "desk read" }; } try { const pc = await open(pub.u); try { p = await sample(pc); } finally { try { await pc.disconnect(); } catch {} } } catch (e) { p = { err: "public read: " + String(e?.message || e).replace(/wss?:\/\/\S+/g, "<host>").slice(0, 80) }; }
    const row = { sample: s, t: t.slice(11, 19), desk: d, pub: p }; rows.push(row); rec({ step: "sample", public_n: pub.n, ...row }); out(row);
    if (s === 2 || s === 3) { const pc = await open(pub.u); const [to_, other, lab] = s === 2 ? [desk, pc, "desk"] : [pc, desk, "public"]; const { tx, fee } = mkTx(bag[s]);
      try { const r = await to(to_.submitTransaction({ transaction: tx, allowOrphan: false }), 15000, "submit"); const id = String(r?.transactionId || tx.id); const other_ms = await seen(other, id, 30000);
        const o = { submit_to: lab, accepted: true, fee_tkas: Number(fee) / 1e8, rate: 100, seen_on_other_ms: other_ms }; sub.push(o); rec({ step: "submit", ...o, txid: id }); out(o); }
      catch (e) { const o = { submit_to: lab, accepted: false, error: String(e?.message || e).replace(/[0-9a-f]{64}/gi, "<id>").slice(0, 300) }; sub.push(o); rec({ step: "submit", ...o }); out(o); } try { await pc.disconnect(); } catch {} }
    if (s < N) await sleep(GAP);
  }
  out({ paired: "done", public_n: pub.n, public_version: pub.version, samples: rows.length, submits: sub });
}
for (const r of res) try { await r.c?.disconnect(); } catch {} try { await desk.disconnect(); } catch {} process.exit(0);
