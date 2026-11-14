> **Experimental. We are just trying this.** [Disclaimer](DISCLAIMER.md) · Counts only.

# Playbook, pre-run 29

- 03:48Z read-only check (rehearsal of step 1): 9 candidates, 7 passing, 3 distinct ids. Desk node synced, 2.1.0, DAA moving; desk 340 GB free.
- 03:49–03:54Z attempt 1 (held public connection): 3 of 6 public reads and the public submit failed (`WebSocket is not connected`).
- 03:55–04:01Z retry 1 (fresh connection per public read): all samples and both submits worked; both transactions landed.
- Left idle: no runner; the script exits after its samples.
