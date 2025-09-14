// SPDX-License-Identifier: MIT
// Compatible with OpenZeppelin Contracts ^5.0.0
pragma solidity ^0.8.20;

//从./MyNFT.sol文件引入MyToken合约
import { MyToken } from "./MyNFT.sol";
/**
 * 目标链链的NFT代币WreppedToken
 * @title WrapperMyToken
 * @author 
 * @notice 
 */
contract WrappedMyToken is MyToken{


      //构造函数
    constructor(string memory tokenName, string memory tokenSymbol) MyToken(tokenName, tokenSymbol){

    }

    //根据源链的tokenId， mint一个tokenId为的NFT WreppedToken
    function mintTokenWithSpecifucTokenId(address to,uint256 tokenId) public{
        _safeMint(to, tokenId);
    }


    
}