import { HttpResponseError } from '@taquito/http-utils';
import { RpcClient } from '@taquito/rpc';
import { TezosOperationError } from '@taquito/taquito';

import { RPC_URLS } from '@config/environment';
import { PREFERRED_RPC_URL } from '@config/localstorage';

import { getPreferredRpcUrl } from './connect-wallet/get-preferred-rpc-url';
import { FastRpcClient } from './taquito-fast-rpc';
import { isExist } from './type-checks';

const COUNTER_ERROR_MESSAGES = ['counter_in_the_past', 'counter_in_the_future'];
const NON_RETRYABLE_TEZ_ERROR_IDS = [
  'empty_implicit_contract',
  'empty_implicit_delegated_contract',
  'storage_exhausted',
  'gas_exhausted',
  'balance_too_low',
  'subtraction_underflow'
];

type RpcMethod = (this: FastRpcClient, ...args: unknown[]) => unknown;

/**
 * Tries each configured RPC in order. A 503, timeout, or other transport failure
 * moves the next call to the node that answered. Operation errors stay on the same node.
 */
class FallbackRpcClient extends RpcClient {
  readonly rpcClients: FastRpcClient[];

  private preferredIndex = 0;

  constructor(urls: string[]) {
    super(urls[0]);
    this.rpcClients = urls.map(url => new FastRpcClient(url));
  }

  getRpcUrl() {
    return this.rpcClients[this.preferredIndex].getRpcUrl();
  }

  private async callWithFallback(methodName: PropertyKey, args: unknown[]) {
    const total = this.rpcClients.length;
    const start = this.preferredIndex % total;
    let lastError: unknown;

    for (let attempt = 0; attempt < total; attempt++) {
      const index = (start + attempt) % total;
      const client = this.rpcClients[index];

      try {
        const method = (client as unknown as Record<PropertyKey, RpcMethod>)[methodName];
        const result = await method.apply(client, args);

        if (isHtmlResponse(result)) {
          const htmlError = new Error('RPC returned HTML instead of JSON');
          lastError = htmlError;
          if (!shouldFallbackToNext(htmlError) || attempt === total - 1) {
            throw htmlError;
          }
          warnAndContinue(client.getRpcUrl(), htmlError);
          continue;
        }

        this.remember(index);

        return result;
      } catch (error) {
        lastError = error;
        if (!shouldFallbackToNext(error) || attempt === total - 1) {
          throw error;
        }
        warnAndContinue(client.getRpcUrl(), error);
      }
    }

    throw lastError instanceof Error ? lastError : new Error('No Tezos RPC nodes available');
  }

  private remember(index: number) {
    if (index === this.preferredIndex) {
      return;
    }

    this.preferredIndex = index;
    this.url = this.getRpcUrl();

    try {
      localStorage.setItem(PREFERRED_RPC_URL, this.url);
    } catch {
      // Ignore storage failures. The in-memory node is still used for this session.
    }
  }

  asRpcClient(): RpcClient {
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const target = this;

    return new Proxy(this, {
      get(proxyTarget, property, receiver) {
        if (property === 'getRpcUrl') {
          return () => target.getRpcUrl();
        }

        if (typeof property === 'symbol' || property === 'then') {
          return Reflect.get(proxyTarget, property, receiver);
        }

        const sample = target.rpcClients[0] as unknown as Record<PropertyKey, unknown>;
        if (typeof sample[property] !== 'function') {
          return Reflect.get(proxyTarget, property, receiver);
        }

        // eslint-disable-next-line @typescript-eslint/promise-function-async
        return (...args: unknown[]) => target.callWithFallback(property, args);
      }
    });
  }
}

function warnAndContinue(url: string, error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  // eslint-disable-next-line no-console
  console.warn(`RPC ${url} failed, trying the next node. ${message}`);
}

function isHtmlResponse(result: unknown) {
  if (typeof result !== 'string') {
    return false;
  }

  const normalized = result.trim().toLowerCase();

  return normalized.startsWith('<!doctype html') || normalized.startsWith('<html');
}

function shouldFallbackToNext(error: unknown) {
  if (isCounterError(error) || isNonRetryableTezosError(error)) {
    return false;
  }

  if (error instanceof HttpResponseError) {
    const status = error.status ?? 0;

    return status === 404 || status === 408 || status === 429 || status >= 500;
  }

  return true;
}

function isCounterError(error: unknown) {
  return error instanceof HttpResponseError && COUNTER_ERROR_MESSAGES.some(message => error.message.includes(message));
}

function includesKnownNonRetryableTezId(id: string) {
  return NON_RETRYABLE_TEZ_ERROR_IDS.some(fragment => id.includes(fragment));
}

function isNonRetryableTezosError(error: unknown) {
  if (error instanceof TezosOperationError) {
    return error.errors.some(item => includesKnownNonRetryableTezId(item.id));
  }

  if (error instanceof HttpResponseError) {
    try {
      const parsed: unknown = JSON.parse(error.body);
      if (!Array.isArray(parsed)) {
        return false;
      }

      return parsed.some(
        item =>
          typeof item === 'object' &&
          item !== null &&
          'id' in item &&
          isExist(item.id) &&
          typeof item.id === 'string' &&
          includesKnownNonRetryableTezId(item.id)
      );
    } catch {
      return false;
    }
  }

  return false;
}

function rpcUrls() {
  const seen = new Set<string>();

  return [getPreferredRpcUrl(), ...RPC_URLS].filter(url => {
    const normalized = url?.trim();
    if (!normalized || seen.has(normalized)) {
      return false;
    }

    seen.add(normalized);

    return true;
  });
}

const clients = new Map<string, RpcClient>();

export function getFallbackRpcClient() {
  const urls = rpcUrls();
  const key = urls.join('|');
  const existing = clients.get(key);
  if (existing) {
    return existing;
  }

  const client = new FallbackRpcClient(urls).asRpcClient();
  clients.set(key, client);

  return client;
}
