// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract WorldRegistry {
    struct World {
        address creator;
        bytes32 sceneHash;
        string metadataURI;
        uint256 createdAt;
    }

    uint256 public worldCount;
    mapping(uint256 => World) public worlds;
    mapping(bytes32 => uint256) public worldIdBySceneHash;

    event WorldRegistered(
        uint256 indexed worldId,
        address indexed creator,
        bytes32 indexed sceneHash,
        string metadataURI
    );

    function registerWorld(bytes32 sceneHash, string calldata metadataURI) external returns (uint256 worldId) {
        require(sceneHash != bytes32(0), "scene hash required");
        require(bytes(metadataURI).length > 0, "metadata uri required");
        require(worldIdBySceneHash[sceneHash] == 0, "world already registered");

        worldId = ++worldCount;
        worlds[worldId] = World({
            creator: msg.sender,
            sceneHash: sceneHash,
            metadataURI: metadataURI,
            createdAt: block.timestamp
        });
        worldIdBySceneHash[sceneHash] = worldId;

        emit WorldRegistered(worldId, msg.sender, sceneHash, metadataURI);
    }
}
