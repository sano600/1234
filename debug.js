// debug.js - инструменты отладки для Vercel
document.addEventListener('DOMContentLoaded', function() {
  const debugBtn = document.getElementById('debug-btn');
  if (debugBtn) {
    debugBtn.addEventListener('click', function() {
      if (window.marketAnalyzer) {
        window.marketAnalyzer.showProxyInfo();
        showDebugPopup();
      } else {
        alert('marketAnalyzer не загружен');
      }
    });
  }
  
  // Горячие клавиши для отладки
  document.addEventListener('keydown', function(e) {
    // Ctrl+Shift+D для отладки
    if (e.ctrlKey && e.shiftKey && e.key === 'D') {
      e.preventDefault();
      console.log('=== DEBUG INFO ===');
      console.log('marketData:', window.marketAnalyzer ? window.marketAnalyzer.marketData() : 'N/A');
      console.log('API_CONFIG:', window.marketAnalyzer ? window.marketAnalyzer.API_CONFIG() : 'N/A');
      console.log('LocalStorage keys:', Object.keys(localStorage));
      console.log('==================');
      
      showDebugPopup();
    }
    
    // Ctrl+Shift+C для очистки кэша
    if (e.ctrlKey && e.shiftKey && e.key === 'C') {
      e.preventDefault();
      if (window.marketAnalyzer && window.marketAnalyzer.clearCache) {
        window.marketAnalyzer.clearCache();
        localStorage.clear();
        alert('Кэш и LocalStorage очищены!');
        location.reload();
      }
    }
  });
});

function showDebugPopup() {
  const info = document.createElement('div');
  info.style.cssText = `
    position: fixed; top: 20px; right: 20px; 
    background: var(--card-bg); color: white; 
    padding: 15px; border-radius: 8px; 
    border: 2px solid var(--accent-color);
    z-index: 9999; max-width: 300px;
    font-family: monospace; font-size: 12px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.5);
  `;
  
  const lavkaCount = window.marketAnalyzer ? Object.keys(window.marketAnalyzer.marketData()).length : 0;
  const itemCount = window.marketAnalyzer ? Object.keys(window.marketAnalyzer.itemsData()).length : 0;
  
  info.innerHTML = `
    <strong style="color: var(--accent-color);">Debug Info</strong><br>
    <hr style="border-color: var(--border-color); margin: 5px 0;">
    Лавок: ${lavkaCount}<br>
    Предметов: ${itemCount}<br>
    Текущий раздел: ${document.getElementById('section-title')?.textContent || 'N/A'}<br>
    Прокси: ${window.marketAnalyzer ? window.marketAnalyzer.API_CONFIG().PROXY_URL : 'N/A'}<br>
    Кэш названий: ${window.marketAnalyzer ? (window.marketAnalyzer.marketAnalyzer?.itemNameCache?.size || 'N/A') : 'N/A'}<br>
    <hr style="border-color: var(--border-color); margin: 5px 0;">
    <div style="display: flex; gap: 5px; margin-top: 10px;">
      <button onclick="window.marketAnalyzer?.refreshData()" 
              style="padding: 5px 10px; background: var(--accent-color); color: white; border: none; border-radius: 4px; cursor: pointer;">
        Обновить
      </button>
      <button onclick="this.parentNode.parentNode.remove()" 
              style="padding: 5px 10px; background: var(--secondary-color); color: white; border: none; border-radius: 4px; cursor: pointer;">
        Закрыть
      </button>
    </div>
  `;
  
  // Удаляем старую панель если есть
  const oldPanel = document.querySelector('[style*="position: fixed; top: 20px; right: 20px"]');
  if (oldPanel) oldPanel.remove();
  
  document.body.appendChild(info);
  
  // Автоматическое закрытие через 10 секунд
  setTimeout(() => {
    if (info.parentNode) info.remove();
  }, 10000);
}