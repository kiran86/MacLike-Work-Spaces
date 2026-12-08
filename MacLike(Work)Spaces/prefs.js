import Adw from 'gi://Adw';
import Gio from 'gi://Gio';
import {ExtensionPreferences} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

export default class MacLikeWorkspacesPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const page = new Adw.PreferencesPage({
            title: 'General',
            icon_name: 'preferences-system-symbolic',
        });
        const group = new Adw.PreferencesGroup({
            title: 'Appearance',
        });
        const hidePanelRow = new Adw.SwitchRow({
            title: 'Hide panel on app workspaces',
            subtitle: 'Let maximized windows use the full screen height.',
        });

        this.getSettings().bind(
            'hide-panel',
            hidePanelRow,
            'active',
            Gio.SettingsBindFlags.DEFAULT
        );

        group.add(hidePanelRow);
        page.add(group);
        window.add(page);
    }
}
