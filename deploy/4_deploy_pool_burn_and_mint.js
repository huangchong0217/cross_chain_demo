//通过相对路径导入developmentChains配置文件
const { developmentChains, networkConfig } = require("../helper-hardhat-config.js");
const { network} = require("hardhat");

module.exports = async ({ getNamedAccounts, deployments }) => {
    const { deploy,log } = deployments;
    // get the deployer account from hardhat.config.js 中namedAccounts 0 索引位置账号 firstAccount
    const { deployer } = await getNamedAccounts();
    log("Deploying NFTPoolBurnAndMint Contract ...");

    let destinationChainRouter, linkToken;
    //是本地
    if (developmentChains.includes(network.name)) {
        //通过CCIPLocalSimulator 合约获取 router 和 link 地址
        const ccipSimulatorDeployment = await deployments.get("CCIPLocalSimulator");
        const ccipSimulator = await ethers.getContractAt("CCIPLocalSimulator", ccipSimulatorDeployment.address);
        const ccipConfig = await ccipSimulator.configuration();
        //使用的目标链的router
         destinationChainRouter = ccipConfig.destinationRouter_;
        //使用的目标链的linkToken
         linkToken = ccipConfig.linkToken_;
    } else {
        //从hardhat中获取当前网络的配置信息
        destinationChainRouter = networkConfig[network.config.chainId].router;
        linkToken = networkConfig[network.config.chainId].linkToken;
    }

    const wnftDeployment = await deployments.get("WrappedMyToken");
    const nftAddr = wnftDeployment.address;

   
    await deploy("NFTPoolBurnAndMint", {
        contract: "NFTPoolBurnAndMint",
        from: deployer, //部署人
        log: true,
        args: [destinationChainRouter, linkToken, nftAddr],
    });
    log("Deploy NFTPoolBurnAndMint Contract SUCCESS ...");
}

module.exports.tags = ["destchain", "all"];

// 合约构造函数 中的参数_router 和 _link 地址参数 依赖于第三方服务，类似于chainlink中的feedData 引入chainlink-local组件 本地mock获取
// constructor(
//     address _router,
//     address _link,
//     address wrappedNFTAddr
// )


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

