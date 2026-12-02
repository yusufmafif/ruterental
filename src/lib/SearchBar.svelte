<script>
	import { LOCATION_FEES } from '#lib/data.js';
	import { rental, setPickupDate, setReturnDate, minPickupDate } from '#lib/store.svelte.js';

	function handleSubmit(event) {
		event.preventDefault();
		document.getElementById('armada')?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<form class="search-bar" id="quickSearchForm" aria-label="Kalkulator jadwal dan harga sewa" onsubmit={handleSubmit}>
	<div class="sb-field">
		<label for="pickupLocation">Lokasi Ambil / Antar</label>
		<select id="pickupLocation" name="location" bind:value={rental.pickupLocation}>
			{#each Object.keys(LOCATION_FEES) as location (location)}
				<option value={location}>{location}</option>
			{/each}
		</select>
	</div>

	<div class="sb-sep" aria-hidden="true"></div>

	<div class="sb-field">
		<label for="pickupDate">Tanggal Ambil</label>
		<input
			type="date"
			id="pickupDate"
			name="pickupDate"
			required
			min={minPickupDate}
			value={rental.pickupDate}
			onchange={(e) => setPickupDate(e.currentTarget.value)}
		/>
	</div>

	<div class="sb-sep" aria-hidden="true"></div>

	<div class="sb-field">
		<label for="returnDate">Tanggal Kembali</label>
		<input
			type="date"
			id="returnDate"
			name="returnDate"
			required
			min={rental.pickupDate}
			value={rental.returnDate}
			onchange={(e) => setReturnDate(e.currentTarget.value)}
		/>
	</div>

	<div class="sb-sep" aria-hidden="true"></div>

	<div class="sb-field">
		<label for="heroServiceMode">Mode Layanan</label>
		<select id="heroServiceMode" name="serviceMode" bind:value={rental.serviceMode}>
			<option value="self">Lepas Kunci</option>
			<option value="driver">+ Sopir (12 Jam/Hari)</option>
		</select>
	</div>

	<button type="submit" class="btn btn-accent sb-submit">Hitung Tarif</button>
</form>
