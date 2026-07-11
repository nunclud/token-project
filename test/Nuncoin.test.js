const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Nuncoin", function () {
  const initialSupply = ethers.parseUnits("1000000", 18);

  async function deployFixture() {
    const [owner, addr1, addr2] = await ethers.getSigners();
    const Nuncoin = await ethers.getContractFactory("Nuncoin");
    const nuncoin = await Nuncoin.deploy(initialSupply);
    return { nuncoin, owner, addr1, addr2 };
  }

  it("sets the correct name and symbol", async function () {
    const { nuncoin } = await deployFixture();
    expect(await nuncoin.name()).to.equal("Nuncoin");
    expect(await nuncoin.symbol()).to.equal("NUN");
  });

  it("mints the initial supply to the deployer", async function () {
    const { nuncoin, owner } = await deployFixture();
    expect(await nuncoin.totalSupply()).to.equal(initialSupply);
    expect(await nuncoin.balanceOf(owner.address)).to.equal(initialSupply);
  });

  it("transfers tokens between accounts", async function () {
    const { nuncoin, owner, addr1 } = await deployFixture();
    const amount = ethers.parseUnits("100", 18);

    await expect(nuncoin.transfer(addr1.address, amount)).to.changeTokenBalances(
      nuncoin,
      [owner, addr1],
      [-amount, amount]
    );
  });

  it("allows the owner to mint new tokens", async function () {
    const { nuncoin, addr1 } = await deployFixture();
    const amount = ethers.parseUnits("500", 18);

    await nuncoin.mint(addr1.address, amount);
    expect(await nuncoin.balanceOf(addr1.address)).to.equal(amount);
  });

  it("prevents non-owners from minting", async function () {
    const { nuncoin, addr1 } = await deployFixture();
    await expect(
      nuncoin.connect(addr1).mint(addr1.address, 1)
    ).to.be.revertedWithCustomError(nuncoin, "OwnableUnauthorizedAccount");
  });
});
