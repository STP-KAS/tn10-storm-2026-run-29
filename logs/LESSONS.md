> **Experimental. We are just trying this.** [Disclaimer](../DISCLAIMER.md) · Kaspa Testnet-10 only. Counts only.

# Lessons, pre-run 29

Target: a paired table of our desk v2.1.0 node against one verified independent public TN10 node (fee estimate, mempool, tip block size) under one normal submit each way. **Met** on retry 1. Table: [counts/COMPARE.md](../counts/COMPARE.md).

1. **On a quiet network the two nodes read the same.** In all 6 paired samples both fee estimates were 100 / 100 / 100 sompi/gram (priority, normal, low): the floor, on both. Tip blocks carried 1–2 transactions on both. Mempools were small on both (0–51) and moved together when a burst came through. Nothing here disagrees; it also says nothing about a loaded network.
2. **Propagation was fast in one direction and invisible in the other.** Our desk transaction showed in the public node's mempool after 294 ms and 571 ms (two attempts). The transaction we sent to the public node was never seen in the desk's mempool within 30 s of 250 ms polls, but it landed: its output is in the desk's UTXO set. Most likely it went into a block before the desk polled, or reached the desk inside a block first; we cannot tell which from these reads.
3. **The verified list collapses to three nodes.** 9 names, 7 answering, 3 distinct p2p ids; five of the names are one node. That matches earlier passes (FINDINGS 29: two distinct then).
4. **Hold a public connection only as long as you use it.** Holding one wRPC connection for 6 minutes of 60 s samples lost it between samples; opening a fresh connection for each read and for the submit fixed it (retry 1).
5. **Cost:** 4 × 0.001624 tKAS. Nothing heavy, malformed or flooding went to a public node.
