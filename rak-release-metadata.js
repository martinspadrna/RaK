(function installRakReleaseMetadata(root) {
  const metadata = Object.freeze({
    displayVersion: '2.0.65',
    visibleTestVersion: '2.0.65',
    technicalVersion: '2.0.65',
    moduleCacheVersion: '2.0.65',
    cacheVersion: 'v2.0.65',
    buildId: 'v2.0.65-release1'
  });
  if (root) root.RAK_RELEASE_METADATA = metadata;
  if (typeof module !== 'undefined' && module.exports) module.exports = metadata;
})(typeof globalThis !== 'undefined' ? globalThis : this);
