async function loadImages() {
  const type = document.getElementById('typeInput').value;

  let url = '/api/pokemon';
  if (type) url += `?type=${type}`;

  const res = await fetch(url);
  const data = await res.json();

  const gallery = document.getElementById('gallery');
  gallery.innerHTML = '';

  if (data.error) {
    gallery.innerHTML = data.error;
    return;
  }

  data.forEach(item => {
    const img = document.createElement('img');
    img.src = item.url;
    img.width = 100;

    const p = document.createElement('p');
    p.textContent = item.name;

    gallery.appendChild(p);
    gallery.appendChild(img);
  });
}