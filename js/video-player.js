/**
 * Continue-watching tracking for the video modal in app.js.
 * Records the last played titles in localStorage; app.js still owns
 * opening/closing the modal itself.
 */
(function () {
    var STORAGE_KEY = 'netflix-clone-continue-watching';
    var MAX_ITEMS = 10;

    function load() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (e) {
            return [];
        }
    }

    function record(title) {
        if (!title) return;
        var items = load().filter(function (t) { return t !== title; });
        items.unshift(title);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, MAX_ITEMS)));
        } catch (e) { /* storage unavailable */ }
    }

    // app.js loads after this file and defines openVideoModal; wrap it
    // once the page is ready so plays get recorded without editing app.js.
    document.addEventListener('DOMContentLoaded', function () {
        if (typeof window.openVideoModal === 'function' && !window.openVideoModal._tracked) {
            var original = window.openVideoModal;
            window.openVideoModal = function (title) {
                record(title);
                return original(title);
            };
            window.openVideoModal._tracked = true;
        }
    });

    window.ContinueWatching = { list: load, record: record };
})();
