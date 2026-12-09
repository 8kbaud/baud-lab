# Knuth Errata Defender

Inspired by Donald Knuth's temporary moratorium on book errata submissions due to AI-generated noise overload.

## Core Mechanic
- **Token Bucket Rate Limiting**: Incoming errata submissions arrive continuously. Valid high-priority bug reports reward tokens and clear queue pressure, while low-effort noise submissions drain the bucket.
- **Rule**: If the queue exceeds capacity or noise overflows the bucket, the system locks down under AI overload.

## How to Use
1. Click incoming errata cards to inspect them.
2. Approve valid mathematical corrections or reject low-effort AI hallucination noise before the queue overflows.
3. Survive for 45 seconds to secure Knuth's study and win the game!