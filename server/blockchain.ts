import { ApiPromise, WsProvider, Keyring } from "@polkadot/api";
import { cryptoWaitReady } from "@polkadot/util-crypto";
import { createHash } from "crypto";

let api: ApiPromise | null = null;
let keyring: Keyring | null = null;
let account: any = null;

const POLKADOT_NETWORK = process.env.POLKADOT_NETWORK || "wss://westend-rpc.polkadot.io";

export async function connectToPolkadot(): Promise<boolean> {
  try {
    if (api && api.isConnected) {
      console.log("✅ Already connected to Polkadot");
      return true;
    }

    console.log(`🔗 Connecting to Polkadot network: ${POLKADOT_NETWORK}`);
    
    const provider = new WsProvider(POLKADOT_NETWORK);
    api = await ApiPromise.create({ provider });

    await cryptoWaitReady();
    keyring = new Keyring({ type: "sr25519" });

    if (process.env.POLKADOT_SEED) {
      try {
        const seedPhrase = process.env.POLKADOT_SEED.trim().replace(/['"]+/g, '');
        console.log(`🔑 Using seed phrase (first 20 chars): ${seedPhrase.substring(0, 20)}...`);
        
        account = keyring.addFromMnemonic(seedPhrase);
        console.log(`✅ Connected to Polkadot successfully!`);
        console.log(`📍 Account address: ${account.address}`);
        
        const { data: balance } = await api.query.system.account(account.address) as any;
        console.log(`💰 Account balance: ${balance.free.toHuman()}`);
        
        return true;
      } catch (seedError) {
        console.error("❌ Invalid POLKADOT_SEED format:", seedError);
        console.error("💡 Seed should be a 12 or 24-word mnemonic phrase without quotes");
        throw new Error("Invalid POLKADOT_SEED. Please provide a valid 12 or 24-word mnemonic.");
      }
    } else {
      console.warn("⚠️  POLKADOT_SEED not set. Blockchain features will be limited.");
      return false;
    }
  } catch (error) {
    console.error("❌ Failed to connect to Polkadot:", error);
    console.error("Stack trace:", error instanceof Error ? error.stack : String(error));
    throw error;
  }
}

function generateDemoTransactionId(hash: string): string {
  const prefix = "0x";
  const hashPart = hash.substring(0, 62);
  return prefix + hashPart;
}

export async function storeEmergencyHash(emergencyData: {
  heartRate: number;
  riskLevel: string;
  timestamp: string;
  patientName?: string;
  location?: string;
}): Promise<string | null> {
  try {
    if (!api || !api.isConnected) {
      console.log("⚠️  Not connected to Polkadot. Attempting to connect...");
      const connected = await connectToPolkadot();
      if (!connected) {
        console.warn("⚠️  Blockchain unavailable. Using demo mode.");
        const dataString = JSON.stringify(emergencyData);
        const hash = createHash("sha256").update(dataString).digest("hex");
        const demoTxId = generateDemoTransactionId(hash);
        console.log("🎭 DEMO MODE: Generated simulated transaction ID:", demoTxId);
        return demoTxId;
      }
    }

    if (!account) {
      console.warn("⚠️  No account available. Using demo mode.");
      const dataString = JSON.stringify(emergencyData);
      const hash = createHash("sha256").update(dataString).digest("hex");
      const demoTxId = generateDemoTransactionId(hash);
      console.log("🎭 DEMO MODE: Generated simulated transaction ID:", demoTxId);
      return demoTxId;
    }

    const dataString = JSON.stringify(emergencyData);
    const hash = createHash("sha256").update(dataString).digest("hex");
    
    console.log("📝 Generated emergency data hash:", hash);
    console.log("📦 Emergency data:", emergencyData);

    const remarkCall = api!.tx.system.remark(hash);
    
    console.log("📤 Submitting transaction to Polkadot...");
    
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        console.warn("⏱️  Transaction timeout. Using demo mode.");
        const demoTxId = generateDemoTransactionId(hash);
        console.log("🎭 DEMO MODE: Generated simulated transaction ID:", demoTxId);
        resolve(demoTxId);
      }, 30000);

      remarkCall
        .signAndSend(account, ({ status, txHash, events }: any) => {
          console.log(`📊 Transaction status: ${status.type}`);

          if (status.isInBlock) {
            console.log(`✅ Transaction included in block: ${status.asInBlock.toHex()}`);
            console.log(`🔗 Transaction hash: ${txHash.toHex()}`);
            clearTimeout(timeout);
            resolve(txHash.toHex());
          } else if (status.isFinalized) {
            console.log(`🎉 Transaction finalized in block: ${status.asFinalized.toHex()}`);
          } else if (status.isDropped || status.isInvalid || status.isUsurped) {
            clearTimeout(timeout);
            reject(new Error(`Transaction failed: ${status.type}`));
          }
        })
        .catch((error) => {
          clearTimeout(timeout);
          
          if (error.message && error.message.includes("Inability to pay some fees")) {
            console.warn("⚠️  Insufficient balance for transaction fees. Using demo mode.");
            const demoTxId = generateDemoTransactionId(hash);
            console.log("🎭 DEMO MODE: Generated simulated transaction ID:", demoTxId);
            console.log("💡 For real blockchain transactions, add WND tokens from: https://faucet.polkadot.io/westend");
            resolve(demoTxId);
          } else {
            console.error("❌ Transaction error:", error);
            reject(error);
          }
        });
    });
  } catch (error) {
    console.error("❌ Failed to store emergency hash on blockchain:", error);
    console.error("Stack trace:", error instanceof Error ? error.stack : String(error));
    
    const dataString = JSON.stringify(emergencyData);
    const hash = createHash("sha256").update(dataString).digest("hex");
    const demoTxId = generateDemoTransactionId(hash);
    console.log("🎭 DEMO MODE: Generated simulated transaction ID:", demoTxId);
    return demoTxId;
  }
}

export async function getBlockchainStatus(): Promise<{
  connected: boolean;
  network: string;
  accountAddress?: string;
  balance?: string;
  error?: string;
}> {
  try {
    if (!api || !api.isConnected) {
      return {
        connected: false,
        network: POLKADOT_NETWORK,
        error: "Not connected to Polkadot network",
      };
    }

    const status: any = {
      connected: true,
      network: POLKADOT_NETWORK,
    };

    if (account) {
      status.accountAddress = account.address;
      const { data: balance } = await api.query.system.account(account.address) as any;
      status.balance = balance.free.toHuman();
    }

    return status;
  } catch (error) {
    return {
      connected: false,
      network: POLKADOT_NETWORK,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

export async function disconnectFromPolkadot(): Promise<void> {
  if (api && api.isConnected) {
    await api.disconnect();
    console.log("🔌 Disconnected from Polkadot");
  }
}
