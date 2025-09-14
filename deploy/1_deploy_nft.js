module.exports = async ({ getNamedAccounts, deployments }) => {
    const { deploy, log } = deployments;
    // get the deployer account from hardhat.config.js 中namedAccounts 0 索引位置账号
    const { deployer } = await getNamedAccounts();
    log("Deploying MyToken Contract ...");
    await deploy("MyToken", {
        contract: "MyToken",
        from: deployer,
        log: true,
        args: ["MyToken NFT", "MTNFT"], // 合约部署时构造函数参数
    });
    log("Deploy NFTPoolLockAndRelease Contract SUCCESS ...");
};

module.exports.tags = ["sourcechain","all"];

// MyToken构造函数
// constructor(string memory tokenName, string memory tokenSymbol)
// ERC721(tokenName, tokenSymbol)
// Ownable(msg.sender)
// { }
// add tags and dependencies
