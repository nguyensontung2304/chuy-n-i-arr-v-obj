const userData = {
  Johnny: {
    username: "Johnny",
    age: 18,
    project: [
      {
        name: "e-commerce",
        isDone: false,
      },
      {
        name: "social network",
        isDone: true,
      },
      {
        name: "FNAF",
        isDone: false,
      },
    ],
  },
  Blake: {
    username: "Blake",
    age: 19,
    project: [
      {
        name: "e-commerce",
        isDone: true,
      },
      {
        name: "social shop",
        isDone: false,
      },
      {
        name: "Hoa",
        isDone: false,
      },
    ],
  },
  Lily: {
    username: "Lily",
    age: 17,
    project: [
      {
        name: "audition",
        isDone: false,
      },
      {
        name: "fashion",
        isDone: true,
      },
      {
        name: "education",
        isDone: false,
      },
    ],
  },
};

const listUser = [
  {
    username: "Johnny",
    age: 18,
    project: [
      {
        name: "e-commerce",
        isDone: false,
      },
      {
        name: "social network",
        isDone: true,
      },
      {
        name: "FNAF",
        isDone: false,
      },
    ],
  },
  {
    username: "Blake",
    age: 19,
    project: [
      {
        name: "e-commerce",
        isDone: true,
      },
      {
        name: "social shop",
        isDone: false,
      },
      {
        name: "Hoa",
        isDone: false,
      },
    ],
  },
  {
    username: "Lily",
    age: 17,
    project: [
      {
        name: "audition",
        isDone: false,
      },
      {
        name: "fashion",
        isDone: true,
      },
      {
        name: "education",
        isDone: false,
      },
    ],
  },
];
console.log(userData);

function convertObjectToArray(userData) {
  const listUser = [];

  for (let key in userData) {
    console.log(userData[key]);

    listUser.push(userData[key]);

    console.log(listUser);
  }

  return listUser;
}

convertObjectToArray(userData);

console.log(listUser);

function convertArrayToObject(listUser) {
  const userData = {};

  for (let user of listUser) {
    console.log(userData);

    userData[user.username] = user;

    console.log(userData);
  }

  return userData;
}

convertArrayToObject(listUser);

const person = {
  name: "Johnny",
  age: 18,
  city: "Da Nang",
};

for (let key in person) {
  console.log(key);
  console.log(person[key]);
}

console.log(JSON.stringify(person));
console.log(person);

const originalObject = document.getElementById("obj-original");
const changedObject = document.getElementById("obj-changed");
const btnObjToArr = document.getElementById("btn-objToArr");

const originalArray = document.getElementById("arr-original");
const changedArray = document.getElementById("arr-changed");
const btnArrToObj = document.getElementById("btn-arrToObj");

originalObject.innerHTML = JSON.stringify(userData, null, 2);
originalArray.innerHTML = JSON.stringify(listUser, null, 2);
// originalObject.innerHTML = userData;
// originalArray.innerHTML = listUser;

btnObjToArr.onclick = () => {
  function convertObjectToArray(userData) {
    const listUser = [];

    for (let key in userData) {
      console.log(userData[key]);

      listUser.push(userData[key]);

      console.log(listUser);
    }

    return (changedObject.innerHTML = JSON.stringify(listUser, null, 2));
  }

  convertObjectToArray(userData);
};

btnArrToObj.onclick = () => {
  function convertArrayToObject(listUser) {
    const userData = {};

    for (let user of listUser) {
      console.log(userData);

      userData[user.username] = user;

      console.log(userData);
    }

    return (changedArray.innerHTML = JSON.stringify(userData, null, 2));
  }

  convertArrayToObject(listUser);
};
