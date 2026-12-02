<script>
	import CarCard from './CarCard.svelte';
	import { CATEGORIES } from '#lib/data.js';
	import { rental, serviceModeLabel, filteredFleet, categoryCount } from '#lib/store.svelte.js';

	const items = $derived(filteredFleet());
</script>

<section class="fleet-section" id="armada">
	<div class="container">
		<div class="section-header">
			<div>
				<span class="section-kicker">Pilihan Armada</span>
				<h2 class="section-title">Pilih mobil sesuai kebutuhan rute Anda</h2>
			</div>
			<p class="section-subtitle" id="durationSummary">
				Menampilkan tarif untuk <strong id="summaryDaysText">{rental.days} hari</strong> ·
				<strong id="summaryModeText">{serviceModeLabel()}</strong>.
			</p>
		</div>

		<div class="fleet-controls" role="region" aria-label="Filter dan pengurutan mobil">
			<div class="category-tabs" role="tablist" aria-label="Kategori mobil" id="categoryTabs">
				{#each CATEGORIES as cat (cat.key)}
					<button
						type="button"
						class="tab-btn"
						class:is-active={rental.category === cat.key}
						role="tab"
						aria-selected={rental.category === cat.key}
						onclick={() => (rental.category = cat.key)}
					>
						{cat.label} <span class="tab-count">{categoryCount(cat.key)}</span>
					</button>
				{/each}
			</div>

			<div class="right-controls">
				<div class="segmented-control" role="group" aria-label="Pilih mode layanan">
					<button
						type="button"
						class="seg-btn"
						class:is-active={rental.serviceMode === 'self'}
						aria-pressed={rental.serviceMode === 'self'}
						onclick={() => (rental.serviceMode = 'self')}
					>
						Lepas Kunci
					</button>
					<button
						type="button"
						class="seg-btn"
						class:is-active={rental.serviceMode === 'driver'}
						aria-pressed={rental.serviceMode === 'driver'}
						onclick={() => (rental.serviceMode = 'driver')}
					>
						+ Sopir
					</button>
				</div>

				<label class="sort-wrap">
					<span class="sr-only">Urutkan mobil</span>
					<select id="sortSelect" aria-label="Urutkan mobil" bind:value={rental.sortBy}>
						<option value="featured">Urutkan: Rekomendasi</option>
						<option value="price-asc">Harga: Terendah</option>
						<option value="price-desc">Harga: Tertinggi</option>
						<option value="seats-desc">Kapasitas Terbanyak</option>
					</select>
				</label>
			</div>
		</div>

		<div class="fleet-grid" id="fleetGrid" aria-live="polite">
			{#if items.length === 0}
				<p>Tidak ada unit pada kategori ini.</p>
			{:else}
				{#each items as car (car.id)}
					<CarCard {car} />
				{/each}
			{/if}
		</div>
	</div>
</section>
