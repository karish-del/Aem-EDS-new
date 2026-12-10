export default async function decorate(block) {
  // 1. Get the spreadsheet link authored inside the table
  const link = block.querySelector('a');
  const jsonUrl = link ? link.href : '/menu.json';

  // 2. Show a loading message while fetching data
  block.innerHTML = '<p class="menu-loading">Loading today’s menu...</p>';

  try {
    // 3. Fetch the JSON data from your published EDS sheet
    const response = await fetch(jsonUrl);
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

    const json = await response.json();
    const dishes = json.data || [];

    // 4. Create the grid container
    const grid = document.createElement('div');
    grid.className = 'menu-grid';

    // 5. Loop through each row in your spreadsheet and build a card
    dishes.forEach((dish) => {
      const card = document.createElement('article');
      card.className = 'menu-card';

      card.innerHTML = `
        ${dish.image ? `<img src="${dish.image}" alt="${dish.title || ''}" loading="lazy" />` : ''}
        <div class="menu-card-body">
          <div class="menu-card-header">
            <h3>${dish.title || ''}</h3>
            <span class="menu-price">${dish.price || ''}</span>
          </div>
          ${dish.category ? `<span class="menu-tag">${dish.category}</span>` : ''}
          <p>${dish.description || ''}</p>
        </div>
      `;

      grid.appendChild(card);
    });

    // 6. Replace the loading message with the finished menu cards
    block.replaceChildren(grid);
  } catch (error) {
    block.innerHTML = '<p class="menu-error">Menu items could not be loaded right now.</p>';
    console.error('Error loading menu-list block:', error);
  }
}
