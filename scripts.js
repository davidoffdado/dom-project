const container = document.getElementById('container');
const button = document.getElementById('new-grid');

// Function to create the grid
function createGrid(size) {
  // Clear any existing squares
  container.innerHTML = '';

  const squareSize = 960 / size; // Each square adjusts to fill 960px total width

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement('div');
    square.classList.add('grid-square');
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    // Hover effect
    square.addEventListener('mouseenter', () => {
      square.style.backgroundColor = '#333'; // You can randomize this if you want
    });

    container.appendChild(square);
  }
}

// Button event for new grid
button.addEventListener('click', () => {
  let newSize = prompt('Enter new grid size (max 100):');
  newSize = parseInt(newSize);

  if (isNaN(newSize) || newSize < 1) {
    alert('Please enter a valid number.');
  } else if (newSize > 100) {
    alert('Maximum grid size is 100!');
  } else {
    createGrid(newSize);
  }
});

// Initial grid on page load
createGrid(16);
