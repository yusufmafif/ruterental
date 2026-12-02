<script>
	import SearchBar from './SearchBar.svelte';
	import { openSpecModal } from '#lib/store.svelte.js';

	const chips = ['0% biaya tersembunyi', 'Serah terima 15 menit', 'Darurat 24/7', 'All-Risk'];
</script>

<section class="hero">
	<div class="container">
		<div class="hero-panel">
			<div class="hero-copy">
				<div class="hero-badge">
					<span class="live-dot" aria-hidden="true"></span>
					<span>Tasikmalaya · Garut · Bandung</span>
				</div>

				<h1 class="hero-title">
					Sewa mobil rapi,<br />
					<span class="hero-title-muted">tanpa drama</span><span class="hero-title-dot">.</span>
				</h1>

				<p class="hero-desc">Lepas kunci atau dengan sopir. Kunci di tangan dalam 15 menit.</p>

				<div class="hero-actions">
					<a href="#armada" class="btn btn-accent btn-lg">Pilih Mobil</a>
					<a
						href="https://wa.me/628981299833"
						class="btn btn-ghost btn-lg"
						target="_blank"
						rel="noopener">Chat WhatsApp</a
					>
				</div>

				<ul class="hero-chips">
					{#each chips as chip (chip)}
						<li>{chip}</li>
					{/each}
				</ul>
			</div>

			<div class="hero-media">
				<div class="hero-stage-glow" aria-hidden="true"></div>
				<span class="hero-float-tag">Unit Unggulan · Bebas Ganjil-Genap</span>
				<img
					class="hero-cutout-img"
					src="/assets/hero-car.png"
					alt="Hyundai Ioniq 5 armada listrik RUTE Tasikmalaya"
					width="1300"
					height="720"
					fetchpriority="high"
					decoding="async"
				/>
				<div class="hero-ground-shadow" aria-hidden="true"></div>
				<div class="hero-float-price">
					<div>
						<span class="pill-kicker">Hyundai Ioniq 5 Signature</span>
						<strong>Rp 1.350.000<small>/hr</small></strong>
					</div>
					<button
						type="button"
						class="pill-cta-outline"
						onclick={() => openSpecModal('ioniq-5')}
						aria-label="Lihat detail Hyundai Ioniq 5">
						Lihat →
					</button>
				</div>
			</div>
		</div>

		<SearchBar />
	</div>
</section>
