/* script.js */
document.addEventListener("DOMContentLoaded", () => {
  // Helper functions
  const showLoader = (container) => {
    container.innerHTML = '<div class="loader"></div>';
  };

  const showError = (container, message) => {
    container.innerHTML = `<div class="error-msg">⚠️ ${message}</div>`;
  };

  const parseDogBreed = (url) => {
    // Example URL: https://images.dog.ceo/breeds/terrier-irish/n02093991_4404.jpg
    try {
      const parts = url.split("/");
      const breedPart = parts[4]; // 'terrier-irish'
      return breedPart.split("-").reverse().join(" "); // 'irish terrier'
    } catch (e) {
      return "Unknown Breed";
    }
  };

  // 1. Dog Finder
  const btnDog = document.getElementById("btn-dog");
  const dogContent = document.getElementById("dog-content");
  const btnCopyDog = document.getElementById("btn-copy-dog");
  let currentDogUrl = "";

  btnDog.addEventListener("click", async () => {
    showLoader(dogContent);
    btnCopyDog.classList.add("hidden");
    btnDog.disabled = true;

    try {
      const response = await fetch("https://dog.ceo/api/breeds/image/random");
      if (!response.ok) throw new Error("Failed to fetch data");
      const data = await response.json();

      currentDogUrl = data.message;
      const breed = parseDogBreed(currentDogUrl);

      dogContent.innerHTML = `
                <img src="${currentDogUrl}" alt="${breed}" class="dog-image" />
                <div class="dog-breed">${breed}</div>
            `;
      btnCopyDog.classList.remove("hidden");
      btnCopyDog.textContent = "Copy URL";
    } catch (error) {
      showError(dogContent, "Could not fetch a dog image.");
    } finally {
      btnDog.disabled = false;
    }
  });

  // Handle Copy URL
  btnCopyDog.addEventListener("click", () => {
    if (currentDogUrl) {
      navigator.clipboard
        .writeText(currentDogUrl)
        .then(() => {
          const originalText = btnCopyDog.innerHTML;
          btnCopyDog.innerHTML = "✅ Copied!";
          setTimeout(() => {
            btnCopyDog.innerHTML = originalText;
          }, 2000);
        })
        .catch((err) => {
          console.error("Failed to copy", err);
          alert("Failed to copy URL");
        });
    }
  });

  // 2. Joke Generator
  const btnJoke = document.getElementById("btn-joke");
  const jokeContent = document.getElementById("joke-content");

  btnJoke.addEventListener("click", async () => {
    showLoader(jokeContent);
    btnJoke.disabled = true;

    try {
      const response = await fetch(
        "https://official-joke-api.appspot.com/random_joke",
      );
      if (!response.ok) throw new Error("Failed to fetch joke");
      const data = await response.json();

      jokeContent.innerHTML = `
                <div class="joke-setup">${data.setup}</div>
                <div class="joke-punchline">${data.punchline}</div>
            `;
      btnJoke.textContent = "Get Another Joke";
    } catch (error) {
      showError(jokeContent, "Could not fetch a joke.");
    } finally {
      btnJoke.disabled = false;
    }
  });

  // 3. Random User Profile
  const btnUser = document.getElementById("btn-user");
  const userContent = document.getElementById("user-content");

  btnUser.addEventListener("click", async () => {
    showLoader(userContent);
    btnUser.disabled = true;

    try {
      const response = await fetch("https://randomuser.me/api/");
      if (!response.ok) throw new Error("Failed to fetch user");
      const data = await response.json();
      const user = data.results[0];

      const fullName = `${user.name.first} ${user.name.last}`;

      userContent.innerHTML = `
                <img src="${user.picture.large}" alt="${fullName}" class="user-avatar" />
                <div class="user-name">${fullName}</div>
                <div class="user-details">
                    <span><span class="user-icon">✉️</span> ${user.email}</span>
                    <span><span class="user-icon">🌍</span> ${user.location.country}</span>
                    <span><span class="user-icon">📞</span> ${user.phone}</span>
                </div>
            `;
      btnUser.textContent = "Get Another User";
    } catch (error) {
      showError(userContent, "Could not fetch user profile.");
    } finally {
      btnUser.disabled = false;
    }
  });

  // 4. Random Post (JSONPlaceholder)
  const btnPost = document.getElementById("btn-post");
  const postContent = document.getElementById("post-content");

  btnPost.addEventListener("click", async () => {
    showLoader(postContent);
    btnPost.disabled = true;

    // Fetch a random post between ID 1 and 100
    const randomId = Math.floor(Math.random() * 100) + 1;

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${randomId}`,
      );
      if (!response.ok) throw new Error("Failed to fetch post");
      const post = await response.json();

      postContent.innerHTML = `
                <div class="post-title">${post.title}</div>
                <div class="post-body">${post.body}</div>
            `;
      btnPost.textContent = "Get Another Post";
    } catch (error) {
      showError(postContent, "Could not fetch a random post.");
    } finally {
      btnPost.disabled = false;
    }
  });
});
