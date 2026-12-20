(function installRakReleaseMetadata(root) {
  const metadata = Object.freeze({
    displayVersion: '2.0.58',
    visibleTestVersion: '2.0.58',
    technicalVersion: '2.0.58',
    moduleCacheVersion: '2.0.58',
    cacheVersion: 'v2.0.58',
    buildId: 'v2.0.58-release1'
  });
  if (root) root.RAK_RELEASE_METADATA = metadata;
  if (typeof module !== 'undefined' && module.exports) module.exports = metadata;
})(typeof globalThis !== 'undefined' ? globalThis : this);
