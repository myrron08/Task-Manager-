const container = document.querySelector('.container');
const form = document.querySelector('.task-form');
const input = document.querySelector('.task-input');
const taskList = document.querySelector('.task-list');
const dateInput = document.querySelector('.task-date')


form.addEventListener('submit', function (e) {
  e.preventDefault();


  const taskDate = dateInput.value;
   if (!taskDate) return;


  const taskText = input.value.trim();
  if (taskText === '') return;

  const li = document.createElement('li');
  li.dataset.date = taskDate

  const taskSpan = document.createElement('span');
  taskSpan.textContent = taskText;
   li.appendChild(taskSpan);

  const delBtn = document.createElement('button');
  delBtn.textContent = '×';
  delBtn.classList.add('delete-btn');
  li.appendChild(delBtn); 
   


  taskList.appendChild(li);
  container.classList.add('active');
  input.value = ''; 


  
const taskId = Date.now().toString();
li.dataset.id = taskId;

  calendarTwo.addEvent({
  title: taskText,
  start: taskDate,
  allDay: true,
  id: taskId
});

});

taskList.addEventListener('click', function (e) {
  const li = e.target.closest('li');
  if (!li) return;

  if (e.target.classList.contains('delete-btn')) {
    li.remove();

    const taskId = li.dataset.id;
    const event = calendarTwo.getEventById(taskId);
    if (event) event.remove(); li.remove();
    

    if (taskList.children.length === 0) {
      container.classList.remove('active');
    }
  } else {
    li.classList.toggle('done');
  }
});


const openCalendar = document.querySelector('.calendar-open');
const closeCalendar = document.querySelector('.calendar-close');
const calendar = document.querySelector('.calendar-modal');

openCalendar.addEventListener('click', function () {
calendar.classList.add('show');
}) 

closeCalendar.addEventListener('click', function () { 
  calendar.classList.remove('show');
})
   
const calendarEl = document.getElementById('calendar');

const calendarTwo = new FullCalendar.Calendar(calendarEl, {
  initialView: 'dayGridMonth',
  
  dateClick: function(info) {
    const dateStr = info.dateStr;
    console.log(info.dateStr);

    Array.from(taskList.children).forEach((li) => {    
       li.classList.remove('highlight'); 
      if (li.dataset.date === dateStr) {
        li.classList.add('highlight');
      }

    });
  }
});
calendarTwo.render();

// Погода

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const card = document.querySelector(".card");
const apiKey = "8193a4e9a55d82e15d4167f41ac7e6bd";


searchBtn.addEventListener('click', async () => {

  const city = cityInput.value.trim();
  if (!city) return;

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
  );

  const data = await response.json();

  if (!response.ok) {
    alert("Город не найден");
    return;
  }

  document.getElementById("temperature").textContent =
    `🌡 ${data.main.temp.toFixed(1)}°C`;

  const iconCode = data.weather[0].icon;

  document.getElementById("weatherIcon").src =
    `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    card.classList.add("active");

});
