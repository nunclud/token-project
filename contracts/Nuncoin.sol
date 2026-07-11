// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/// @title Nuncoin
/// @notice A simple ERC-20 token with an owner-controlled mint function.
contract Nuncoin is ERC20, Ownable {
    constructor(uint256 initialSupply)
        ERC20("Nuncoin", "NUN")
        Ownable(msg.sender)
    {
        _mint(msg.sender, initialSupply);
    }

    /// @notice Mint new tokens. Only callable by the contract owner.
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}
