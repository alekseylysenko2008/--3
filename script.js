let currentDate = new Date();

function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const months = [
        "Січень", "Лютий", "Березень", "Квітень",
        "Травень", "Червень", "Липень", "Серпень",
        "Вересень", "Жовтень", "Листопад", "Грудень"
    ];

    const holidays = [
        "01-01","01-07","01-22",
        "02-14","02-20",
        "03-08",
        "04-01","04-26",
        "05-01","05-09","05-15",
        "06-01","06-28",
        "07-28",
        "08-24",
        "09-01",
        "10-01","10-14",
        "11-21",
        "12-06","12-25"
    ];

    document.getElementById("monthYear").innerText =
        months[month] + " " + year;

    const calendarBody = document.getElementById("calendar-body");
    calendarBody.innerHTML = "";

    let firstDay = new Date(year, month, 1).getDay();
    if (firstDay === 0) firstDay = 7;

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let date = 1;

    for (let i = 0; i < 6; i++) {
        let row = document.createElement("tr");

        for (let j = 1; j <= 7; j++) {
            let cell = document.createElement("td");

            if (i === 0 && j < firstDay) {
                cell.innerHTML = "";
            } else if (date > daysInMonth) {
                break;
            } else {
                cell.innerHTML = date;

                let today = new Date();

                let monthDay =
                    String(month + 1).padStart(2, "0") + "-" +
                    String(date).padStart(2, "0");

                if (
                    date === today.getDate() &&
                    month === today.getMonth() &&
                    year === today.getFullYear()
                ) {
                    cell.classList.add("today");
                }

                if (j === 6 || j === 7) {
                    cell.classList.add("weekend");
                }

                if (holidays.includes(monthDay)) {
                    cell.classList.add("holiday");

                    if (
                        date === today.getDate() &&
                        month === today.getMonth() &&
                        year === today.getFullYear()
                    ) {
                        alert("Сьогодні державне свято!");
                    }
                }

                date++;
            }

            row.appendChild(cell);
        }

        calendarBody.appendChild(row);
    }
}

function prevMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
}

function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
}

renderCalendar();