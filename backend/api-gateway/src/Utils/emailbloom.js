
const { BloomFilter } = require("bloom-filters");

// Expected capacity: 100,000 emails
// False-positive probability: 1%
const emailFilter = BloomFilter.create(100000, 0.01);

const addEmail = (email) => {
    emailFilter.add(email.toLowerCase().trim());
};

const mightExist = (email) => {
    return emailFilter.has(email.toLowerCase().trim());
};

module.exports = {
    addEmail,
    mightExist
};