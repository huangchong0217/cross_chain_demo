//通过相对路径导入developmentChains配置文件
const { developmentChains, networkConfig } = require("../helper-hardhat-config.js");
const { network } = require("hardhat");

module.exports = async ({ getNamedAccounts, deployments }) => {
    const { deploy, log } = deployments;
    // get the deployer account from hardhat.config.js 中namedAccounts 0 索引位置账号 firstAccount
    const { deployer } = await getNamedAccounts();
    log("Deploying NFTPoolLockAndRelease Contract ...");

    let sourceChainRouter, linkToken;
    if (developmentChains.includes(network.name)) {
        //通过CCIPLocalSimulator 合约获取 router 和 link 地址
        const ccipSimulatorDeployment = await deployments.get("CCIPLocalSimulator");
        log("Deploying NFTPoolLockAndRelease1 Contract ...", ccipSimulatorDeployment.address);
        const ccipSimulator = await ethers.getContractAt("CCIPLocalSimulator", ccipSimulatorDeployment.address);
        const ccipConfig = await ccipSimulator.configuration();
        log("Deploying NFTPoolLockAndRelease2 Contract ...", ccipConfig);
        //使用的源链的router
         sourceChainRouter = ccipConfig.sourceRouter_;
         linkToken = ccipConfig.linkToken_;
    } else { 
        sourceChainRouter =  networkConfig[network.config.chainId].router;
        linkToken = networkConfig[network.config.chainId].linkToken;
    }
    
   

    const nftDeployment = await deployments.get("MyToken");
    const nftAddr = nftDeployment.address;
    log("Deploying NFTPoolLockAndRelease3 Contract ...",sourceChainRouter,linkToken,nftAddr);

    await deploy("NFTPoolLockAndRelease", {
        contract: "NFTPoolLockAndRelease",
        from: deployer, //部署人
        log: true,
        args: [sourceChainRouter, linkToken, nftAddr],
    });
    log("Deploy NFTPoolLockAndRelease Contract SUCCESS ...");
}

module.exports.tags = ["sourcechain", "all"];

// 合约构造函数 中的参数_router 和 _link 地址参数 依赖于第三方服务，类似于chainlink中的feedData 引入chainlink-local组件 本地mock获取
/// @notice Constructor initializes the contract with the router address.
/// @param _router The address of the router contract.
/// @param _link The address of the link contract.
// constructor(
//     address _router,
//     address _link,
//     address nftAddr
// ) CCIPReceiver(_router) {

// ccipLocalSimulator.configuration()函数返回的内容及字段
// function configuration()
// public
// view
// returns(
//     uint64 chainSelector_,
//     IRouterClient sourceRouter_,
//     IRouterClient destinationRouter_,
//     WETH9 wrappedNative_,
//     LinkToken linkToken_,
//     BurnMintERC677Helper ccipBnM_,
//     BurnMintERC677Helper ccipLnM_
// )
// {
//     return (
//         CHAIN_SELECTOR,
//         IRouterClient(address(i_mockRouter)),
//         IRouterClient(address(i_mockRouter)),
//         i_wrappedNative,
//         i_linkToken,
//         i_ccipBnM,
//         i_ccipLnM
//     );
// }

