export interface X402PaymentTarget {
  network: string;
  payTo: string;
  memo?: string;
}

export interface ValidationResult {
  valid: boolean;
  network: string;
  reason?: string;
}

const EVM_REGEX = /^0x[a-fA-F0-9]{40}$/;
const SOL_REGEX = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
const TRON_REGEX = /^T[1-9A-HJ-NP-Za-km-z]{33}$/;

export function validateX402PayTo(target: X402PaymentTarget): ValidationResult {
  const net = target.network.toLowerCase();
  if (net.includes('eip155') || net.includes('base') || net.includes('ethereum') || net.includes('arbitrum')) {
    return EVM_REGEX.test(target.payTo)
      ? { valid: true, network: target.network }
      : { valid: false, network: target.network, reason: 'Invalid EVM payTo address format' };
  }
  if (net.includes('solana')) {
    return SOL_REGEX.test(target.payTo)
      ? { valid: true, network: target.network }
      : { valid: false, network: target.network, reason: 'Invalid Solana payTo address format' };
  }
  if (net.includes('tron')) {
    return TRON_REGEX.test(target.payTo)
      ? { valid: true, network: target.network }
      : { valid: false, network: target.network, reason: 'Invalid TRON payTo address format' };
  }
  return target.payTo.trim().length > 10
    ? { valid: true, network: target.network }
    : { valid: false, network: target.network, reason: 'Empty or malformed payTo address' };
}
