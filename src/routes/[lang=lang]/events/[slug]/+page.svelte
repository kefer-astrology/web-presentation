<script>
	import { asset } from '$app/paths';
	import { t } from '$lib/translations';
	import { href, formatDate } from '$lib/i18n.js';

	let { data } = $props();
	const event = $derived(data.event.metadata);
	const Body = $derived(data.event.component);
</script>

<svelte:head>
	<title>{event.title} :: keferastrology.com</title>
	<meta name="description" content={event.perex} />
</svelte:head>

<main class="page-shell event-page">
	<section class="section-panel glass-panel">
		<header class="event-header">
			<h1 class="page-title">{event.title}</h1>
			<div class="divider"></div>
			<dl class="event-facts">
				<dt>📅</dt>
				<dd>
					<time datetime={event.date}>{formatDate(event.date, data.lang)}</time>{#if event.time}, {event.time}{/if}
				</dd>
				{#if event.place || event.address}
					<dt>📍</dt>
					<dd>{[event.place, event.address].filter(Boolean).join(', ')}</dd>
				{/if}
				{#if event.link}
					<dt>🔗</dt>
					<dd><a href={event.link} target="_blank" rel="noopener noreferrer">{event.link}</a></dd>
				{/if}
			</dl>
		</header>

		{#if data.event.lang !== data.lang}
			<p class="content-fallback">{$t('all.contentFallback')}</p>
		{/if}

		{#if event.image}
			<div class="event-image subsection-panel">
				<img src={asset(event.image)} alt="" />
			</div>
		{/if}

		<div class="event-body" lang={data.event.lang}>
			<Body />
		</div>

		<p class="event-back">
			<a href={href(data.lang, '/events')}>← {$t('all.eventsBack')}</a>
		</p>
	</section>
</main>

<style>
	.event-header {
		margin-bottom: 1.5rem;
	}

	.event-facts {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.35rem 0.75rem;
		margin: 0;
		text-align: left;
	}

	.event-facts dd {
		margin: 0;
	}

	.event-image {
		overflow: hidden;
		margin-bottom: 1.5rem;
	}

	.event-image img {
		width: 100%;
		height: auto;
		display: block;
	}

	.event-body {
		line-height: 1.7;
		text-align: left;
	}

	.event-body :global(p) {
		margin: 0 0 1rem 0;
	}

	.event-back {
		margin-top: 2.5rem;
		padding-top: 1.5rem;
		border-top: 1px solid rgba(33, 37, 41, 0.12);
	}
</style>
