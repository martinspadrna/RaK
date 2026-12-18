(function installRakReleaseMetadata(root) {
  const metadata = Object.freeze({
    displayVersion: '2.0.53',
    visibleTestVersion: '2.0.53',
    technicalVersion: '2.0.53',
    moduleCacheVersion: '2.0.53',
    cacheVersion: 'v2.0.53',
    buildId: 'v2.0.53-release1'
  });
  if (root) root.RAK_RELEASE_METADATA = metadata;
  if (typeof module !== 'undefined' && module.exports) module.exports = metadata;
})(typeof globalThis !== 'undefined' ? globalThis : this);
