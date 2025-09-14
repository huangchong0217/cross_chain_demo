
module.exports = async ({ getNamedAccounts, deployments }) => {
    const { deploy, log } = deployments;
    // get the deployer account from hardhat.config.js 中namedAccounts 0 索引位置账号
    const { deployer } = await getNamedAccounts();
    log("Deploying WrappedMyToken Contract ...");
    await deploy("WrappedMyToken", {
        contract: "WrappedMyToken",
        from: deployer,
        log: true,
        args: ["WrappedMyToken", "WMNFT"], // 合约部署时构造函数参数
    });
    log("Deploy WrappedMyToken Contract SUCCESS ...");
};

module.exports.tags = ["destchain", "all"];

//构造函数
// constructor(string memory tokenName, string memory tokenSymbol) MyToken(tokenName, tokenSymbol){

// }
