//通过相对路径导入developmentChains配置文件
const { developmentChains } = require("../helper-hardhat-config.js");

const { network } = require("hardhat");

module.exports = async ({ getNamedAccounts, deployments }) => {

    if (!developmentChains.includes(network.name)) {
        log("Local network detected, skipping deployment...");
        return;
    }

    const { deploy, log } = deployments;
    // get the deployer account from hardhat.config.js 中namedAccounts 0 索引位置账号
    const { deployer } = await getNamedAccounts();
    log("Deploying CCIP Simulator Contract ...");

    await deploy("CCIPLocalSimulator", {
        contract: "CCIPLocalSimulator",
        from: deployer,
        log: true,
        args: []
    });
    log("Deploy CCIP Simulator Contract SUCCESS ...");
};

module.exports.tags = ["test", "all"];

