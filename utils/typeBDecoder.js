const REGEX = {
  HEADER: /^([A-Z0-9]{2})(\d{1,4})\/(\d{2}[A-Z]{3})\s+([A-Z]{3})([A-Z]{3})/,
  PAX: /^(\d+)\.([A-Z\-]+\/[A-Z\-]+)\s+(MR|MS|MRS|CHD|INF)?\s*(HK|HL|NO|RR)(\d)?\s*([0-9]{1,2}[A-Z])?/,
  ADL: /^(ADD|DEL)\s+(\d+)\.([A-Z\-]+\/[A-Z\-]+)\s+(MR|MS|MRS|CHD|INF)?\s*(HK|HL|NO|RR)(\d)?\s*([0-9]{1,2}[A-Z])?/
};

function decodePNL(message) { /* same code as before */ }
function decodeADL(message) { /* same code as before */ }

module.exports = { decodePNL, decodeADL };
