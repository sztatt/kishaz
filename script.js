document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const form = document.querySelector("#bookingForm");
  if (!form) {
    return;
  }

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const toDateInput = (date) => date.toISOString().slice(0, 10);
  const checkin = form.elements.checkin;
  const checkout = form.elements.checkout;

  checkin.min = toDateInput(today);
  checkout.min = toDateInput(tomorrow);

  checkin.addEventListener("change", () => {
    if (!checkin.value) {
      return;
    }

    const nextDay = new Date(checkin.value);
    nextDay.setDate(nextDay.getDate() + 1);
    checkout.min = toDateInput(nextDay);

    if (!checkout.value || checkout.value <= checkin.value) {
      checkout.value = toDateInput(nextDay);
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const params = new URLSearchParams({
      q: "Kis-Ház Vendégház Agárd",
      checkin: form.elements.checkin.value,
      checkout: form.elements.checkout.value,
      adults: form.elements.adults.value,
      children: form.elements.children.value || "0"
    });

    window.location.href = `https://szallas.hu/kereses?${params.toString()}`;
  });
});
