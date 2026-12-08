<script setup lang="ts">
import { useHead } from '@unhead/vue';

const { t } = useI18n();

const privacyTitle = computed(() => t('metadata.privacyTitle'));
const privacyDescription = computed(() => t('metadata.privacyDescription'));
const privacyUrl = 'https://tools.octagonit.au/privacy';
useHead({
  title: privacyTitle,
  link: [
    { rel: 'canonical', href: privacyUrl },
  ],
  meta: [
    { name: 'description', content: privacyDescription },
    { property: 'og:title', content: privacyTitle },
    { property: 'og:description', content: privacyDescription },
    { property: 'og:url', content: privacyUrl },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:title', content: privacyTitle },
    { name: 'twitter:description', content: privacyDescription },
  ],
});
</script>

<template>
  <div mx-auto mt-50px max-w-600px px-4>
    <h1 mb-4 text-2xl font-bold>
      {{ t('pages.privacy.heading') }}
    </h1>
    <p mb-2 op-70>
      {{ t('pages.privacy.lastUpdated') }}
    </p>

    <h2 mb-2 mt-6 text-lg font-bold>
      {{ t('pages.privacy.overviewHeading') }}
    </h2>
    <p mb-4>
      Octagon Tools (<a href="https://tools.octagonit.au" style="color: var(--kt-accent); text-decoration: none;">tools.octagonit.au</a>) is a free collection of browser-based utilities. This policy explains how the service handles your data.
    </p>

    <h2 mb-2 mt-6 text-lg font-bold>
      {{ t('pages.privacy.dataCollectionHeading') }}
    </h2>
    <p mb-4>
      Most tools process data entirely in your browser. Data you enter is not sent to Octagon IT by this application. Tools that explicitly query an external service, such as public lookup or DNS services, send the relevant query to that service to return a result.
    </p>

    <h2 mb-2 mt-6 text-lg font-bold>
      {{ t('pages.privacy.cookiesHeading') }}
    </h2>
    <p mb-4>
      {{ t('pages.privacy.cookiesBody') }}
    </p>

    <h2 mb-2 mt-6 text-lg font-bold>
      {{ t('pages.privacy.analyticsHeading') }}
    </h2>
    <p mb-4>
      This deployment does not include analytics or advertising trackers.
    </p>

    <h2 mb-2 mt-6 text-lg font-bold>
      {{ t('pages.privacy.thirdPartyHeading') }}
    </h2>
    <p mb-4>
      {{ t('pages.privacy.thirdPartyBody') }}
    </p>

    <h2 mb-2 mt-6 text-lg font-bold>
      {{ t('pages.privacy.contactHeading') }}
    </h2>
    <p mb-8>
      If you have questions about this privacy policy, contact <a href="mailto:hello@octagonit.au" style="color: var(--kt-accent); text-decoration: none;">hello@octagonit.au</a>.
    </p>
  </div>
</template>
