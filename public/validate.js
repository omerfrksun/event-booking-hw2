function setError(input, message) {
  const row = input.closest(".form-row") || input.parentElement;
  const small = row ? row.querySelector(".error") : null;
  if (small) small.textContent = message || "";
  input.classList.toggle("input-error", Boolean(message));
}

function validateEventForm(form) {
  let ok = true;

  const title = form.querySelector('input[name="title"]');
  const venue = form.querySelector('input[name="venue"]');
  const capacity = form.querySelector('input[name="capacity"]');
  const start = form.querySelector('input[name="start_time"]');
  const end = form.querySelector('input[name="end_time"]');

  [title, venue, capacity, start, end].forEach(i => i && setError(i, ""));

  if (!title.value.trim()) { setError(title, "Title is required."); ok = false; }
  if (!venue.value.trim()) { setError(venue, "Venue is required."); ok = false; }

  const cap = Number(capacity.value);
  if (!Number.isFinite(cap) || cap < 1 || cap > 100000) {
    setError(capacity, "Capacity must be between 1 and 100000.");
    ok = false;
  }

  if (start.value && end.value) {
    const s = new Date(start.value);
    const e = new Date(end.value);
    if (isNaN(s) || isNaN(e)) {
      setError(end, "Invalid date/time.");
      ok = false;
    } else if (s >= e) {
      setError(end, "End time must be after start time.");
      ok = false;
    }
  }

  return ok;
}
