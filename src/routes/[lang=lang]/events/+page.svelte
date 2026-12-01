<script>
	import { onMount } from 'svelte';
	import { t } from '$lib/translations';
	import { href, formatDate } from '$lib/i18n.js';

	let { data } = $props();

	// Prerendered with the build date; re-evaluated in the browser so old builds still sort correctly
	const isoToday = () => new Date().toISOString().slice(0, 10);
	let today = $state(isoToday());
	onMount(() => (today = isoToday()));

	const upcoming = $derived(data.events.filter((e) => e.date >= today).reverse());
	const past = $derived(data.events.filter((e) => e.date < today));
</script>

<svelte:head>
	<title>{$t('all.eventsTitle')} :: keferastrology.com</title>
	<meta name="description" content={$t('all.eventsMeta')} />
</svelte:head>

{#snippet eventList(/** @type {typeof data.events} */ items)}
	<ul class="event-list">
		{#each items as event (event.slug)}
			<li class="event-item subsection-panel">
				<time class="event-date" datetime={event.date}>
					{formatDate(event.date, data.lang)}{#if event.time}, {event.time}{/if}
				</time>
				<h3><a href={href(data.lang, `/events/${event.slug}`)}>{event.title}</a></h3>
				{#if event.place}
					<p class="event-place">{event.place}{#if event.address}, {event.address}{/if}</p>
				{/if}
				{#if event.perex}
					<p class="event-perex">{event.perex}</p>
				{/if}
			</li>
		{/each}
	</ul>
{/snippet}

<main class="page-shell events-page">
	<section class="section-panel glass-panel">
		<h1 class="page-title">{$t('all.eventsTitle')}</h1>
		<div class="divider"></div>

		<h2 class="section-title">{$t('all.eventsUpcoming')}</h2>
		{#if upcoming.length}
			{@render eventList(upcoming)}
		{:else}
			<p>{$t('all.eventsNoneUpcoming')}</p>
		{/if}

		{#if past.length}
			<h2 class="section-title past-title">{$t('all.eventsPast')}</h2>
			{@render eventList(past)}
		{/if}
	</section>
</main>

<style>
	.event-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.event-item {
		padding: 1.25rem 1.5rem;
		text-align: left;
	}

	.event-date {
		display: block;
		font-size: 0.875rem;
		font-weight: 600;
		color: #0a4bac;
	}

	.event-item h3 {
		font-size: 1.25rem;
		margin: 0.35rem 0;
		text-align: left;
	}

	.event-item h3 a {
		color: #212529;
		text-decoration: none;
	}

	.event-item h3 a:hover {
		color: #0d6efd;
		text-decoration: underline;
	}

	.event-place {
		margin: 0;
		font-size: 0.95rem;
		color: #6c757d;
	}

	.event-perex {
		margin: 0.5rem 0 0;
		color: #495057;
	}

	.past-title {
		margin-top: 2rem;
	}
</style>
