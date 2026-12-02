<script>
	import {
		ui,
		rental,
		formatIDR,
		findCar,
		locationFee,
		closeBookingDrawer
	} from '#lib/store.svelte.js';
	import { ALL_RISK_PER_DAY } from '#lib/data.js';

	const car = $derived(ui.drawerCarId ? findCar(ui.drawerCarId) : undefined);

	let custName = $state('');
	let custWa = $state('');
	let custNote = $state('');

	const unitSubtotal = $derived(car ? car.dailyRate * rental.days : 0);
	const driverSubtotal = $derived(
		car && rental.serviceMode === 'driver' ? car.driverRate * rental.days : 0
	);
	const insuranceFee = $derived(ui.includeAllRisk ? ALL_RISK_PER_DAY * rental.days : 0);
	const fee = $derived(locationFee());
	const grandTotal = $derived(unitSubtotal + driverSubtotal + fee + insuranceFee);

	function submitBooking(event) {
		event.preventDefault();
		if (!car) return;

		const code = 'RUTE-' + Math.floor(1000 + Math.random() * 9000);
		const summaryText = [
			`Halo RUTE Tasikmalaya, saya ingin konfirmasi sewa unit:`,
			`Kode: ${code}`,
			`Unit: ${car.name} (${car.year})`,
			`Jadwal: ${rental.pickupDate} s/d ${rental.returnDate} (${rental.days} hari)`,
			`Layanan: ${rental.serviceMode === 'driver' ? 'Dengan Sopir' : 'Lepas Kunci'}`,
			`Lokasi: ${rental.pickupLocation}`,
			`All-Risk: ${ui.includeAllRisk ? 'Ya' : 'Standar TLO'}`,
			`Estimasi Total: ${formatIDR(grandTotal)}`,
			`Nama: ${custName} (${custWa})`,
			custNote ? `Catatan: ${custNote}` : ''
		]
			.filter(Boolean)
			.join('\n');

		ui.confirmed = {
			code,
			name: custName,
			summaryText,
			waHref: `https://wa.me/628119004820?text=${encodeURIComponent(summaryText)}`
		};
	}

	async function copyBooking() {
		if (!ui.confirmed) return;
		try {
			await navigator.clipboard.writeText(ui.confirmed.summaryText);
			ui.copyState = 'Tersalin ke Clipboard ✓';
		} catch {
			ui.copyState = 'Gunakan tombol WhatsApp di atas';
		}
	}
</script>

{#if car}
	<div
		class="drawer-backdrop"
		id="bookingDrawer"
		role="presentation"
		aria-hidden="false"
		onclick={(e) => e.currentTarget.id === 'bookingDrawer' && closeBookingDrawer()}
	>
		<div class="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="drawerTitle">
			<div class="drawer-header">
				<div>
					<span class="drawer-kicker">Ringkasan Pemesanan</span>
					<h2 id="drawerTitle">Konfirmasi Unit</h2>
				</div>
				<button
					type="button"
					class="icon-close"
					onclick={closeBookingDrawer}
					aria-label="Tutup panel pemesanan">✕</button
				>
			</div>

			<div class="drawer-body" id="drawerBody">
				<div class="summary-card">
					<img src={car.image} alt={car.name} />
					<div>
						<span style="font-size: 12px; color: var(--ink-muted); display: block;">
							{car.category} · {car.year}
						</span>
						<strong style="font-family: var(--font-display); font-size: 16.5px;">{car.name}</strong>
						<div style="font-size: 12.5px; color: var(--ink-muted);">
							{rental.pickupDate} s/d {rental.returnDate} ({rental.days} hari)
						</div>
					</div>
				</div>

				<div class="breakdown-list">
					<div class="breakdown-row">
						<span>Sewa unit ({rental.days} hari × {formatIDR(car.dailyRate)})</span>
						<strong>{formatIDR(unitSubtotal)}</strong>
					</div>

					{#if rental.serviceMode === 'driver'}
						<div class="breakdown-row">
							<span>Jasa sopir 12 jam ({rental.days} hari × {formatIDR(car.driverRate)})</span>
							<strong>{formatIDR(driverSubtotal)}</strong>
						</div>
					{:else}
						<div class="breakdown-row">
							<span>Mode layanan</span>
							<strong>Lepas Kunci</strong>
						</div>
					{/if}

					<div class="breakdown-row">
						<span>Lokasi: {rental.pickupLocation.split('(')[0].trim()}</span>
						<strong>{fee === 0 ? 'Gratis' : formatIDR(fee)}</strong>
					</div>

					{#if ui.includeAllRisk}
						<div class="breakdown-row">
							<span>Proteksi All-Risk ({rental.days} hari)</span>
							<strong>{formatIDR(insuranceFee)}</strong>
						</div>
					{/if}

					<div class="breakdown-row total">
						<span>Estimasi Total</span>
						<span>{formatIDR(grandTotal)}</span>
					</div>
				</div>

				{#if ui.confirmed}
					<div class="confirmation-box">
						<span
							style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--green);"
						>
							Permintaan Reservasi Tercatat
						</span>
						<div class="booking-code">{ui.confirmed.code}</div>
						<p style="margin: 0 0 12px; font-size: 14px;">
							Terima kasih, <strong>{ui.confirmed.name}</strong>. Slot untuk <strong>{car.name}</strong>
							telah kami kunci sementara selama 30 menit.
						</p>
						<p style="margin: 0; font-size: 13px; color: var(--ink-muted);">
							Total estimasi: <strong>{formatIDR(grandTotal)}</strong> · Pembayaran dilakukan saat
							verifikasi dokumen atau serah terima unit.
						</p>
					</div>

					<div style="display: grid; gap: 10px; margin-top: 16px;">
						<a
							class="btn btn-primary"
							href={ui.confirmed.waHref}
							target="_blank"
							rel="noopener noreferrer"
						>
							Kirim Ringkasan ke WhatsApp Admin →
						</a>
						<button type="button" class="btn btn-outline" onclick={copyBooking}>
							{ui.copyState || 'Salin Detail Pemesanan'}
						</button>
					</div>
				{:else}
					<form class="form-stack" id="bookingConfirmForm" onsubmit={submitBooking}>
						<label class="checkbox-row">
							<input type="checkbox" bind:checked={ui.includeAllRisk} />
							<span>
								<strong>Tambah Proteksi All-Risk (+{formatIDR(ALL_RISK_PER_DAY)}/hari)</strong><br />
								<span style="color: var(--ink-muted);">
									Bebas risiko klaim lecet/tabrakan ringan (own-risk Rp 300rb saja).
								</span>
							</span>
						</label>

						<div class="form-field">
							<label for="custName">Nama Lengkap (sesuai KTP)</label>
							<input
								type="text"
								id="custName"
								required
								placeholder="Contoh: Dimas Pratama"
								bind:value={custName}
							/>
						</div>

						<div class="form-field">
							<label for="custWhatsapp">Nomor WhatsApp Aktif</label>
							<input
								type="tel"
								id="custWhatsapp"
								required
								placeholder="0812-xxxx-xxxx"
								bind:value={custWa}
							/>
						</div>

						<div class="form-field">
							<label for="custNote">Catatan Tambahan (Opsional)</label>
							<textarea
								id="custNote"
								rows="2"
								placeholder="Misal: Minta pelat ganjil, atau antar jam 08.00 WIB"
								bind:value={custNote}
							></textarea>
						</div>

						<button type="submit" class="btn btn-accent" style="margin-top: 4px;">
							Buat Reservasi Sekarang →
						</button>
					</form>
				{/if}
			</div>
		</div>
	</div>
{/if}
