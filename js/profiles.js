/**
 * Profile menu actions (Switch Profile / Account).
 * The chosen profile name is kept in localStorage so it survives reloads.
 */
(function () {
    var STORAGE_KEY = 'netflix-clone-profile';

    function currentProfile() {
        try {
            return localStorage.getItem(STORAGE_KEY) || 'Guest';
        } catch (e) {
            return 'Guest';
        }
    }

    function setProfile(name) {
        try {
            localStorage.setItem(STORAGE_KEY, name);
        } catch (e) { /* private mode: profile just won't persist */ }
        var avatar = document.getElementById('nav-avatar');
        if (avatar) avatar.title = 'Profile: ' + name;
    }

    document.addEventListener('DOMContentLoaded', function () {
        setProfile(currentProfile());

        var switchLink = document.getElementById('switch-profile');
        if (switchLink) {
            switchLink.addEventListener('click', function (e) {
                e.preventDefault();
                var name = window.prompt('Profile name', currentProfile());
                if (name && name.trim()) setProfile(name.trim());
            });
        }

        var accountLink = document.getElementById('account-settings');
        if (accountLink) {
            accountLink.addEventListener('click', function (e) {
                e.preventDefault();
                var user = (typeof auth !== 'undefined' && auth.currentUser)
                    ? auth.currentUser.email
                    : 'not signed in';
                window.alert('Profile: ' + currentProfile() + '\nAccount: ' + user);
            });
        }
    });

    window.ProfileMenu = { current: currentProfile, set: setProfile };
})();
