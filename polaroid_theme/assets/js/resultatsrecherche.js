// reprendre le div de recherche
// afficher seulement si mots de recherche inscrits
function search() {
    const query = document.getElementById('searchInput').value.trim();
    const resultsContainer = document.querySelector('.search-results');

    if (query.length < 2) {
        resultsContainer.innerHTML = '';
        return;
    }

    fetch(searchAjax.ajaxurl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `action=handle_search&query=${encodeURIComponent(query)}`
    })
    .then(res => res.text())
    .then(html => {
        resultsContainer.innerHTML = html;
    });
}