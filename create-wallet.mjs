import {
  generateKeyPairSigner,
  createSolanaRpc,
  devnet,
  address
} from "@solana/kit";

const rpc = createSolanaRpc(devnet("https://api.devnet.solana.com"));

const wallet = await generateKeyPairSigner();

console.log("Wallet address:", wallet.address);

console.log("\n— Airdrop SOL first, then check balance —\n");

// 🔁 Replace with YOUR funded address
const myAddress = address("3t9cKTvzskYd1b8rHxXU1SqskQVpsXpSmar7R8S3AfQw");

const { value: balance } = await rpc.getBalance(myAddress).send();

const balanceInSol = Number(balance) / 1_000_000_000;

console.log(`Balance: ${balanceInSol} SOL`);