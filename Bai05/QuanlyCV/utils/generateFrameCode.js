
const generateFrameCode = () => {
    const timestamp = Date.now().toString();
    return `FRAME-${timestamp}`;
};

module.exports = generateFrameCode;
