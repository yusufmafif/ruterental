import { FLEET, LOCATION_FEES } from './data.js';

export const rental = $state({
	category: 'all',
	serviceMode: 'self',
	sortBy: 'featured',
	pickupLocation: 'Garasi Tasikmalaya (Gratis)',
	pickupDate: '',
	returnDate: '',
	days: 2,
	selectedCarId: null
});

export const ui = $state({
	mobileNavOpen: false,
	specCarId: null,
	drawerCarId: null,
	includeAllRisk: false,
	confirmed: null,
	copyState: ''
});

export const formatIDR = (amount) =>
	'Rp ' + new Intl.NumberFormat('id-ID').format(Math.round(amount));

export function toLocalISODate(date) {
	const offset = date.getTimezoneOffset();
	const local = new Date(date.getTime() - offset * 60000);
	return local.toISOString().split('T')[0];
}

export function calculateDays(startStr, endStr) {
	if (!startStr || !endStr) return 1;
	const start = new Date(startStr + 'T00:00:00');
	const end = new Date(endStr + 'T00:00:00');
	const diff = Math.round((end - start) / 86400000);
	return diff >= 1 ? diff : 1;
}

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
const plusThree = new Date(today);
plusThree.setDate(today.getDate() + 3);

export const minPickupDate = toLocalISODate(today);
rental.pickupDate = toLocalISODate(tomorrow);
rental.returnDate = toLocalISODate(plusThree);
rental.days = calculateDays(rental.pickupDate, rental.returnDate);

export function serviceModeLabel() {
	return rental.serviceMode === 'driver' ? 'Dengan Sopir (12 Jam/Hari)' : 'Lepas Kunci';
}

export function effectiveDailyRate(car) {
	return rental.serviceMode === 'driver' ? car.dailyRate + car.driverRate : car.dailyRate;
}

export function filteredFleet() {
	const list = rental.category === 'all' ? [...FLEET] : FLEET.filter((c) => c.category === rental.category);

	switch (rental.sortBy) {
		case 'price-asc':
			list.sort((a, b) => effectiveDailyRate(a) - effectiveDailyRate(b));
			break;
		case 'price-desc':
			list.sort((a, b) => effectiveDailyRate(b) - effectiveDailyRate(a));
			break;
		case 'seats-desc':
			list.sort((a, b) => b.seats - a.seats || a.dailyRate - b.dailyRate);
			break;
		default:
			break;
	}
	return list;
}

export function categoryCount(key) {
	return key === 'all' ? FLEET.length : FLEET.filter((c) => c.category === key).length;
}

export function findCar(id) {
	return FLEET.find((c) => c.id === id);
}

export function locationFee() {
	return LOCATION_FEES[rental.pickupLocation] || 0;
}

export function setPickupDate(value) {
	rental.pickupDate = value;
	if (rental.returnDate <= rental.pickupDate) {
		const next = new Date(rental.pickupDate + 'T00:00:00');
		next.setDate(next.getDate() + 1);
		rental.returnDate = toLocalISODate(next);
	}
	rental.days = calculateDays(rental.pickupDate, rental.returnDate);
}

export function setReturnDate(value) {
	rental.returnDate = value;
	rental.days = calculateDays(rental.pickupDate, rental.returnDate);
}

export function setServiceMode(mode) {
	rental.serviceMode = mode;
}

export function openSpecModal(carId) {
	ui.specCarId = carId;
}

export function closeSpecModal() {
	ui.specCarId = null;
}

export function openBookingDrawer(carId) {
	rental.selectedCarId = carId;
	ui.drawerCarId = carId;
	ui.includeAllRisk = false;
	ui.confirmed = null;
	ui.copyState = '';
}

export function closeBookingDrawer() {
	ui.drawerCarId = null;
	ui.confirmed = null;
}

export function anyOverlayOpen() {
	return Boolean(ui.specCarId || ui.drawerCarId);
}
