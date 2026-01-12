import { useState } from "react";
import { ethers } from "ethers";
import abi from "./abi.json";

const contractAddress = "PASTE_DEPLOYED_ADDRESS_HERE";

function App() {
  const [account, setAccount] = useState("");
  const [balance, setBalance] = useState("");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");

  function getProvider() {
    if (!window.ethereum) {
      alert("MetaMask not detected. Please install MetaMask.");
      return null;
    }
    return new ethers.BrowserProvider(window.ethereum);
  }  

  async function connectWallet() {
    if (!window.ethereum) {
      alert("MetaMask not installed");
      return;
    }
  
    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
  
    const signer = await provider.getSigner();
    const address = await signer.getAddress();
  
    console.log("Wallet connected:", address);
    setAccount(address);
  }
  

  async function getBalance() {
  if (!account) {
    alert("Please connect wallet first");
    return;
  }

  const provider = getProvider();
  if (!provider) return;

  const contract = new ethers.Contract(contractAddress, abi, provider);
  const bal = await contract.balanceOf(account);

  console.log("Balance:", bal.toString());
  setBalance(ethers.formatEther(bal));
}


async function sendToken() {
  if (!account) {
    alert("Please connect wallet first");
    return;
  }

  if (!to || !amount) {
    alert("Enter recipient address and amount");
    return;
  }

  const provider = getProvider();
  if (!provider) return;

  const signer = await provider.getSigner();
  const contract = new ethers.Contract(contractAddress, abi, signer);

  console.log("Sending transaction...");

  const tx = await contract.transfer(
    to,
    ethers.parseEther(amount)
  );

  await tx.wait();

  alert("Transaction confirmed!");
}


  return (
    <div style={{ padding: "20px" }}>
      <h2>ERC20 Wallet DApp</h2>
      <button onClick={connectWallet}>Connect Wallet</button>
      <p>Account: {account}</p>

      <button onClick={getBalance}>Get Balance</button>
      <p>Balance: {balance}</p>

      <input placeholder="Recipient" onChange={e => setTo(e.target.value)} />
      <input placeholder="Amount" onChange={e => setAmount(e.target.value)} />
      <button onClick={sendToken}>Send Tokens</button>
    </div>
  );
}

export default App;
