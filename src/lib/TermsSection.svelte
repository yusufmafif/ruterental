<script>
	const included = [
		'Pajak kendaraan & STNK aktif',
		'Asuransi dasar TLO & pihak ketiga',
		'Servis berkala & ban cadangan siap pakai',
		'Saldo awal E-Toll Rp 50.000 di dasbor',
		'Unit pengganti jika ada kendala teknis'
	];

	const excluded = [
		'BBM atau pengisian daya listrik selama sewa',
		'Biaya tol, parkir, dan tiket masuk area',
		'Overtime Rp 50rb–Rp 100rb/jam sesuai kelas',
		'Pemakaian luar Jawa Barat (+Rp 150rb/hari)'
	];

	const faqs = [
		{
			q: 'Apakah perlu uang deposit untuk lepas kunci?',
			a: 'Untuk penyewa baru, deposit jaminan Rp 1.000.000 (atau Rp 1.500.000 untuk kelas EV/SUV) ditransfer saat serah terima dan dikembalikan penuh maksimal 2 jam setelah unit kembali. Penyewa berulang bebas deposit.',
			open: true
		},
		{
			q: 'Bagaimana jika ingin perpanjang sewa mendadak?',
			a: 'Kabari admin minimal 6 jam sebelum jadwal kembali. Selama unit belum dipesan penyewa lain, perpanjangan dihitung sesuai tarif harian normal.'
		},
		{
			q: 'Apakah bisa antar sampai ke Garut atau Bandung?',
			a: 'Bisa. Pengantaran dari garasi Tasikmalaya ke dalam kota Tasikmalaya gratis, ke Garut dikenakan Rp 75.000, dan ke Bandung Rp 150.000. Jadwal penjemputan dikonfirmasi admin minimal 6 jam sebelumnya.'
		},
		{
			q: 'Berapa tarif tambahan jika memakai jasa sopir?',
			a: 'Jasa sopir dalam kota Rp 250.000 per hari untuk durasi 12 jam (sudah termasuk uang makan sopir). Lembur sopir di atas 12 jam dikenakan Rp 35.000/jam.'
		}
	];
</script>

<section class="terms-section" id="ketentuan">
	<div class="container terms-grid">
		<div>
			<span class="section-kicker">Tarif & Ketentuan</span>
			<h2 class="section-title">Semua syarat ditulis jelas dari awal</h2>
			<p class="terms-lead">
				Tidak ada biaya administrasi mendadak atau denda tersembunyi. Berikut rincian yang sudah
				termasuk dan yang ditanggung penyewa.
			</p>

			<div class="checklist-grid">
				<div class="check-card">
					<h4>Sudah Termasuk Tarif</h4>
					<ul>
						{#each included as item (item)}
							<li>{item}</li>
						{/each}
					</ul>
				</div>

				<div class="check-card check-card-subtle">
					<h4>Ditanggung Penyewa</h4>
					<ul>
						{#each excluded as item (item)}
							<li>{item}</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>

		<div class="faq-card">
			<h3>Pertanyaan Umum</h3>

			{#each faqs as faq (faq.q)}
				<details class="faq-item" open={faq.open}>
					<summary>{faq.q}</summary>
					<p>{faq.a}</p>
				</details>
			{/each}
		</div>
	</div>
</section>
