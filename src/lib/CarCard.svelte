<script>
	import { ICONS } from '#lib/data.js';
	import { rental, formatIDR, effectiveDailyRate, openSpecModal, openBookingDrawer } from '#lib/store.svelte.js';

	let { car } = $props();

	const effectiveDaily = $derived(effectiveDailyRate(car));
	const totalEstimate = $derived(effectiveDaily * rental.days);
	const plateShort = $derived(car.plateType.split('·')[0].trim());
	const statusClass = $derived(car.statusTone === 'limited' ? 'badge-limited' : 'badge-available');
</script>

<article class="car-card">
	<div class="car-media">
		<img src={car.image} alt="{car.name} {car.year}" loading="lazy" width="960" height="600" />
		<div class="car-badges">
			<span class="badge {statusClass}"><span class="badge-dot"></span>{car.statusText}</span>
			<span class="badge">{car.category}</span>
		</div>
	</div>

	<div class="car-body">
		<div class="car-meta-row">
			<span>Tahun {car.year}</span>
			<span>{plateShort}</span>
		</div>
		<h3 class="car-title">{car.name}</h3>
		<p class="car-tagline">{car.tagline}</p>

		<div class="spec-pills">
			<span class="spec-pill">{@html ICONS.seat} {car.seats} Kursi</span>
			<span class="spec-pill">{@html ICONS.gear} {car.transmission}</span>
			<span class="spec-pill">{@html ICONS.fuel} {car.fuelShort}</span>
		</div>

		<div class="car-pricing">
			<div class="price-daily">
				{formatIDR(effectiveDaily)}<small>/hari</small>
			</div>
			<div class="price-total">
				Total {rental.days} hari
				<strong>{formatIDR(totalEstimate)}</strong>
			</div>
		</div>

		<div class="car-actions">
			<button type="button" class="btn btn-outline btn-sm" onclick={() => openSpecModal(car.id)}>
				Detail Spek
			</button>
			<button type="button" class="btn btn-primary btn-sm" onclick={() => openBookingDrawer(car.id)}>
				Pilih Unit →
			</button>
		</div>
	</div>
</article>
