async function main() {
    const Token = await ethers.getContractFactory("MyToken");
    const token = await Token.deploy(1000);
  
    await token.deployed();
    console.log("Token deployed to:", token.address);
  }
  
  main()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
  