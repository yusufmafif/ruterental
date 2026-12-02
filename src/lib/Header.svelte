<script>
	import { slide } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { ui } from '#lib/store.svelte.js';

	const navLinks = [
		{ href: '#armada', label: 'Pilihan Mobil' },
		{ href: '#cara-sewa', label: 'Cara Sewa' },
		{ href: '#ketentuan', label: 'Tarif & Syarat' },
		{ href: '#lokasi', label: 'Lokasi' }
	];

	function closeNav() {
		ui.mobileNavOpen = false;
	}
</script>

<header class="site-header" id="top">
	<div class="container header-inner">
		<a href="#top" class="brand" aria-label="RUTE Beranda">
			<span class="brand-mark">RUTE<span class="brand-dot">.</span></span>
			<span class="brand-sub">Tasikmalaya</span>
		</a>

		<nav class="main-nav" aria-label="Navigasi Utama">
			{#each navLinks as link (link.href)}
				<a href={link.href}>{link.label}</a>
			{/each}
		</nav>

		<div class="header-actions">
			<div class="status-pill" title="Status garasi hari ini">
				<span class="live-dot" aria-hidden="true"></span>
				<span>11 Unit Siap Hari Ini</span>
			</div>
			<a href="#armada" class="btn btn-primary btn-sm">Pilih Unit</a>
			<button
				type="button"
				class="mobile-menu-btn"
				aria-label="Buka menu"
				aria-expanded={ui.mobileNavOpen}
				onclick={() => (ui.mobileNavOpen = !ui.mobileNavOpen)}
			>
				<span></span>
				<span></span>
			</button>
		</div>
	</div>

	{#if ui.mobileNavOpen}
		<div
			class="mobile-nav"
			id="mobileNav"
			transition:slide={{ duration: 240, easing: cubicOut }}
		>
			{#each navLinks as link (link.href)}
				<a href={link.href} onclick={closeNav}>{link.label}</a>
			{/each}
		</div>
	{/if}
</header>
