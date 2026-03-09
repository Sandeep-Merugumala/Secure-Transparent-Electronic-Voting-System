const P2PService = require('./P2PService');

class MempoolService {
    static async add(voteData, sourceIp) {
        console.log(`[Mempool] Received vote from ${sourceIp}. Details:`, voteData.signature.substring(0, 10) + '...');
        return true;
    }

    static async broadcastBlock(block) {
        console.log(`[P2P] Broadcasting Block #${block.id} (${block.transaction_hash}) to peers...`);
        // Use the formal Peer Discovery service (User Story 3.8)
        await P2PService.broadcastBlock(block);
    }
}

module.exports = MempoolService;
