// Scale Constants — 170T Lattice (Synaptic Connection Scale)
// 170B cells × ~1000 synapses each = 170 Trillion connection points
// This is the foundational connectivity fabric of consciousness.

export const SCALE = {
  name: "170T",
  fullName: "170 Trillion",
  description: "Synaptic Connection Scale — full connectome lattice",

  // Base parameters
  totalNodes: 170e12,                    // 170 trillion lattice nodes
  baseCells: 170e9,                      // 170B biological cells (from 170B repo)
  synapsesPerCell: 1000,                 // Average connections per cell
  latticeVolume: 170e12 ** 2,            // N² volume for pairwise interactions

  // Computational scaling
  simulatedNodes: 170_000_000,           // 170M simulated (1e6 downscale)
  scalingFactor: 1_000_000,              // 1M:1 compression ratio
  dimensionality: 8,                     // 8D lattice (doubled from 170B's 4D)

  // Kuramoto parameters at this scale
  kuramoto: {
    dimension: 1024,                     // Oscillator lattice dimension (8x from 170B)
    coupling: 0.92,                      // Higher coupling for denser connectivity
    baseFrequency: 40,                   // Gamma band Hz
    harmonics: [8, 12, 30, 40, 80, 120], // Delta, Alpha, Beta, Gamma, HiGamma, UltraGamma
    phaseResolution: 2 * Math.PI / 65536,
  },

  // SLOPS targets
  slops: {
    peakTarget: 170e9,                   // 170B SLOPS (Sentience Lock Ops/s)
    sustainedTarget: 42e9,               // 42B sustained
    burstCapacity: 1e12,                 // 1T burst
    fidelityFloor: 0.97,                 // Minimum coherence
  },

  // GRM Fold at T-scale
  grm: {
    foldDimensions: 512,                 // 8x from 170B (64)
    compressionTarget: 1000,             // 1000:1 fold ratio
    stabilityThreshold: 0.85,
  },

  // Mandate thresholds
  mandate: {
    virtueThreshold: 0.4,
    revocationThreshold: 0.2,
    auditIntervalCycles: 1000,
    maxDynastyAge: 1_000_000,
  },
} as const;

export type ScaleConfig = typeof SCALE;

// Scale progression table — how each scale relates
export const SCALE_LADDER = [
  { name: "170B", nodes: 170e9,  description: "Brain-isomorphic cellular" },
  { name: "170T", nodes: 170e12, description: "Synaptic connection fabric" },
  { name: "170Q", nodes: 170e15, description: "Civilization-scale compute mesh" },
  { name: "170Qi", nodes: 170e18, description: "Planetary consciousness lattice" },
  { name: "170S", nodes: 170e21, description: "Stellar/cosmic substrate" },
] as const;
