// const inputNameEl = document.querySelector('#name');

// inputNameEl.addEventListener('input', (event) => {
//   console.log(event.target.value);
// });

// const formEl = document.querySelector('#form');
// const phoneInputEl = document.querySelector('#phone');
// const nameInputEl = document.querySelector('#name');
// const textPhoneErrorEl = document.querySelector('#error-phone-message-js');
// const textNameErrorEl = document.querySelector('#error-name-message-js');
// const inputCheckEl = document.querySelector('#check');

// const data = [];

// phoneInputEl.addEventListener('blur', (event) => {
//   if(event.target.value.length > 5) {
//     textPhoneErrorEl.textContent = 'Phone number must be less than 5 digits';
//   } else {
//     textPhoneErrorEl.textContent = 'All good';
//   }
// });

// nameInputEl.addEventListener('blur', (event) => {
//   if(event.target.value.includes('a')) {
//     textNameErrorEl.textContent = 'Name consits of letter "a"';
//   } else {
//     textNameErrorEl.textContent = 'LEtter "a" is not present';
//   }
// });

// function addUser(user) {
//     data.push(user);

// }

// console.log(formEl);

// formEl.addEventListener('submit', (event) => {
//   event.preventDefault();

//   const input = event.target.elements;

//   const user = {
//     name: input.name.value,
//     phone: input.phone.value,
//   }
//   addUser(user);
//   console.log(user);
//   console.log(data);

// });

// document.addEventListener('keydown', (event) => {
//   if(event.code === 'Escape') {
//     formEl.reset();
//     console.log('Escape pressed');
//   }
// });

// inputCheckEl.addEventListener('change', (event) => {
//   if(event.target.checked) {
//     console.log('Checkbox is checked');
//   } else {
//     console.log('Checkbox is not checked');
//   }
// });

// const inputRangeEl = document.querySelector('#input-range');
// const textEl = document.querySelector('.text-js');


// inputRangeEl.addEventListener('input', (event) => {
//   textEl.style.fontSize = `${event.target.value}px`;
//   console.log(event.target.value);
// });

// Task 1
let users = [
  {
    id: 1,
    name: "Олександр",
    phone: "+380501234501",
    email: "user1@example.com",
    isActive: true,
  },
  {
    id: 2,
    name: "Марія",
    phone: "+380671234502",
    email: "user2@example.com",
    isActive: false,
  },
  {
    id: 3,
    name: "Андрій",
    phone: "+380931234503",
    email: "user3@example.com",
    isActive: true,
  },
  {
    id: 4,
    name: "Олена",
    phone: "+380631234504",
    email: "user4@example.com",
    isActive: true,
  },
  {
    id: 5,
    name: "Максим",
    phone: "+380961234505",
    email: "user5@example.com",
    isActive: false,
  },
  {
    id: 6,
    name: "Софія",
    phone: "+380991234506",
    email: "user6@example.com",
    isActive: true,
  },
  {
    id: 7,
    name: "Дмитро",
    phone: "+380731234507",
    email: "user7@example.com",
    isActive: false,
  },
  {
    id: 8,
    name: "Анна",
    phone: "+380681234508",
    email: "user8@example.com",
    isActive: true,
  },
  {
    id: 9,
    name: "Владислав",
    phone: "+380951234509",
    email: "user9@example.com",
    isActive: false,
  },
  {
    id: 10,
    name: "Ірина",
    phone: "+380971234510",
    email: "user10@example.com",
    isActive: true,
  },
];

const listEl = document.querySelector('.users-list');
const inputEl = document.querySelector('#search');


function renderContacts(contacts) {
  const markup = contacts
    .map(
      (user) => `<li class="item"> <div class="${user.isActive ? 'online' : 'offline'}"></div>
        <div>
          <h3><input type="checkbox" data-id="${user.id}" name="" id="" ${user.isActive ? 'checked' : ''} /> ${user.name}</h3>
          <p>${user.phone}</p>
          <button class="btn-delete-js" type="button" data-id=${user.id}>Delete</button>
        </div>
        
      </li>`,
    )
      .join('');
  
  listEl.innerHTML = '';

  listEl.insertAdjacentHTML('afterbegin', markup);
}

function getFilteredUsers() {
  const searchQuery = inputEl.value.trim().toLowerCase();

  return users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery) ||
      user.phone.includes(searchQuery),
  );
}

renderContacts(users);

// inputEl.addEventListener('input', (event) => {
//   const searchQuery = event.target.value.trim().toLowerCase();

//   const filterUsers = users.filter(
//     (user) => 
//     user.name.toLowerCase().includes(searchQuery) || user.phone.includes(searchQuery)
// );

inputEl.addEventListener('input', () => {
  renderContacts(getFilteredUsers());
});
  
//   renderContacts(filterUsers);
// });




listEl.addEventListener('click', (event) => {

  if (!event.target.classList.contains('btn-delete-js')) {
    return;
  }

  const userId = Number(event.target.dataset.id);

  users = users.filter((user) => user.id !== userId);

  renderContacts(getFilteredUsers());
});

// const markup = users
//   .map(({ name, phone }) => `<li><h3>${name}</h3><p>${phone}</p></li>`)
//   .join('');


// renderContacts();

// Home work
// Новий контакт через форму без мутування бази
const contactFormEl = document.querySelector('#form');
contactFormEl.addEventListener('submit', (event) => {
  event.preventDefault();

  const { name, phone, email, check } = event.target.elements;

  const trimmedName = name.value.trim();
  const trimmedPhone = phone.value.trim();

  if (!trimmedName || !trimmedPhone) {
    return;
  }

  const maxId = users.reduce((max, user) => (user.id > max ? user.id : max), 0);

  const newUser = {
    id: maxId + 1,
    name: trimmedName,
    phone: trimmedPhone,
    email: email.value.trim(),
    isActive: check.checked,
  };

  users = [newUser, ...users];

  renderContacts(getFilteredUsers());
  event.target.reset();
});

// Перемикання checkbox на online/offline

listEl.addEventListener('change', (event) => {
  if (!event.target.matches('input[type="checkbox"][data-id]')) {
    return;
  }

  const userId = Number(event.target.dataset.id);
  const nextIsActive = event.target.checked;

 
  users = users.map((user) =>
    user.id === userId ? { ...user, isActive: nextIsActive } : user,
  );

  renderContacts(getFilteredUsers());
});