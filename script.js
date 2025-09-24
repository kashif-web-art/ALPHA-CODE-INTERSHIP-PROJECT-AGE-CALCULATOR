document.getElementById('day').addEventListener('input', function() {
    const value = parseInt(this.value);
    if (value > 31) this.value = 31;
    if (value < 1 && this.value !== '') this.value = 1;
    validateInput('day');
});

document.getElementById('month').addEventListener('input', function() {
    const value = parseInt(this.value);
    if (value > 12) this.value = 12;
    if (value < 1 && this.value !== '') this.value = 1;
    validateInput('month');
    updateDaysInMonth();
});

document.getElementById('year').addEventListener('input', function() {
    this.value = this.value.replace(/[^0-9]/g, '');
    
    
    if (this.value.length > 4) {
        this.value = this.value.substring(0, 4);
    }
    
    validateInput('year');
    updateDaysInMonth();
});

function updateDaysInMonth() {
    const month = parseInt(document.getElementById('month').value);
    const year = parseInt(document.getElementById('year').value);
    const dayInput = document.getElementById('day');
    
    if (month && year) {
        const daysInMonth = new Date(year, month, 0).getDate();
        dayInput.max = daysInMonth;
        
        if (parseInt(dayInput.value) > daysInMonth) {
            dayInput.value = daysInMonth;
        }
    }
}

function validateInput(fieldName) {
    const field = document.getElementById(fieldName);
    const errorElement = document.getElementById(fieldName + '-error');
    let isValid = true;

    field.classList.remove('error');
    errorElement.style.display = 'none';

    if (fieldName === 'day') {
        const day = parseInt(field.value);
        const month = parseInt(document.getElementById('month').value);
        const year = parseInt(document.getElementById('year').value);
        
        if (!day || day < 1 || day > 31) {
            isValid = false;
            errorElement.textContent = 'Day must be between 1-31';
        } else if (month && year) {
            const daysInMonth = new Date(year, month, 0).getDate();
            if (day > daysInMonth) {
                isValid = false;
                errorElement.textContent = `${getMonthName(month)} ${year} has only ${daysInMonth} days`;
            }
        }
    } else if (fieldName === 'month') {
        const month = parseInt(field.value);
        if (!month || month < 1 || month > 12) {
            isValid = false;
            errorElement.textContent = 'Month must be between 1-12';
        }
    } else if (fieldName === 'year') {
        const yearStr = field.value;
        const year = parseInt(yearStr);
        const currentYear = new Date().getFullYear();
        
        if (!yearStr || yearStr.length !== 4 || isNaN(year) || year < 1900 || year > currentYear) {
            isValid = false;
            if (!yearStr) {
                errorElement.textContent = 'Please enter year';
            } else if (yearStr.length !== 4) {
                errorElement.textContent = 'Year must be 4 digits';
            } else if (isNaN(year) || year < 1900) {
                errorElement.textContent = 'Year must be 1900 or later';
            } else if (year > currentYear) {
                errorElement.textContent = `Year cannot be later than ${currentYear}`;
            }
        }
    }

    if (!isValid) {
        field.classList.add('error');
        errorElement.style.display = 'block';
    }

    return isValid;
}


function getMonthName(monthNum) {
    const months = ['', 'January', 'February', 'March', 'April', 'May', 'June',
                   'July', 'August', 'September', 'October', 'November', 'December'];
    return months[monthNum];
}


function calculateAge() {
    const day = document.getElementById('day').value;
    const month = document.getElementById('month').value;
    const year = document.getElementById('year').value;

    
    const dayValid = validateInput('day');
    const monthValid = validateInput('month');
    const yearValid = validateInput('year');

    if (!dayValid || !monthValid || !yearValid || !day || !month || !year) {
        return;
    }

    
    const birthDate = new Date(year, month - 1, day);
    const currentDate = new Date();

    if (birthDate > currentDate) {
        alert('Birth date cannot be in the future!');
        return;
    }

    
    document.querySelector('.container').classList.add('loading');

    
    setTimeout(() => {
        const ageData = calculateDetailedAge(birthDate, currentDate);
        displayResults(ageData, birthDate);
        
        document.querySelector('.container').classList.remove('loading');
        document.getElementById('result').classList.add('show');
    }, 500);
}


function calculateDetailedAge(birthDate, currentDate) {
    let years = currentDate.getFullYear() - birthDate.getFullYear();
    let months = currentDate.getMonth() - birthDate.getMonth();
    let days = currentDate.getDate() - birthDate.getDate();

    
    if (days < 0) {
        months--;
        const lastMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
        days += lastMonth.getDate();
    }


    if (months < 0) {
        years--;
        months += 12;
    }

    
    const totalDays = Math.floor((currentDate - birthDate) / (1000 * 60 * 60 * 24));
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;

    
    const nextBirthday = new Date(currentDate.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    if (nextBirthday <= currentDate) {
        nextBirthday.setFullYear(currentDate.getFullYear() + 1);
    }
    const daysToNextBirthday = Math.ceil((nextBirthday - currentDate) / (1000 * 60 * 60 * 24));

    
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const birthDayOfWeek = daysOfWeek[birthDate.getDay()];

    return {
        years,
        months,
        days,
        totalDays,
        totalHours,
        totalMinutes,
        daysToNextBirthday,
        birthDayOfWeek
    };
}

function displayResults(ageData, birthDate) {
    animateNumber('main-age', 0, ageData.years, 1000);
    animateNumber('years', 0, ageData.years, 800);
    animateNumber('months', 0, ageData.months, 900);
    animateNumber('days', 0, ageData.days, 1000);


    document.getElementById('total-days').textContent = ageData.totalDays.toLocaleString();
    document.getElementById('total-hours').textContent = ageData.totalHours.toLocaleString();
    document.getElementById('total-minutes').textContent = ageData.totalMinutes.toLocaleString();
    document.getElementById('next-birthday').textContent = `In ${ageData.daysToNextBirthday} days`;
    document.getElementById('birth-day').textContent = ageData.birthDayOfWeek;
}

function animateNumber(elementId, start, end, duration) {
    const element = document.getElementById(elementId);
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        calculateAge();
    }
});


window.addEventListener('load', function() {
    document.querySelector('.container').style.opacity = '0';
    document.querySelector('.container').style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        document.querySelector('.container').style.transition = 'all 0.8s ease';
        document.querySelector('.container').style.opacity = '1';
        document.querySelector('.container').style.transform = 'translateY(0)';
    }, 100);
});