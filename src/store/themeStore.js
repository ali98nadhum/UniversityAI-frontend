import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS, THEME_MODES } from '../utils/constants';

export const useThemeStore = create(
    persist(
        (set) => ({
            theme: THEME_MODES.DARK,

            // Toggle theme
            toggleTheme: () => {
                set((state) => ({
                    theme: state.theme === THEME_MODES.DARK ? THEME_MODES.LIGHT : THEME_MODES.DARK,
                }));
            },

            // Set specific theme
            setTheme: (theme) => {
                set({ theme });
            },

            // Initialize theme from system preference
            initializeTheme: () => {
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);

                if (!savedTheme) {
                    set({ theme: prefersDark ? THEME_MODES.DARK : THEME_MODES.LIGHT });
                }
            },
        }),
        {
            name: STORAGE_KEYS.THEME,
        }
    )
);
