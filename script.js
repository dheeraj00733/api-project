let currentDogURL = "";

// 🐶 DOG
async function getDog() {
  let status = document.getElementById("dogStatus");
  status.innerText = "Loading...";

  try {
    let res = await fetch("https://dog.ceo/api/breeds/image/random");
    let data = await res.json();

    currentDogURL = data.message;

    document.getElementById("dogImg").src = data.message;

    let breed = data.message.split("/")[4];
    document.getElementById("breed").innerText = "Breed: " + breed;

    status.innerText = "";
  } catch {
    status.innerText = "❌ Failed to load dog";
  }
}

// COPY
function copyURL() {
  navigator.clipboard.writeText(currentDogURL);
  alert("Copied!");
}

// 😂 JOKE
async function getJoke() {
  let status = document.getElementById("jokeStatus");
  status.innerText = "Loading...";

  try {
    let res = await fetch("https://official-joke-api.appspot.com/random_joke");
    let data = await res.json();

    document.getElementById("setup").innerText = data.setup;
    document.getElementById("punchline").innerText = data.punchline;

    status.innerText = "";
  } catch {
    status.innerText = "❌ Failed to load joke";
  }
}

// 👤 USER
async function getUser() {
  let status = document.getElementById("userStatus");
  status.innerText = "Loading...";

  try {
    let res = await fetch("https://randomuser.me/api/");
    let data = await res.json();

    let user = data.results[0];

    document.getElementById("userImg").src = user.picture.large;
    document.getElementById("name").innerText = user.name.first + " " + user.name.last;
    document.getElementById("email").innerText = user.email;
    document.getElementById("country").innerText = user.location.country;

    status.innerText = "";
  } catch {
    status.innerText = "❌ Failed to load user";
  }
}

// 📝 POSTS
// 📝 POSTS
async function getPosts() {
  let status = document.getElementById("postStatus");
  status.innerText = "Loading...";

  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
    let data = await res.json();

    let list = document.getElementById("posts");
    list.innerHTML = "";

    data.forEach((post, index) => {
      let li = document.createElement("li");

      li.innerHTML = `
        <strong>${index + 1}. ${post.title}</strong><br>
        ${post.body}
      `;

      list.appendChild(li);
    });

    status.innerText = "";
  } catch {
    status.innerText = "❌ Failed to load posts";
  }
}
async function getWeather() {
  let city = document.getElementById("cityInput").value.trim();
  let status = document.getElementById("weatherStatus");

  if (!city) {
    status.innerText = "❗ Enter a city";
    return;
  }

  status.innerText = "Loading...";

  try {
    let res = await fetch(`https://wttr.in/${city}?format=j1`);
    let data = await res.json();

    let current = data.current_condition[0];

    document.getElementById("temp").innerText =
      "🌡 Temp: " + current.temp_C + "°C";

    document.getElementById("desc").innerText =
      "🌥 " + current.weatherDesc[0].value;

    status.innerText = "";

  } catch (error) {
    status.innerText = "❌ Failed to load weather";
  }
}
// 🐱 CAT API
async function getCat() {
  let status = document.getElementById("catStatus");
  status.innerText = "Loading...";

  try {
    let res = await fetch("https://api.thecatapi.com/v1/images/search");
    let data = await res.json();

    document.getElementById("catImg").src = data[0].url;

    status.innerText = "";
  } catch {
    status.innerText = "❌ Failed to load cat";
  }
}