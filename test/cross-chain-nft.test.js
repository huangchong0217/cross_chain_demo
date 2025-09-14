//source chain  ->dest chain
//test if user can mint a nft from nft contract successfully
//test if user can lock the nft in the pool on source chain
//test if user can get a wrapped nft in dest chain



//dest chain  ->source chain
//test if user can burn the wnft and send ccip message on dest chain
//test if user hava the nft unlocked on source chain

const { getNamedAccounts, ethers, deployments } = require('hardhat');

const { expect } = require('chai');

//step1: prepare variables：contract account
let firstAccount, ccipSimulator, nft, nftPoolLockAndRelease, wnft, nftPoolBurnAndMint, chainSelector;
before(async function () {
    //await getNamedAccounts() 返回的是一组账户对象
    firstAccount = (await getNamedAccounts()).deployer;
    //将所有合约标签为tag=all的部署完成
    await deployments.fixture(['all']);

    ccipSimulator = await ethers.getContract('CCIPLocalSimulator', firstAccount);

    nft = await ethers.getContract('MyToken', firstAccount);
    //从CCIPSimulator合约配置中获取链选择器
    const configuration = await ccipSimulator.configuration();
    chainSelector = configuration.chainSelector_;

    nftPoolLockAndRelease = await ethers.getContract('NFTPoolLockAndRelease', firstAccount);

    wnft = await ethers.getContract('WrappedMyToken', firstAccount);

    nftPoolBurnAndMint = await ethers.getContract('NFTPoolBurnAndMint', firstAccount);

});

//step2: 
//  source chain  ->dest chain Tests
describe('source chain  ->dest chain Tests', async function () {
    // test if user can mint a nft from nft contract successfully
    it('test if user can mint a nft from nft contract successfully', async function () {
        await nft.safeMint(firstAccount);
        //验证创建的第一个nft的owner 是 firstAccount
        const firstNFTOwner = await nft.ownerOf(0);
        expect(firstNFTOwner).to.equal(firstAccount);
    });

    // test if user can lock the nft in the pool on source chain  lockAndSendNFT
    it('test if user can lock the nft in the pool on source chain', async function () {
        //nft合约授权给nftPoolLockAndRelease合约地址 可以操作nft    0 tokenId
        await nft.approve(nftPoolLockAndRelease.target, 0);
        //ccipSimulator合约调用水龙头向nftPoolLockAndRelease合约地址发送10个link
        await ccipSimulator.requestLinkFromFaucet(nftPoolLockAndRelease, ethers.parseEther('10'));
        //nftPoolLockAndRelease合约调用lockAndSendNFT函数 锁定nft并发送ccip消息  0 tokenId
        await nftPoolLockAndRelease.lockAndSendNFT(0,
            firstAccount,
            chainSelector,
            nftPoolBurnAndMint.target);
        const nftOwner = await nft.ownerOf(0);
        expect(nftOwner).to.equal(nftPoolLockAndRelease);
    });

    it('test if user can get a wrapped nft in dest chain', async function () {
        //查询WrappedMyToken合约中第一个nft的owner
        const wnftOwner = await wnft.ownerOf(0);
        expect(wnftOwner).to.equal(firstAccount);
    });



});

// lockAndSendNFT函数入参
// uint256 tokenId,
//     address newOwner,
//     uint64 chainSelector,
//     address receiver



describe('dest chain  ->source chain Tests', async function () {
    it('test if user can burn the wnft and send ccip message on dest chain', async function () {
        //nft合约授权给nftPoolLockAndRelease合约地址 可以操作nft    0 tokenId
        await wnft.approve(nftPoolBurnAndMint.target, 0);
        //ccipSimulator合约调用水龙头向nftPoolLockAndRelease合约地址发送10个link
        await ccipSimulator.requestLinkFromFaucet(nftPoolBurnAndMint, ethers.parseEther('10'));
        //nftPoolBurnAndMint合约调用burnAndSendNFT函数 burn nft并发送ccip消息  0 tokenId
        await nftPoolBurnAndMint.burnAndSendNFT(0,
            firstAccount,
            chainSelector,
            nftPoolLockAndRelease.target);
        //查询WrappedMyToken合约拥有的wnft总数
        const totalSupply = await wnft.totalSupply();
        expect(totalSupply).to.equal(0);
    });

    it('test if user hava the nft unlocked on source chain', async function () {
        //查询nft合约中第一个nft的owner
        const nftOwner = await nft.ownerOf(0);
        expect(nftOwner).to.equal(firstAccount);
    });

});

//burnAndSendNFT函数入参
//   uint256 tokenId,
//   address newOwner,
//   uint64 chainSelector,
//   address receiver