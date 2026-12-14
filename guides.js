// Keep direct file links when opening a downloaded copy offline.
if (location.protocol.startsWith('http')) {
  document.querySelectorAll('a.guide').forEach(async link => {
    try {
      const response = await fetch(link.href, {method: 'HEAD', cache: 'no-store'});
      if (response.status === 404 || (response.ok && response.headers.get('content-type')?.includes('text/html'))) {
        const notice = document.createElement('small');
        notice.textContent = 'Coming soon';
        link.replaceWith(notice);
      }
    } catch { /* Preserve the download link if the check is unavailable. */ }
  });
}
