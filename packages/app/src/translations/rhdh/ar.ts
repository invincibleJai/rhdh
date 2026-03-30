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

import { rhdhTranslationRef } from './ref';

const rhdhTranslationAr = createTranslationMessages({
  ref: rhdhTranslationRef,
  messages: {
    'menuItem.home': 'الرئيسية',
    'menuItem.myGroup_one': 'مجموعتي',
    'menuItem.myGroup_other': 'مجموعاتي',
    'menuItem.catalog': 'الكتالوج',
    'menuItem.apis': 'واجهات API',
    'menuItem.learningPaths': 'مسارات التعلّم',
    'menuItem.selfService': 'الخدمة الذاتية',
    'menuItem.userSettings': 'إعدادات المستخدم',
    'menuItem.administration': 'الإدارة',
    'menuItem.extensions': 'الامتدادات',
    'menuItem.clusters': 'المجموعات',
    'menuItem.rbac': 'RBAC',
    'menuItem.bulkImport': 'الاستيراد الجماعي',
    'menuItem.docs': 'المستندات',
    'menuItem.lighthouse': 'Lighthouse',
    'menuItem.techRadar': 'رادار التقنيات',
    'menuItem.orchestrator': 'المنسّق',
    'menuItem.adoptionInsights': 'رؤى التبنّي',
    'sidebar.menu': 'القائمة',
    'sidebar.home': 'الرئيسية',
    'sidebar.homeLogo': 'شعار الصفحة الرئيسية',
    'signIn.page.title': 'اختر طريقة تسجيل الدخول',
    'signIn.providers.auth0.title': 'Auth0',
    'signIn.providers.auth0.message': 'تسجيل الدخول باستخدام Auth0',
    'signIn.providers.atlassian.title': 'Atlassian',
    'signIn.providers.atlassian.message': 'تسجيل الدخول باستخدام Atlassian',
    'signIn.providers.microsoft.title': 'Microsoft',
    'signIn.providers.microsoft.message': 'تسجيل الدخول باستخدام Microsoft',
    'signIn.providers.bitbucket.title': 'Bitbucket',
    'signIn.providers.bitbucket.message': 'تسجيل الدخول باستخدام Bitbucket',
    'signIn.providers.bitbucketServer.title': 'Bitbucket Server',
    'signIn.providers.bitbucketServer.message':
      'تسجيل الدخول باستخدام Bitbucket Server',
    'signIn.providers.github.title': 'GitHub',
    'signIn.providers.github.message': 'تسجيل الدخول باستخدام GitHub',
    'signIn.providers.gitlab.title': 'GitLab',
    'signIn.providers.gitlab.message': 'تسجيل الدخول باستخدام GitLab',
    'signIn.providers.google.title': 'Google',
    'signIn.providers.google.message': 'تسجيل الدخول باستخدام Google',
    'signIn.providers.oidc.title': 'OIDC',
    'signIn.providers.oidc.message': 'تسجيل الدخول باستخدام OIDC',
    'signIn.providers.okta.title': 'Okta',
    'signIn.providers.okta.message': 'تسجيل الدخول باستخدام Okta',
    'signIn.providers.onelogin.title': 'OneLogin',
    'signIn.providers.onelogin.message': 'تسجيل الدخول باستخدام OneLogin',
    'signIn.providers.saml.title': 'SAML',
    'signIn.providers.saml.message': 'تسجيل الدخول باستخدام SAML',
    'catalog.entityPage.overview.title': 'نظرة عامة',
    'catalog.entityPage.topology.title': 'الطوبولوجيا',
    'catalog.entityPage.issues.title': 'المشكلات',
    'catalog.entityPage.pullRequests.title': 'طلبات الدمج/السحب',
    'catalog.entityPage.ci.title': 'التكامل المستمر',
    'catalog.entityPage.cd.title': 'النشر المستمر',
    'catalog.entityPage.kubernetes.title': 'Kubernetes',
    'catalog.entityPage.imageRegistry.title': 'سجل الصور',
    'catalog.entityPage.monitoring.title': 'المراقبة',
    'catalog.entityPage.lighthouse.title': 'Lighthouse',
    'catalog.entityPage.api.title': 'واجهة برمجة التطبيقات',
    'catalog.entityPage.dependencies.title': 'التبعيات',
    'catalog.entityPage.docs.title': 'المستندات',
    'catalog.entityPage.definition.title': 'التعريف',
    'catalog.entityPage.diagram.title': 'مخطط النظام',
    'catalog.entityPage.workflows.title': 'سير العمل',
    'app.search.title': 'بحث',
    'app.search.resultType': 'نوع النتيجة',
    'app.search.softwareCatalog': 'كتالوج البرمجيات',
    'app.search.filters.kind': 'النوع',
    'app.search.filters.lifecycle': 'دورة الحياة',
    'app.search.filters.component': 'المكوّن',
    'app.search.filters.template': 'القالب',
    'app.search.filters.experimental': 'تجريبي',
    'app.search.filters.production': 'إنتاج',
    'app.learningPaths.title': 'مسارات التعلّم',
    'app.learningPaths.error.title': 'تعذّر جلب البيانات.',
    'app.learningPaths.error.unknownError': 'خطأ غير معروف',
    'app.userSettings.infoCard.title': 'بيانات RHDH الوصفية',
    'app.userSettings.infoCard.metadataCopied':
      'تم نسخ البيانات الوصفية إلى الحافظة',
    'app.userSettings.infoCard.copyMetadata':
      'نسخ البيانات الوصفية إلى الحافظة',
    'app.userSettings.infoCard.showLess': 'عرض أقل',
    'app.userSettings.infoCard.showMore': 'عرض المزيد',
    'app.errors.contactSupport': 'الاتصال بالدعم',
    'app.errors.goBack': 'رجوع',
    'app.errors.notFound.message': 'لم نتمكّن من العثور على تلك الصفحة',
    'app.errors.notFound.additionalInfo':
      'قد تكون الصفحة التي تبحث عنها قد أزيلت أو تغيّر اسمها أو أنها غير متاحة مؤقتًا.',
    'app.table.createdAt': 'تاريخ الإنشاء',
  },
});

export default rhdhTranslationAr;
