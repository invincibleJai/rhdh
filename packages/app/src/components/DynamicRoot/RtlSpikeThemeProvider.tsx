/*
 * Copyright Red Hat, Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

/**
 * RTL assessment spike: when the active locale is {@link RTL_SPIKE_LOCALE}, applies
 * document `dir`/`lang`, MUI `theme.direction`, and Emotion `stylis-plugin-rtl`.
 * Not production-grade — see docs/rtl-readiness-assessment.md.
 */

import { PropsWithChildren, useEffect, useMemo, useState } from 'react';

import { appThemeApiRef, AppTheme, useApi, useApiHolder } from '@backstage/core-plugin-api';
import {
  AppLanguageApi,
  appLanguageApiRef,
} from '@backstage/core-plugin-api/alpha';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { createTheme, ThemeProvider, useTheme } from '@mui/material/styles';
import useObservable from 'react-use/esm/useObservable';
import rtlPlugin from 'stylis-plugin-rtl';

/** Locale that triggers RTL styling for the spike (add to `i18n.locales` to try it). */
export const RTL_SPIKE_LOCALE = 'ar';

function resolveTheme(
  themeId: string | undefined,
  shouldPreferDark: boolean,
  themes: AppTheme[],
): AppTheme | undefined {
  if (themeId !== undefined) {
    const selected = themes.find(t => t.id === themeId);
    if (selected) {
      return selected;
    }
  }
  if (shouldPreferDark) {
    const dark = themes.find(t => t.variant === 'dark');
    if (dark) {
      return dark;
    }
  }
  const light = themes.find(t => t.variant === 'light');
  if (light) {
    return light;
  }
  return themes[0];
}

function useShouldPreferDarkTheme(): boolean {
  const mediaQuery = useMemo(
    () => window.matchMedia('(prefers-color-scheme: dark)'),
    [],
  );
  const [shouldPreferDark, setPrefersDark] = useState(mediaQuery.matches);
  useEffect(() => {
    const listener = (event: MediaQueryListEvent) => {
      setPrefersDark(event.matches);
    };
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, [mediaQuery]);
  return shouldPreferDark;
}

function DirectionLayer({
  isRtl,
  children,
}: PropsWithChildren<{ isRtl: boolean }>) {
  const theme = useTheme();
  const directedTheme = useMemo(
    () =>
      createTheme({
        ...theme,
        direction: isRtl ? 'rtl' : 'ltr',
      }),
    [theme, isRtl],
  );
  return <ThemeProvider theme={directedTheme}>{children}</ThemeProvider>;
}

type ThemeComponent = AppTheme['Provider'];

function RtlSpikeShell({
  isRtl,
  language,
  Theme,
  children,
}: PropsWithChildren<{
  isRtl: boolean;
  language: string;
  Theme: ThemeComponent;
}>) {
  useEffect(() => {
    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', language);
  }, [isRtl, language]);

  const emotionCache = useMemo(
    () =>
      createCache({
        key: isRtl ? 'muirtl' : 'muiltr',
        prepend: true,
        stylisPlugins: isRtl ? [rtlPlugin] : [],
      }),
    [isRtl],
  );

  return (
    <CacheProvider key={isRtl ? 'rtl' : 'ltr'} value={emotionCache}>
      <Theme>
        <DirectionLayer isRtl={isRtl}>{children}</DirectionLayer>
      </Theme>
    </CacheProvider>
  );
}

function RtlSpikeShellWithLanguage({
  languageApi,
  Theme,
  children,
}: PropsWithChildren<{
  languageApi: AppLanguageApi;
  Theme: ThemeComponent;
}>) {
  const langState = useObservable(
    languageApi.language$(),
    languageApi.getLanguage(),
  );
  const language = langState?.language ?? 'en';
  const isRtl = language === RTL_SPIKE_LOCALE;

  return (
    <RtlSpikeShell isRtl={isRtl} language={language} Theme={Theme}>
      {children}
    </RtlSpikeShell>
  );
}

/**
 * Drop-in replacement for Backstage's internal AppThemeProvider that adds RTL spike behavior.
 *
 * During config load, Backstage wraps ThemeProvider in an ApiProvider that only exposes
 * {@link appThemeApiRef}; {@link appLanguageApiRef} is missing until the full app mounts.
 * We must not call `useApi(appLanguageApiRef)` here — use `useApiHolder().get` instead.
 */
export function RtlSpikeThemeProvider({ children }: PropsWithChildren) {
  const apiHolder = useApiHolder();
  const languageApi = apiHolder.get(appLanguageApiRef);

  const appThemeApi = useApi(appThemeApiRef);
  const themeId = useObservable(
    appThemeApi.activeThemeId$(),
    appThemeApi.getActiveThemeId(),
  );
  const shouldPreferDark = useShouldPreferDarkTheme();
  const appTheme = resolveTheme(
    themeId,
    shouldPreferDark,
    appThemeApi.getInstalledThemes(),
  );

  if (!appTheme) {
    throw new Error('App has no themes');
  }

  const Theme = appTheme.Provider;

  if (!languageApi) {
    return (
      <RtlSpikeShell isRtl={false} language="en" Theme={Theme}>
        {children}
      </RtlSpikeShell>
    );
  }

  return (
    <RtlSpikeShellWithLanguage languageApi={languageApi} Theme={Theme}>
      {children}
    </RtlSpikeShellWithLanguage>
  );
}
