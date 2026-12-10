<script setup lang="ts">
import { useHead } from '@unhead/vue';

const title = 'About - Octagon Tools';
const description = 'About Octagon Tools, a free collection of practical browser-based utilities from Octagon IT.';
const url = 'https://tools.octagonit.au/about';

useHead({
  title,
  link: [{ rel: 'canonical', href: url }],
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
  ],
});
</script>

<template>
  <div class="about-shell">
    <section class="about-card">
      <img class="about-mark" src="/octagon-mark.png" alt="">
      <div>
        <span class="eyebrow">Practical tools from Octagon IT</span>
        <h1>About Octagon Tools</h1>
        <p>Octagon Tools is a free collection of browser-based utilities for developers, system administrators and IT support teams.</p>
        <p>Most tools process data entirely in your browser. There is no account, advertising or analytics bundled into this deployment. Tools that perform public lookups make it clear when an external service is required.</p>
        <p>The service is based on the open-source <a href="https://github.com/CorentinTh/it-tools" target="_blank" rel="noopener">IT-Tools</a> project and the <a href="https://github.com/SteveTheKiller/killer-tools-site" target="_blank" rel="noopener">Killer Tools</a> fork, adapted and branded for <a href="https://octagonit.au" target="_blank" rel="noopener">Octagon IT</a>.</p>
      </div>
    </section>

    <section class="about-card about-secondary">
      <div>
        <h2>Need a hand?</h2>
        <p>For a problem with the service, email <a href="mailto:hello@octagonit.au">hello@octagonit.au</a>. For help with your business IT, visit the <a href="https://octagonit.au" target="_blank" rel="noopener">Octagon IT website</a>.</p>
        <p><a href="/privacy">Read the privacy policy</a> for details about local processing and external lookup services.</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-shell {
  width: min(920px, 100%);
  margin: 0 auto;
  padding: 32px 16px;
  display: grid;
  gap: 22px;
}

.about-card {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: 28px;
  padding: 32px;
  background: var(--kt-panel);
  border: 1px solid var(--kt-chrome-border);
  border-radius: 14px;
  box-shadow: 0 8px 26px rgba(23, 19, 68, 0.07);
}

.about-secondary {
  grid-template-columns: 1fr;
}

.about-mark {
  width: 96px;
  height: 96px;
}

.eyebrow {
  display: block;
  margin-bottom: 10px;
  color: var(--kt-accent);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

h1,
h2 {
  margin: 0 0 14px;
  color: var(--n-text-color);
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
}

h1 {
  font-size: clamp(1.8rem, 5vw, 2.8rem);
}

h2 {
  font-size: 1.4rem;
}

p {
  margin: 0 0 14px;
  color: var(--n-text-color-2);
  font-size: 1rem;
  line-height: 1.7;
}

p:last-child {
  margin-bottom: 0;
}

a {
  color: var(--kt-accent);
  font-weight: 600;
}

@media (max-width: 640px) {
  .about-card {
    grid-template-columns: 1fr;
    padding: 24px;
  }

  .about-mark {
    width: 72px;
    height: 72px;
  }
}
</style>
