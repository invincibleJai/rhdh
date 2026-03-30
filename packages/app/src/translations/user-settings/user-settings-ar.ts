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

import { createTranslationMessages } from '@backstage/core-plugin-api/alpha';
import { userSettingsTranslationRef } from '@backstage/plugin-user-settings/alpha';

export default createTranslationMessages({
  ref: userSettingsTranslationRef,
  full: false,
  messages: {
    sidebarTitle: 'الإعدادات',
    'languageToggle.title': 'اللغة',
    'languageToggle.description': 'تغيير اللغة',
    'languageToggle.select': 'اختر اللغة {{language}}',
    'themeToggle.title': 'السمة',
    'themeToggle.description': 'تغيير وضع السمة',
    'themeToggle.select': 'اختر السمة {{theme}}',
    'themeToggle.selectAuto': 'اختيار السمة التلقائية',
    'themeToggle.names.light': 'فاتح',
    'themeToggle.names.dark': 'داكن',
    'themeToggle.names.auto': 'تلقائي',
    'signOutMenu.title': 'تسجيل الخروج',
    'signOutMenu.moreIconTitle': 'المزيد',
    'pinToggle.title': 'تثبيت الشريط الجانبي',
    'pinToggle.description': 'منع طيّ الشريط الجانبي',
    'pinToggle.switchTitles.unpin': 'إلغاء تثبيت الشريط الجانبي',
    'pinToggle.switchTitles.pin': 'تثبيت الشريط الجانبي',
    'pinToggle.ariaLabelTitle': 'مفتاح تثبيت الشريط الجانبي',
    'identityCard.title': 'هوية Backstage',
    'identityCard.noIdentityTitle': 'لا توجد هوية Backstage',
    'identityCard.userEntity': 'كيان المستخدم',
    'identityCard.ownershipEntities': 'الكيانات المملوكة',
    'defaultProviderSettings.description':
      'يوفّر المصادقة لواجهات {{provider}} API والهُويات',
    'emptyProviders.title': 'لا مزوّدي مصادقة',
    'emptyProviders.description':
      'يمكنك إضافة مزوّدي مصادقة إلى Backstage لتسجيل الدخول باستخدامهم.',
    'emptyProviders.action.title':
      'افتح app-config.yaml وطبّق التغييرات كما يلي:',
    'emptyProviders.action.readMoreButtonTitle': 'اعرف المزيد',
    'providerSettingsItem.title.signIn': 'تسجيل الدخول إلى {{title}}',
    'providerSettingsItem.title.signOut': 'تسجيل الخروج من {{title}}',
    'providerSettingsItem.buttonTitle.signIn': 'تسجيل الدخول',
    'providerSettingsItem.buttonTitle.signOut': 'تسجيل الخروج',
    'authProviders.title': 'المزوّدون المتاحون',
    'defaultSettingsPage.tabsTitle.general': 'عام',
    'defaultSettingsPage.tabsTitle.authProviders': 'مزوّدو المصادقة',
    'defaultSettingsPage.tabsTitle.featureFlags': 'ميزات تجريبية',
    'featureFlags.title': 'الميزات التجريبية',
    'featureFlags.description':
      'يُرجى تحديث الصفحة عند تفعيل أو إلغاء تفعيل الميزات التجريبية.',
    'featureFlags.emptyFlags.title': 'لا ميزات تجريبية',
    'featureFlags.emptyFlags.description':
      'تسمح الميزات التجريبية للإضافات بتسجيل وظائف في Backstage ليقبلها المستخدمون. يمكن استخدامها لتجزئة المنطق في الكود لاختبارات A/B اليدوية وغيرها.',
    'featureFlags.emptyFlags.action.title':
      'مثال على إضافة ميزة تجريبية موضّح أدناه:',
    'featureFlags.emptyFlags.action.readMoreButtonTitle': 'اعرف المزيد',
    'featureFlags.filterTitle': 'عامل التصفية',
    'featureFlags.clearFilter': 'مسح عامل التصفية',
    'featureFlags.flagItem.title.disable': 'تعطيل',
    'featureFlags.flagItem.title.enable': 'تفعيل',
    'featureFlags.flagItem.subtitle.registeredInApplication':
      'مسجّل في التطبيق',
    'featureFlags.flagItem.subtitle.registeredInPlugin':
      'مسجّل في الإضافة {{pluginId}}',
    'settingsLayout.title': 'الإعدادات',
    'profileCard.title': 'الملف الشخصي',
    'appearanceCard.title': 'المظهر',
  },
});
