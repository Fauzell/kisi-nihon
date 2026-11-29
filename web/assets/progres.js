(() => {
  'use strict';

  const summary = document.getElementById('progress-summary');
  const groups = document.getElementById('progress-groups');
  const updated = document.getElementById('progress-updated');
  const error = document.getElementById('progress-error');

  const make = (tag, className, value) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (value !== undefined) el.textContent = value;
    return el;
  };

  const showError = () => {
    if (error) error.hidden = false;
    if (summary) summary.replaceChildren(make('p', 'progress-error', 'Ringkasan progres tidak dapat dimuat.'));
    if (groups) groups.replaceChildren(make('p', 'progress-error', 'Rincian pekerjaan tidak dapat dimuat.'));
  };

  const formatDate = value => {
    const parts = String(value || '').split('-').map(Number);
    if (parts.length !== 3 || parts.some(n => !Number.isFinite(n))) return value || 'Tidak diketahui';
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  const renderSummary = (data, jobs) => {
    if (!summary) return;

    const counts = {};
    Object.keys(data.status || {}).forEach(key => counts[key] = 0);
    jobs.forEach(job => {
      if (Object.prototype.hasOwnProperty.call(counts, job.status)) counts[job.status]++;
    });

    const fragment = document.createDocumentFragment();

    Object.entries(data.status || {}).forEach(([key, label]) => {
      const card = make('div', 'progress-stat');
      card.append(
        make('strong', '', String(counts[key] || 0)),
        make('span', '', label)
      );
      fragment.append(card);
    });

    const total = make('div', 'progress-stat');
    total.append(
      make('strong', '', String(jobs.length)),
      make('span', '', 'Total pekerjaan')
    );
    fragment.append(total);

    summary.replaceChildren(fragment);
  };

  const renderGroups = data => {
    if (!groups) return;

    const fragment = document.createDocumentFragment();

    (data.kelompok || []).forEach(group => {
      const section = make('section', 'progress-group');
      const heading = make('header', 'progress-group-head');
      heading.append(
        make('h2', '', group.nama || 'Tanpa nama'),
        make('p', '', group.deskripsi || '')
      );

      const list = make('div', 'progress-items');

      (group.pekerjaan || []).forEach(job => {
        const item = make('article', 'progress-item');
        const copy = make('div', 'progress-item-copy');
        copy.append(
          make('h3', '', job.nama || 'Pekerjaan tanpa nama'),
          make('p', '', job.catatan || '')
        );

        const status = make('span', 'progress-status', data.status?.[job.status] || job.status || 'Belum ditentukan');
        status.dataset.status = job.status || '';

        item.append(copy, status);
        list.append(item);
      });

      section.append(heading, list);
      fragment.append(section);
    });

    groups.replaceChildren(fragment);
  };

  const load = async () => {
    try {
      const response = await fetch('/data/progres.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error('HTTP ' + response.status);

      const data = await response.json();
      if (!data || !Array.isArray(data.kelompok)) throw new Error('Format data tidak valid');

      const jobs = data.kelompok.flatMap(group =>
        Array.isArray(group.pekerjaan) ? group.pekerjaan : []
      );

      renderSummary(data, jobs);
      renderGroups(data);

      if (updated) {
        updated.textContent = 'Terakhir diperbarui: ' + formatDate(data.diperbarui);
      }
    } catch (err) {
      console.error('Gagal memuat data progres:', err);
      showError();
    }
  };

  load();
})();
