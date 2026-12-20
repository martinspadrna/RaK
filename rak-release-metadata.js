(function installRakReleaseMetadata(root) {
  const metadata = Object.freeze({
    displayVersion: '2.0.57',
    visibleTestVersion: '2.0.57',
    technicalVersion: '2.0.57',
    moduleCacheVersion: '2.0.57',
    cacheVersion: 'v2.0.57',
    buildId: 'v2.0.57-release1'
  });
  if (root) root.RAK_RELEASE_METADATA = metadata;
  if (typeof module !== 'undefined' && module.exports) module.exports = metadata;
})(typeof globalThis !== 'undefined' ? globalThis : this);
