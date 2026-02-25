import * as paillier from 'paillier-bigint';

self.onmessage = async (e) => {
    const { candidateIds, selectedCandidateId, publicKeyData } = e.data;

    try {
        console.log("Worker: Starting encryption...");

        // Reconstruct Public Key
        const publicKey = new paillier.PublicKey(
            BigInt(publicKeyData.n),
            BigInt(publicKeyData.g)
        );

        // Encrypt the candidate ID (must be a number or convertible to BigInt)
        // For true homomorphic tally, we create an encrypted vector for all candidates
        const encryptedVector = {};
        for (const cid of candidateIds) {
            const value = cid === selectedCandidateId ? 1n : 0n;
            encryptedVector[cid] = publicKey.encrypt(value).toString();
        }

        console.log("Worker: Encryption complete.");

        // Send back the hex string (or decimal string) of the BigInt
        self.postMessage({
            success: true,
            encryptedVote: JSON.stringify(encryptedVector)
        });

    } catch (error) {
        console.error("Worker Error:", error);
        self.postMessage({
            success: false,
            error: error.message
        });
    }
};
