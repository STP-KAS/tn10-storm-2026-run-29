> **Experimental. We are just trying this.** [Disclaimer](../DISCLAIMER.md) · Kaspa Testnet-10 only; tKAS has no value. Counts only.

# Public comparison, pre-run 29

Desk private node (kaspad 2.1.0) against public node local 1 (kaspad 2.1.0, p2p id distinct from the desk's). Fee estimates in sompi/gram from each node's own `getFeeEstimate` (priority / first normal bucket / first low bucket); mempool size from `getInfo`; tip block's transaction count from `getBlock` on the first tip hash (coinbase included). Times UTC, 14 Nov 2026.

## Verified list (03:48Z and again at each start)

9 candidates (the desk's five plus four extra, REVIEW-01), 7 passing (synced, testnet-10, DAA moving), 2 timing out (local 2 and 3, as in earlier passes; logged, not used), **3 distinct p2p ids**: local 1, 4, 6, 7 and 8 are one node; none shares the desk's id. All passing nodes report 2.1.0. Raw-address nodes were not used.

## Paired samples (retry 1, 03:55–04:00Z)

| Sample | Time | Desk fee pri / nor / low | Public fee pri / nor / low | Desk mempool | Public mempool | Desk tip txs | Public tip txs |
|---:|---|---|---|---:|---:|---:|---:|
| 1 | 03:55:00 | 100 / 100 / 100 | 100 / 100 / 100 | 0 | 50 | 1 | 1 |
| 2 | 03:56:00 | 100 / 100 / 100 | 100 / 100 / 100 | 0 | 7 | 1 | 1 |
| 3 | 03:57:01 | 100 / 100 / 100 | 100 / 100 / 100 | 50 | 51 | 1 | 1 |
| 4 | 03:58:31 | 100 / 100 / 100 | 100 / 100 / 100 | 0 | 0 | 1 | 1 |
| 5 | 03:59:31 | 100 / 100 / 100 | 100 / 100 / 100 | 0 | 0 | 1 | 1 |
| 6 | 04:00:32 | 100 / 100 / 100 | 100 / 100 / 100 | 1 | 1 | 2 | 1 |

Our two normal transactions (one input, one output, 100 sompi/gram, fee 0.001624 tKAS each):

| Submitted to | When | Accepted by that node | Seen in the other node's mempool | Landed (output in the desk's UTXO set) |
|---|---|---|---|---|
| Desk | 03:56:01 | yes | public node, after 571 ms | yes |
| Public node local 1 | 03:57:31 | yes | not seen in the desk mempool in 30 s (250 ms polls) | yes |

## First attempt (03:49–03:54Z), kept for the record

The same procedure with one connection held to the public node: the connection dropped between the 60 s samples; 3 of the 6 public reads and the public submit failed with `WebSocket is not connected`. Its three good public samples read the same as above (fee 100 / 100 / 100, mempool 0, tip 1 transaction). The desk-side transaction from that attempt was seen on the public node after 294 ms and landed.
