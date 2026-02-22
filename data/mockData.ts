
import { Airdrop, AirdropStatus, Difficulty } from '../types';

export const mockAirdrops: Airdrop[] = [
  {
    id: '1',
    slug: 'zksync-era',
    name: 'zkSync Era',
    logo: 'https://picsum.photos/seed/zksync/100/100',
    category: 'Layer 2',
    status: AirdropStatus.ACTIVE,
    featured: true,
    description: 'Layer 2 scaling solution for Ethereum using ZK-rollups technology.',
    reward: '$400 - $1,200',
    endDate: 'Mar 15, 2025',
    difficulty: Difficulty.MEDIUM,
    participants: '125,000',
    longDescription: 'zkSync Era is a ZK-rollup, a trustless protocol that uses cryptographic validity proofs to provide scalable and low-cost transactions on Ethereum. In zkSync Era, computation is performed off-chain and most data is stored off-chain as well.',
    howToParticipate: [
      'Bridge ETH to zkSync Era Mainnet using the official bridge.',
      'Perform at least 10 swaps on major DEXs like SyncSwap or Mute.io.',
      'Provide liquidity to a pool for at least 30 days.',
      'Interact with NFT marketplaces like Element or MintSquare.'
    ],
    totalFundsRaised: '$458M',
    socials: {
      website: 'https://zksync.io',
      twitter: 'https://twitter.com/zksync',
      discord: 'https://join.zksync.dev'
    }
  },
  {
    id: '2',
    slug: 'metamask-snap',
    name: 'MetaMask Snap',
    logo: 'https://picsum.photos/seed/metamask/100/100',
    category: 'Infrastructure',
    status: AirdropStatus.ACTIVE,
    featured: false,
    description: 'Explore the new MetaMask Snaps ecosystem and interact with different chain integrations.',
    reward: '$200 - $800',
    endDate: 'Apr 1, 2025',
    difficulty: Difficulty.EASY,
    participants: '89,000',
    longDescription: 'MetaMask Snaps allows users to add new features and functionality to their MetaMask wallet. This airdrop rewards early adopters of the Snaps ecosystem who test third-party integrations.',
    howToParticipate: [
      'Download MetaMask Flask or update to the latest version.',
      'Install at least 3 different Snaps from the directory.',
      'Connect to a supported non-EVM chain via a Snap.',
      'Submit feedback through the official portal.'
    ],
    totalFundsRaised: 'N/A',
    socials: {
      website: 'https://metamask.io/snaps/',
      twitter: 'https://twitter.com/MetaMask',
      discord: 'https://discord.gg/metamask'
    }
  },
  {
    id: '3',
    slug: 'blast-network',
    name: 'Blast Network',
    logo: 'https://picsum.photos/seed/blast/100/100',
    category: 'Layer 2',
    status: AirdropStatus.ACTIVE,
    featured: true,
    description: 'Layer 2 with native yield for ETH and stablecoins. Bridge assets and interact with ecosystem.',
    reward: '$300 - $1,500',
    endDate: 'Feb 28, 2025',
    difficulty: Difficulty.EASY,
    participants: '156,000',
    longDescription: 'Blast is the only Ethereum L2 with native yield for ETH and stablecoins. Yield comes from ETH staking and RWA protocols. The yield is passed back to Blast users automatically.',
    howToParticipate: [
      'Obtain an invite code from the community.',
      'Bridge at least 0.1 ETH or equivalent stablecoins.',
      'Spin the lucky wheel for points.',
      'Refer active users to boost your multiplier.'
    ],
    totalFundsRaised: '$20M',
    socials: {
      website: 'https://blast.io',
      twitter: 'https://twitter.com/Blast_L2',
      discord: 'https://discord.gg/blast'
    }
  },
  {
    id: '4',
    slug: 'particle-network',
    name: 'Particle Network',
    logo: 'https://picsum.photos/seed/particle/100/100',
    category: 'Infrastructure',
    status: AirdropStatus.ACTIVE,
    featured: false,
    description: 'Chain abstraction infrastructure. Create wallet and perform cross-chain transactions.',
    reward: '$400 - $1,200',
    endDate: 'Mar 30, 2025',
    difficulty: Difficulty.MEDIUM,
    participants: '67,000',
    longDescription: 'Particle Network is the Intent-Centric Modular Access Layer of Web3. Their Chain Abstraction solution allows users to have a single account and balance across all chains.',
    howToParticipate: [
      'Create a Particle Pioneer account.',
      'Mint your Pioneer NFT on the testnet.',
      'Complete daily check-ins to earn points.',
      'Perform cross-chain swaps using the Particle wallet.'
    ],
    totalFundsRaised: '$25M',
    socials: {
      website: 'https://particle.network',
      twitter: 'https://twitter.com/ParticleNtwrk',
      discord: 'https://discord.gg/particlenetwork'
    }
  },
  {
    id: '5',
    slug: 'scroll-mainnet',
    name: 'Scroll',
    logo: 'https://picsum.photos/seed/scroll/100/100',
    category: 'Layer 2',
    status: AirdropStatus.ACTIVE,
    featured: false,
    description: 'zkEVM Layer 2 for Ethereum. Bridge assets and use ecosystem protocols to qualify.',
    reward: '$600 - $2,500',
    endDate: 'Apr 15, 2025',
    difficulty: Difficulty.MEDIUM,
    participants: '98,000',
    longDescription: 'Scroll is a security-focused L2 scaling solution for Ethereum, using ZK-rollups and an EVM-compatible design. Scroll aims to provide a seamless experience for both developers and users.',
    howToParticipate: [
      'Bridge ETH to Scroll Mainnet.',
      'Trade on Scroll-native DEXs like Ambient.',
      'Deploy a simple smart contract if you are a dev.',
      'Participate in the Scroll Origins NFT mint.'
    ],
    totalFundsRaised: '$80M',
    socials: {
      website: 'https://scroll.io',
      twitter: 'https://twitter.com/Scroll_ZKP',
      discord: 'https://discord.gg/scroll'
    }
  },
  {
    id: '6',
    slug: 'polyhedra-network',
    name: 'Polyhedra Network',
    logo: 'https://picsum.photos/seed/poly/100/100',
    category: 'Infrastructure',
    status: AirdropStatus.ACTIVE,
    featured: true,
    description: 'Web3 infrastructure focusing on zero-knowledge proofs. Complete testnet tasks.',
    reward: '$800 - $3,000',
    endDate: 'May 1, 2025',
    difficulty: Difficulty.HARD,
    participants: '45,000',
    longDescription: 'Polyhedra Network is building the next generation of infrastructure for Web3 interoperability, scalability, and privacy through advanced Zero-knowledge proof (ZKP) technology.',
    howToParticipate: [
      'Use zkBridge to send assets between chains.',
      'Mint zkNFTs on multiple networks.',
      'Participate in the Galxe campaign series.',
      'Staking tokens if available.'
    ],
    totalFundsRaised: '$25M',
    socials: {
      website: 'https://polyhedra.network',
      twitter: 'https://twitter.com/PolyhedraZK',
      discord: 'https://discord.gg/polyhedra'
    }
  },
  {
    id: '7',
    slug: 'linea-build',
    name: 'Linea',
    logo: 'https://picsum.photos/seed/linea/100/100',
    category: 'Layer 2',
    status: AirdropStatus.ACTIVE,
    featured: false,
    description: 'ConsenSys Layer 2 solution. Bridge and swap tokens, provide liquidity, and mint Linea Voyage NFTs.',
    reward: '$500 - $1,800',
    endDate: 'Jun 1, 2025',
    difficulty: Difficulty.MEDIUM,
    participants: '210,000',
    longDescription: 'Linea is a developer-friendly zkEVM rollup powered by ConsenSys. It offers high throughput and low fees while remaining fully compatible with Ethereum.',
    howToParticipate: [
      'Complete the Linea Voyage quests.',
      'Bridge funds through the Linea Canonical Bridge.',
      'Maintain an active wallet with regular transactions.',
      'Hold a Linea Voyage NFT.'
    ],
    totalFundsRaised: '$725M (Parent)',
    socials: {
      website: 'https://linea.build',
      twitter: 'https://twitter.com/LineaBuild',
      discord: 'https://discord.gg/linea'
    }
  },
  {
    id: '8',
    slug: 'berachain-artio',
    name: 'Berachain',
    logo: 'https://picsum.photos/seed/bera/100/100',
    category: 'Infrastructure',
    status: AirdropStatus.UPCOMING,
    featured: false,
    description: 'EVM-compatible Layer 1 blockchain built on Proof-of-Liquidity. Participate in testnet.',
    reward: '$500 - $3,000',
    endDate: 'Jul 30, 2025',
    difficulty: Difficulty.EASY,
    participants: '312,000',
    longDescription: 'Berachain is a DeFi-focused, EVM-compatible L1 blockchain built on the Cosmos SDK, powered by Proof-of-Liquidity consensus.',
    howToParticipate: [
      'Claim testnet BERA from the faucet.',
      'Use the BEX decentralized exchange to swap tokens.',
      'Mint HONEY stablecoin.',
      'Lend or borrow on the Bend platform.'
    ],
    totalFundsRaised: '$42M',
    socials: {
      website: 'https://berachain.com',
      twitter: 'https://twitter.com/berachain',
      discord: 'https://discord.gg/berachain'
    }
  },
  {
    id: '9',
    slug: 'zora-network',
    name: 'Zora Network',
    logo: 'https://picsum.photos/seed/zora/100/100',
    category: 'NFT',
    status: AirdropStatus.ACTIVE,
    featured: false,
    description: 'NFT-focused Layer 2. Mint NFTs, create collections, and engage with the creator ecosystem.',
    reward: '$300 - $1,000',
    endDate: 'Aug 15, 2025',
    difficulty: Difficulty.EASY,
    participants: '88,000',
    longDescription: 'Zora Network is a fast, cost-efficient, and scalable L2 built to help bring media onchain. It is built on the OP Stack.',
    howToParticipate: [
      'Bridge ETH to Zora Network.',
      'Mint at least 5 different NFTs on the network.',
      'Create your own NFT collection.',
      'Bridge funds back and forth to maintain activity.'
    ],
    totalFundsRaised: '$60M',
    socials: {
      website: 'https://zora.energy',
      twitter: 'https://twitter.com/ourZORA',
      discord: 'https://discord.gg/zora'
    }
  },
  {
    id: '10',
    slug: 'eigenlayer-restake',
    name: 'EigenLayer',
    logo: 'https://picsum.photos/seed/eigen/100/100',
    category: 'DeFi',
    status: AirdropStatus.ACTIVE,
    featured: true,
    description: 'Restaking protocol on Ethereum. Deposit LSTs to earn points for the upcoming token launch.',
    reward: '$1,000 - $5,000',
    endDate: 'May 30, 2025',
    difficulty: Difficulty.MEDIUM,
    participants: '145,000',
    longDescription: 'EigenLayer is a protocol built on Ethereum that introduces restaking, a new primitive in crypto-economic security.',
    howToParticipate: [
      'Restake your Liquid Staking Tokens (LSTs) like stETH or rETH.',
      'Participate in the ecosystem dApps.',
      'Join the community discord for roles.',
      'Delegate to an operator on the testnet.'
    ],
    totalFundsRaised: '$165M',
    socials: {
      website: 'https://eigenlayer.xyz',
      twitter: 'https://twitter.com/eigenlayer',
      discord: 'https://discord.gg/eigenlayer'
    }
  },
  {
    id: '11',
    slug: 'monad-testnet',
    name: 'Monad',
    logo: 'https://picsum.photos/seed/monad/100/100',
    category: 'Infrastructure',
    status: AirdropStatus.UPCOMING,
    featured: false,
    description: 'Ultra-high performance EVM-compatible L1. Join the community and wait for testnet launch.',
    reward: '$500 - $2,500',
    endDate: 'Dec 31, 2025',
    difficulty: Difficulty.MEDIUM,
    participants: '55,000',
    longDescription: 'Monad is a high-performance Ethereum-compatible L1 blockchain. It introduces parallel execution to drastically increase throughput.',
    howToParticipate: [
      'Follow Monad on Twitter.',
      'Join the Discord and reach a certain level of activity.',
      'Apply for the early tester program.',
      'Contribute to the ecosystem (content, code, etc.).'
    ],
    totalFundsRaised: '$244M',
    socials: {
      website: 'https://monad.xyz',
      twitter: 'https://twitter.com/monad_xyz',
      discord: 'https://discord.gg/monad'
    }
  },
  {
    id: '12',
    slug: 'hyperlane-interop',
    name: 'Hyperlane',
    logo: 'https://picsum.photos/seed/hyper/100/100',
    category: 'Infrastructure',
    status: AirdropStatus.ACTIVE,
    featured: false,
    description: 'Permissionless interoperability layer. Use the bridge and send messages across chains.',
    reward: '$200 - $1,000',
    endDate: 'Jun 15, 2025',
    difficulty: Difficulty.MEDIUM,
    participants: '42,000',
    longDescription: 'Hyperlane is the first permissionless interoperability layer that allows anyone to connect any blockchain, anywhere.',
    howToParticipate: [
      'Use the Nexus bridge to send tokens.',
      'Interact with integrated apps like Merkly.',
      'Deploy a Hyperlane Warp route.',
      'Participate in governance if tokens held.'
    ],
    totalFundsRaised: '$18.5M',
    socials: {
      website: 'https://hyperlane.xyz',
      twitter: 'https://twitter.com/hyperlane_xyz',
      discord: 'https://discord.gg/hyperlane'
    }
  }
];
