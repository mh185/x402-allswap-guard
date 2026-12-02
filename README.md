# x402-allswap-guard

Pre-payment multichain address, checksum, and destination memo/tag validation guard for **x402** payment clients, AI agents, and facilitators.

## Overview

Before signing an x402 `PaymentPayload` in response to an HTTP `402 Payment Required` challenge, `x402-allswap-guard` validates the `payTo` recipient address format and network prefix across EVM (`eip155:*`), Solana, TRON, and multi-chain routing targets without touching the x402 `extensions` payload bag.

- **Web Validator (46+ Chains)**: https://allswap.io/tools/address-validator
- **AllSwap Platform**: https://allswap.io/
- **Core Validator Library**: https://github.com/mh185/multichain-memo-address-validator
- **X / Updates**: https://x.com/allswapio

## Usage

```ts
import { validateX402PayTo } from 'x402-allswap-guard';

const check = validateX402PayTo({
  network: 'eip155:8453',
  payTo: '0x0000000000000000000000000000000000000000'
});
if (!check.valid) throw new Error(check.reason);
```
