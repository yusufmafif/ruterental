<script>
	import {
		ui,
		rental,
		formatIDR,
		effectiveDailyRate,
		findCar,
		closeSpecModal,
		openBookingDrawer
	} from '#lib/store.svelte.js';

	const car = $derived(ui.specCarId ? findCar(ui.specCarId) : undefined);
	const effectiveDaily = $derived(car ? effectiveDailyRate(car) : 0);

	function book() {
		const id = ui.specCarId;
		closeSpecModal();
		openBookingDrawer(id);
	}
</script>

{#if car}
	<div
		class="modal-backdrop"
		id="specModal"
		role="presentation"
		aria-hidden="false"
		onclick={(e) => e.currentTarget.id === 'specModal' && closeSpecModal()}
	>
		<div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="specModalTitle">
			<button type="button" class="icon-close" onclick={closeSpecModal} aria-label="Tutup detail mobil">
				✕
			</button>

			<div class="spec-modal-grid">
				<div>
					<div class="spec-modal-img">
						<img src={car.image} alt={car.name} width="960" height="600" />
					</div>
					<div
						style="margin-top: 14px; display: flex; justify-content: space-between; align-items: baseline;"
					>
						<span style="font-size: 13px; color: var(--ink-muted); font-weight: 500;">
							{car.category} · {car.year}
						</span>
						<span
							style="font-family: var(--font-display); font-size: 19px; font-weight: 700;"
						>
							{formatIDR(effectiveDaily)}<small
								style="font-size: 12.5px; font-weight: 500; color: var(--ink-muted);">/hari</small
							>
						</span>
					</div>
				</div>

				<div>
					<h2
						id="specModalTitle"
						style="font-family: var(--font-display); margin: 0 0 6px; font-size: 25px; letter-spacing: -0.025em;"
					>
						{car.name}
					</h2>
					<p style="margin: 0; color: var(--ink-muted); font-size: 14.5px;">{car.tagline}</p>

					<div class="spec-list">
						<div class="spec-box"><span>Mesin / Baterai</span><strong>{car.engine}</strong></div>
						<div class="spec-box"><span>Transmisi</span><strong>{car.transmission}</strong></div>
						<div class="spec-box"><span>Kapasitas</span><strong>{car.seats} Penumpang</strong></div>
						<div class="spec-box"><span>Efisiensi / Jarak</span><strong>{car.fuel}</strong></div>
						<div class="spec-box"><span>Volume Bagasi</span><strong>{car.luggage}</strong></div>
						<div class="spec-box"><span>Pelat Nomor</span><strong>{car.plateType}</strong></div>
					</div>

					<h4
						style="font-size: 12.5px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--ink-muted); margin: 14px 0 8px;"
					>
						Kelengkapan Unit
					</h4>
					<ul
						style="margin: 0 0 18px; padding-left: 18px; font-size: 14px; display: grid; gap: 6px;"
					>
						{#each car.highlights as highlight (highlight)}
							<li>{highlight}</li>
						{/each}
					</ul>

					<button
						type="button"
						class="btn btn-accent"
						style="width: 100%;"
						onclick={book}
					>
						Lanjut Pesan Unit Ini ({rental.days} Hari) →
					</button>
				</div>
			</div>
		</div>
	</div>
{/if}
