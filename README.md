> **Experimental only. Not a product.**
>
> Do not use wallet integrations on this GitHub. STP remains a clown. [DISCLAIMER.md](DISCLAIMER.md)

> **Experimental. We are just trying this.** [Disclaimer](DISCLAIMER.md) · Kaspa Testnet-10 only; tKAS has no value.
>
> **This is a pre-run. Pre-run 29.** It is not the Wednesday run. It is not the Tuesday run. It is not pre-run 1 to 28 or 30, and it does not edit their repos. A read does not start a runner.

# tn10-storm-2026-11-11-prerun-29

**Pre-run 29 of the Wednesday neuron: public comparison.** Under one normal-rate submit that both can see, does our desk v2.1.0 node's fee estimate and template shape match a verified independent public TN10 node? ([target plan](https://github.com/STP-KAS/tn10-target-plan/blob/main/plan/PLAN.md), pre-run 29 card; core target 7.)

> **Our own testing.** What these pages report is what we observed in this run; it is not a claim of how TN10 or Kaspa behave in general.

| Field | Value |
|---|---|
| Target | a table: time, distinct public node count, fee estimate desk, fee estimate public, tip block tx count on both. Met if the table is filled. If no free distinct node: `NO SEND`, public half not met, verified count written down |
| The change | none to load: no families, no heavy lane, no guest. Two normal transactions (100 sompi/gram, key 0 to key 0): one to the desk, one to one public node |
| Met or not met | **met** (retry 1): the paired table is filled ([counts/COMPARE.md](counts/COMPARE.md)); 3 distinct public ids; fee estimates 100 / 100 / 100 on both in every sample |
| Retry count | 1 (a fresh public connection per read; the first attempt lost its held connection) |
| Core tags | 7 |
| Status | done (2026-11-14, 03:48–04:01Z) |

Public nodes: only the verified hostname list (REVIEW-01: the desk's five plus four extra, tn10-node.kaspa.com among them); names that time out are dropped from the active list and still logged; raw-address nodes are read-only and are not used here. Aliases (same p2p id) count once. Nodes are written as local numbers only.

---

> **Standard disclaimer.** This GitHub, not the topic above.
>
> Intentions are good; thought process is questionable. STP remains delusional. Si vis pacem, para bellum.
>
> Intern at https://sixpack.wtf/  
> X: https://x.com/StppStp · GitHub: https://github.com/STP-KAS
