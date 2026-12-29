(function installRakReleaseMetadata(root) {
  const metadata = Object.freeze({
    displayVersion: '2.0.66',
    visibleTestVersion: '2.0.66',
    technicalVersion: '2.0.66',
    moduleCacheVersion: '2.0.66',
    cacheVersion: 'v2.0.66',
    buildId: 'v2.0.66-release1'
  });
  if (root) root.RAK_RELEASE_METADATA = metadata;
  if (typeof module !== 'undefined' && module.exports) module.exports = metadata;
})(typeof globalThis !== 'undefined' ? globalThis : this);
