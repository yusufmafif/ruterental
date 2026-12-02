<script>
	const steps = [
		{
			num: '01',
			title: 'Kirim KTP & SIM A',
			body: 'Untuk lepas kunci, cukup foto e-KTP, SIM A aktif, dan bukti domisili/pekerjaan via WhatsApp. Proses verifikasi maksimal 15 menit.',
			foot: 'Verifikasi digital · 15 menit'
		},
		{
			num: '02',
			title: 'Cek Fisik & BBM Bersama',
			body: 'Unit tiba dalam keadaan bersih, kabin bebas bau rokok, dan tangki penuh. Staf kami mendokumentasikan kondisi awal bodi bersama Anda.',
			foot: 'Ambil di Tasikmalaya atau antar lokasi'
		},
		{
			num: '03',
			title: 'Jalan & Kembalikan Mudah',
			body: 'E-Toll starter tersedia di dasbor. Saat pengembalian, cukup isi BBM sesuai posisi awal atau bayar selisihnya sesuai struk.',
			foot: 'Dukungan darurat 24 jam'
		}
	];
</script>

<section class="process-section" id="cara-sewa">
	<div class="container">
		<div class="section-header">
			<div>
				<span class="section-kicker">Alur Serah Terima</span>
				<h2 class="section-title">Tiga langkah ringkas tanpa antre loket</h2>
			</div>
			<p class="section-subtitle">
				Verifikasi selesai sebelum mobil keluar dari garasi sehingga Anda langsung bisa jalan.
			</p>
		</div>

		<div class="steps-grid">
			{#each steps as step (step.num)}
				<article class="step-card">
					<span class="step-num">{step.num}</span>
					<h3>{step.title}</h3>
					<p>{step.body}</p>
					<span class="step-foot">{step.foot}</span>
				</article>
			{/each}
		</div>
	</div>
</section>
