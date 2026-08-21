const spinner = document.getElementById('spinner');
const table = document.getElementById('data-table');
const tableBody = document.getElementById('table-body');
const pagination = document.getElementById('pagination');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const pageNumber = document.getElementById('page-number');

let data = [];
let sortedData = [];
let currentPage =1;
const rowsPerPage = 10;
let sortDirection = {};

// Fetch data from API 
async function fetchData() {
    spinner.style.display = 'flex';
    try {

        await new Promise(resolve => setTimeout(resolve, 1000));
        const response = await fetch('https://randomuser.me/api/?results=50');
        const json = await response.json();
        data = json.results;
        sortedData = [...data];
        displayTable(sortedData);
        updateButtons();
    } catch (error) {
        console.error('Error fetching data:', error);
    } finally {
        spinner.style.display = 'none';
        table.style.display = 'table';
        pagination.style.display = 'block';
    }

}

// Display table data
function displayTable(dataToDisplay) {
    tableBody.innerHTML = ''; 
    const start = (currentPage -1) * rowsPerPage;
    const end = start + rowsPerPage;
    console.log('Start:', start, 'End:', end);
    const paginateditems = dataToDisplay.slice(start, end);

   
    paginateditems.forEach(user => {
        const row = 
                  ` <tr>
                            <td data-label="Name">${user.name.first} ${user.name.last}</td>
                            <td data-label="Email">${user.email}</td>
                            <td data-label="Username">${user.login.username}</td>
                            <td data-label="Country">${user.location.country}</td>
                    </tr>`;

        tableBody.insertAdjacentHTML('beforeend', row);
    });
}

// Sort table by column index
function sortTable(columnIndex) {

    if (!sortDirection[columnIndex]) {
        sortDirection[columnIndex] = 'asc';
    }

    sortedData = [...data].sort((a, b) => {
        let valA, valB;

        switch (columnIndex) {
            case 0:
                valA = `${a.name.first} ${a.name.last}`;
                valB = `${b.name.first} ${b.name.last}`;
                break;
            case 1:
                valA = a.email;
                valB = b.email;
                break;
            case 2:
                valA = a.login.username;
                valB = b.login.username;
                break;
            case 3:
                valA = a.location.country;
                valB = b.location.country;
                break;
        }

        if (sortDirection[columnIndex] === 'desc') {
            return valB.localeCompare(valA);
           
        } else {
             return valA.localeCompare(valB);
        }
    });
    sortDirection[columnIndex] = sortDirection[columnIndex] === 'asc' ? 'desc' : 'asc';
    updatedSortIcons(columnIndex, sortDirection[columnIndex]);

    displayTable(sortedData);
}

// update sort icons based on current sort direction
function updatedSortIcons(columnIndex, direction) {
    const icons = document.getElementById(`icon-${columnIndex}`);
    icons.className = direction === 'asc' ? 'fas fa-sort-up' : 'fas fa-sort-down';
}

// Previous page
function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        displayTable(sortedData);
        updateButtons();
    }
}

// Next page
function nextPage() {
    if (currentPage * rowsPerPage < sortedData.length) {
        currentPage++;
        displayTable(sortedData);
        updateButtons();
    }
}

// update pagination buttons
function updateButtons() {
    pageNumber.innerText = currentPage;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage * rowsPerPage >= sortedData.length;
    
}

// Startup
fetchData();






















// Dark mode functionality----------------------------------------------  //
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check if dark mode is prefered or previously chosen
const isDarkMode = localStorage.getItem('dark-mode') === 'true';

// Set initial mode 
if (isDarkMode) {
    body.classList.add('dark-mode');
    themeToggle.textContent = 'Light Mode';
}

// Toggle dark mode and update text
themeToggle.addEventListener('click', () =>  {
     body.style.transition = 'background-color 0.5s, color 0.5s';
    if (body.classList.contains('dark-mode')) {
        body.classList.remove('dark-mode');
        themeToggle.innerText = 'Dark Mode';        
        localStorage.setItem('dark-mode', 'false');
    }
    else { 
        body.classList.add('dark-mode');
        themeToggle.innerText = 'Light Mode';
        localStorage.setItem('dark-mode', 'true');
    }
});