<script>
	import Header from '#lib/Header.svelte';
	import Hero from '#lib/Hero.svelte';
	import FleetSection from '#lib/FleetSection.svelte';
	import ProcessSection from '#lib/ProcessSection.svelte';
	import TermsSection from '#lib/TermsSection.svelte';
	import SiteFooter from '#lib/SiteFooter.svelte';
	import SpecModal from '#lib/SpecModal.svelte';
	import BookingDrawer from '#lib/BookingDrawer.svelte';
	import { anyOverlayOpen, closeSpecModal, closeBookingDrawer } from '#lib/store.svelte.js';

	function handleKeydown(event) {
		if (event.key === 'Escape') {
			closeSpecModal();
			closeBookingDrawer();
		}
	}

	$effect(() => {
		document.body.style.overflow = anyOverlayOpen() ? 'hidden' : '';
		return () => {
			document.body.style.overflow = '';
		};
	});
</script>

<svelte:window onkeydown={handleKeydown} />

<a class="skip-link" href="#armada">Langsung ke pilihan mobil</a>

<Header />

<main>
	<Hero />
	<FleetSection />
	<ProcessSection />
	<TermsSection />
</main>

<SiteFooter />

<SpecModal />
<BookingDrawer />
