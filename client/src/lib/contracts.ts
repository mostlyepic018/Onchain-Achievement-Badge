import { isAddress } from 'viem'
import { CONTRACT_ADDRESS_OVERRIDE } from './local-config'

export const CONTRACT_ADDRESS_STORAGE_KEY = 'badge_contract_address'

function getStoredAddress(): `0x${string}` | undefined {
  try {
    if (typeof window === 'undefined') return undefined
    const value = window.localStorage.getItem(CONTRACT_ADDRESS_STORAGE_KEY) || ''
    return value?.trim() as `0x${string}`
  } catch {
    return undefined
  }
}

export function saveContractAddressToStorage(address: string) {
  try {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(CONTRACT_ADDRESS_STORAGE_KEY, address)
  } catch {}
}

export function clearContractAddressFromStorage() {
  try {
    if (typeof window === 'undefined') return
    window.localStorage.removeItem(CONTRACT_ADDRESS_STORAGE_KEY)
  } catch {}
}

const envAddress = (import.meta.env.VITE_CONTRACT_ADDRESS as `0x${string}` | undefined)?.trim()
const overrideAddress = (CONTRACT_ADDRESS_OVERRIDE as `0x${string}` | undefined)?.trim()
const storedAddress = getStoredAddress()
const configuredAddress = (storedAddress || overrideAddress || envAddress) as `0x${string}` | undefined

export const CONTRACT_ADDRESS_VALID = Boolean(configuredAddress && isAddress(configuredAddress))

export const STUDY_BADGE_CONTRACT = {
  // Use a zero address placeholder at build time; actual validity is exposed via CONTRACT_ADDRESS_VALID
  address: (configuredAddress && isAddress(configuredAddress) ? configuredAddress : '0x0000000000000000000000000000000000000000') as `0x${string}`,
  abi: [
    {
      inputs: [{ internalType: 'string', name: 'tokenURI_', type: 'string' }],
      name: 'mint',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [],
      name: 'nextId',
      outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [{ internalType: 'address', name: '', type: 'address' }],
      name: 'minted',
      outputs: [{ internalType: 'bool', name: '', type: 'bool' }],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [{ internalType: 'uint256', name: 'tokenId', type: 'uint256' }],
      name: 'tokenURI',
      outputs: [{ internalType: 'string', name: '', type: 'string' }],
      stateMutability: 'view',
      type: 'function',
    },
    {
      anonymous: false,
      inputs: [
        { indexed: true, internalType: 'address', name: 'to', type: 'address' },
        { indexed: true, internalType: 'uint256', name: 'tokenId', type: 'uint256' },
        { indexed: false, internalType: 'string', name: 'uri', type: 'string' },
      ],
      name: 'Minted',
      type: 'event',
    },
  ] as const,
} as const
