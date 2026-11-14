> **Experimental. We are just trying this.** [Disclaimer](../DISCLAIMER.md) · Kaspa Testnet-10 only.

# Plan, pre-run 29, written before the paired samples

Script: [tools/compare29.mjs](../tools/compare29.mjs). Desk private node (kaspad 2.1.0, never restarted) and one public node.

1. Check every verified candidate (synced, testnet-10, DAA moving over 10 s, p2p id). Count distinct ids; aliases once.
2. Pick the first passing public node whose p2p id differs from the desk's.
3. Six samples, 60 s apart, on both nodes: fee estimate (priority, normal, low), mempool size, the tip block's transaction count.
4. At sample 2, one normal transaction to the desk; at sample 3, one to the public node (one input, one output, 100 sompi/gram). Record when each appears in the other node's mempool (30 s window).
5. No heavy lane, no malformed input, no flood. Nothing but normal reads and those two normal transactions go to the public node.

Read-only check at 03:48Z (the rehearsal of step 1): 9 candidates, 7 passing, 2 timing out (local 2 and 3, as in earlier passes), **3 distinct p2p ids** (local 1, 4, 6, 7 and 8 are one node), none sharing the desk's id, all v2.1.0.

## Prediction

The network is quiet after our runs: both fee estimates at the floor (about 1 sompi/gram for a public node with no load; our desk reads 100 because our own families priced it there earlier, if any of our transactions are left), small mempools, tip blocks with a handful of transactions. Each of our two transactions shows up on the other node within a few seconds, or is already accepted before the 250 ms poll catches it.
