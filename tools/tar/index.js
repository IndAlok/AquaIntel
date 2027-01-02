/* eslint-env node */
const tar = require('tar-8');

// @expo/cli pipes archives into extract(), which tar 8 only takes as an input option.
exports.extract = (options, files) =>
  options.file ? tar.extract(options, files) : (input) => tar.extract({ ...options, input }, files);
