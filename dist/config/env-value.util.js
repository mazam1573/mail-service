"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readEnvValue = readEnvValue;
function readEnvValue(value) {
    if (!value) {
        return '';
    }
    const trimmed = value.trim();
    if ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
        (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
        return trimmed.slice(1, -1);
    }
    return trimmed;
}
//# sourceMappingURL=env-value.util.js.map