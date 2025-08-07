async function generateCalendar() {
    const calendarBody = document.getElementById('calendar-body'); // Get the calendar body element
    const monthHeading = document.getElementById('month-heading'); // Get the month heading element
    const currentDate = new Date(); // Get the current date
    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate(); // Get the number of days in the current month

    monthHeading.textContent = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }); // Set the month heading text

    calendarBody.innerHTML = ''; // Clear the existing content in the calendar body
    const datesArray = []; // Array to store date strings from MongoDB
    let date = 1; // Initialize the date variable to 1

    try {
        const response = await fetch('/Calendar'); // Fetch calendar data from MongoDB
        if (!response.ok) {
            throw new Error('Failed to fetch calendar data');
        }
        const events = await response.json(); // Parse the JSON response

        events.forEach(event => {
            const eventDate = new Date(event.date); // Create a date object from the event date
            datesArray.push(event); // Add the event to the dates array
        });
    } 
    catch (error) {
        console.error('Error fetching calendar data:', error);
    }
    
    for (let i = 0; i <5; i++) { // Loop for 5 rows (weeks)
        const row = document.createElement('tr'); // Create a new table row for each week
        for (let j = 0; j < 7; j++) { // Loop for 7 columns (days of the week)
            const cell = document.createElement('td'); // Create a new table cell for each day
            if (i === 0 && j < new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()) {
                // If it's the first week and the day is before the first day of the month, create an empty cell
                cell.textContent = '';
            } 
            else if (date > daysInMonth) {
                // If the date exceeds the number of days in the month, create an empty cell
                cell.textContent = '';
            } 
            else {
                cell.textContent = date;
                date++;

                const dateObj = new Date(currentDate.getFullYear(), currentDate.getMonth(), date);
                const dateString = dateObj.toISOString().slice(0, 10); // Format the date as YYYY-MM-DD

                const matchingEvent = datesArray.find(event => {
                    const eventDate = new Date(event.date); // Create a date object from the event date
                    const eventDateString = eventDate.toISOString().slice(0, 10); // Format the date as YYYY-MM-DD
                    return eventDateString === dateString;
                });

                if (matchingEvent) {
                    cell.style.backgroundColor = 'white'; // Set background color to white for dates in the array
                    cell.style.color = 'black'; // Set text color to black for dates in the array
                }

                cell.dataset.date = dateString; // Set the dataset attribute with the date string

                cell.addEventListener('click', () => {
                    const modal = document.getElementById('eventModal');
                    const eventDateSpan = document.getElementById('eventDate');
                    const eventLocationSpan = document.getElementById('eventLocation');
                    const eventNameSpan = document.getElementById('eventName');

                    eventNameSpan.textContent = matchingEvent.event_name;
                    eventDateSpan.textContent = dateString;
                    eventLocationSpan.textContent = matchingEvent.location;
                    modal.style.display = 'block';
                    
                    // Close modal when clicking outside the modal content
                    window.addEventListener('click', event => {
                        if (event.target === modal) {
                            modal.style.display = 'none';
                        }
                    });
                });
            }
            row.appendChild(cell); // Append the cell to the current row
        }
        calendarBody.appendChild(row); // Append the row to the calendar body
    }
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}
