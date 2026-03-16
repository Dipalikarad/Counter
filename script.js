let count = 0;

    const countDisplay = document.getElementById('count');
    const incrementBtn = document.querySelector('.increment');
    const decrementBtn = document.querySelector('.decrement');
    const resetBtn = document.querySelector('.reset');

    function updateDisplay() {
      countDisplay.textContent = count;
    }

    incrementBtn.addEventListener('click', () => {
      count++;
      updateDisplay();
    });

    decrementBtn.addEventListener('click', () => {
      if (count > 0) {
        count--;
        updateDisplay();
      }
    });

    resetBtn.addEventListener('click', () => {
      count = 0;
      updateDisplay();
    });

    // Initial render
    updateDisplay();