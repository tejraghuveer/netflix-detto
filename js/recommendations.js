/**
 * "My List" + recommendations helpers, backed by localStorage.
 * app.js renders the category rows; this adds a My List row on top
 * when the user has saved titles (toggle with the M key on a card,
 * or call MyList.toggle(title) from the console / info modal).
 */
(function () {
    var STORAGE_KEY = 'netflix-clone-my-list';

    function load() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (e) {
            return [];
        }
    }

    function save(list) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        } catch (e) { /* storage unavailable */ }
    }

    function allMovies() {
        return (typeof movieCategories !== 'undefined')
            ? movieCategories.flatMap(function (c) { return c.movies; })
            : [];
    }

    function renderMyList() {
        var host = document.getElementById('my-list-row');
        if (!host || typeof createMovieRow !== 'function') return;
        var titles = load();
        var movies = allMovies().filter(function (m) { return titles.indexOf(m.title) !== -1; });
        host.innerHTML = '';
        if (movies.length) {
            host.appendChild(createMovieRow({ id: 'my-list', title: 'My List', movies: movies }));
        }
    }

    window.MyList = {
        list: load,
        toggle: function (title) {
            var list = load();
            var i = list.indexOf(title);
            if (i === -1) list.push(title); else list.splice(i, 1);
            save(list);
            renderMyList();
            return list;
        },
        render: renderMyList
    };
})();
