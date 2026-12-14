// ========================================
// GitHub User Finder — async / fetch practice
// ========================================

const usernameInput = document.querySelector("#username-input")
const searchBtn     = document.querySelector("#search-btn")
const errorEl       = document.querySelector("#error")
const resultEl      = document.querySelector("#result")
const avatarEl      = document.querySelector("#avatar")
const nameEl        = document.querySelector("#name")
const bioEl         = document.querySelector("#bio")
const reposEl       = document.querySelector("#repos")

async function getuser() {
   const input = usernameInput.value.trim()
   if (input === "") {
     errorEl.textContent = "enter a username"
     return
   }
   try {
     const response = await fetch(`https://api.github.com/users/${input}`)
     if (!response.ok) {
       errorEl.textContent = "user not found"
       resultEl.classList.add("hidden")
       return
     }
     const data = await response.json()
     avatarEl.src        = data.avatar_url
     nameEl.textContent  = data.name
     bioEl.textContent   = data.bio
     reposEl.textContent = `Repos: ${data.public_repos}`
     errorEl.textContent = ""
     resultEl.classList.remove("hidden")
   } catch (error) {
     errorEl.textContent = "something went wrong"
   }
}

searchBtn.addEventListener("click", getuser)
