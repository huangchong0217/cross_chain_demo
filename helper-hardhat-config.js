const developmentChains = ["hardhat", "localhost"];

const networkConfig = {
    11155111: {
        name: "sepolia",
        //在chainlink ccip项目下 CCIP Directory Mainnet/Testnet中查看对应的值
        router: "0xC308ef8a02e39887CCF55a796a128CBD1F2072a1",
        linkToken: "0x779877A7B0D9E8603169DdbD7836e478b4624789",
    },
    80002: {
        name: "amoy",
        router: "0x9C32fCB86BF0f4a1A8921a9Fe46de3198bb884B2",
        linkToken: "0x0Fd9e8d3aF1aaee056EB9e802c3A762a667b1904",
    }
}   

//导出
module.exports = {
    developmentChains,
    networkConfig
}