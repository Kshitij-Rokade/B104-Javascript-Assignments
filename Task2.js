// Student Marks Calculator: stores marks in an array and calculates statistics.
const marks = [];

const form = document.getElementById('marks-form');
const markInput = document.getElementById('mark-input');
const calculateButton = document.getElementById('calculate-button');
const resetButton = document.getElementById('reset-button');
const marksList = document.getElementById('marks-list');
const markCount = document.getElementById('mark-count');
const statusMessage = document.getElementById('status-message');
const resultStatus = document.getElementById('result-status');

const results = {
    total: document.getElementById('total-result'),
    average: document.getElementById('average-result'),
    highest: document.getElementById('highest-result'),
    lowest: document.getElementById('lowest-result')
};

function showStatus(message, type = '') {
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`.trim();
}

function clearResults() {
    Object.values(results).forEach(element => element.textContent = '—');
    resultStatus.textContent = 'Not calculated';
    resultStatus.classList.remove('ready');
}

function renderMarks() {
    marksList.replaceChildren();
    markCount.textContent = `${marks.length} ${marks.length === 1 ? 'mark' : 'marks'}`;

    if (marks.length === 0) {
        const emptyItem = document.createElement('li');
        emptyItem.className = 'empty-state';
        emptyItem.textContent = 'No marks added yet.';
        marksList.appendChild(emptyItem);
        return;
    }

    marks.forEach((mark, index) => {
        const item = document.createElement('li');
        item.className = 'mark-chip';

        const value = document.createElement('span');
        value.textContent = `Mark ${index + 1}: ${mark}`;

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'delete-mark';
        deleteButton.textContent = '×';
        deleteButton.setAttribute('aria-label', `Delete mark ${index + 1}`);
        deleteButton.addEventListener('click', () => deleteMark(index));

        item.append(value, deleteButton);
        marksList.appendChild(item);
    });
}

function addMark(rawValue) {
    if (rawValue.trim() === '') {
        showStatus('Please enter a mark before selecting Add Mark.', 'error');
        markInput.focus();
        return;
    }

    const mark = Number(rawValue);
    if (!Number.isFinite(mark) || mark < 0 || mark > 100) {
        showStatus('Enter a valid mark between 0 and 100.', 'error');
        markInput.focus();
        return;
    }

    marks.push(mark);
    renderMarks();
    clearResults();
    markInput.value = '';
    markInput.focus();
    showStatus(`Mark ${mark} added successfully.`, 'success');
}

function deleteMark(index) {
    const removed = marks.splice(index, 1)[0];
    renderMarks();
    clearResults();
    showStatus(`Mark ${removed} deleted.`, 'success');
}

function calculateMarks() {
    if (marks.length === 0) {
        clearResults();
        showStatus('Add at least one mark before calculating.', 'error');
        return;
    }

    const total = marks.reduce((sum, mark) => sum + mark, 0);
    const average = total / marks.length;
    const highest = Math.max(...marks);
    const lowest = Math.min(...marks);

    results.total.textContent = Number(total.toFixed(2)).toString();
    results.average.textContent = average.toFixed(2);
    results.highest.textContent = highest.toString();
    results.lowest.textContent = lowest.toString();

    resultStatus.textContent = 'Calculated';
    resultStatus.classList.add('ready');
    showStatus('Marks calculated successfully.', 'success');
}

function resetCalculator() {
    marks.length = 0;
    markInput.value = '';
    renderMarks();
    clearResults();
    showStatus('All marks, inputs and results have been reset.', 'success');
    markInput.focus();
}

form.addEventListener('submit', event => {
    event.preventDefault();
    addMark(markInput.value);
});

calculateButton.addEventListener('click', calculateMarks);
resetButton.addEventListener('click', resetCalculator);
renderMarks();
clearResults();
