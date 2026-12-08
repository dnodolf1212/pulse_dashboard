export interface CpuMetrics {
    usage: number
}

export interface MemoryMetrics {
    used: number
    total: number
    usage: number
}

export interface NetworkMetrics {
    inbound: number
    outbound: number
}

export interface SystemMetrics {
    timestamp: number
    cpu: CpuMetrics
    memory: MemoryMetrics
    network: NetworkMetrics
}

export type TimeRange = '1m' | '5m' | '15m'