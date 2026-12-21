import "./style.css";

// console thingy
console.log(
  "%c" + String.raw`
 ______     __    __     __     __   __     ______    
/\  __ \   /\ "-./  \   /\ \   /\ "-.\ \   /\  __ \
\ \  __ \  \ \ \-./\ \  \ \ \  \ \ \-.  \  \ \ \/\ \  
 \ \_\ \_\  \ \_\ \ \_\  \ \_\  \ \_\\"\_\  \ \_____\ 
  \/_/\/_/   \/_/  \/_/   \/_/   \/_/ \/_/   \/_____/                                                   
`,
  "color: #998f63; font: bold 14px monospace;"
);
console.log("%c if see this umm thank you i think :)", "color: #aaa; font: 11px monospace;");
console.log("%c oh also can you please leave me a comment :3", "color: #aaa; font: 11px monospace;");

// muisc thingy look meeh but it work
const audio = document.getElementById("bgm");
const btn = document.getElementById("play");
const select = document.getElementById("tracks");

btn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    btn.textContent = "music off |";
  } else {
    audio.pause();
    btn.textContent = "music on |";
  }
});

select.addEventListener("change", () => {
  const wasPlaying = !audio.paused;
  audio.src = select.value;
  if (wasPlaying) audio.play();
});

  document.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });

// counter thing (some of it is ai made cuz before if you refresh everytime counted as a vist and that mean bad soo i found way with localStorage and cros i think so yep ) :(
const linkthing = "https://counter.aminolab.space/@amino?theme=booru-jaypee&padding=4&offset=0&align=top&scale=1.1&pixelated=1&darkmode=auto";
const DAY = 86400000;
const el = document.getElementById("counter");

async function load() {
  let src = localStorage.getItem("counter_img");
  if (!src || Date.now() - localStorage.getItem("counter_at") > DAY) {
    const blob = await (await fetch(linkthing)).blob();
    src = await new Promise((r) => {
      const f = new FileReader();4
      f.onload = () => r(f.result);
      f.readAsDataURL(blob);
    });
    localStorage.setItem("counter_img", src);
    localStorage.setItem("counter_at", Date.now());
  }
  el.innerHTML = `<img class="h-15 w-auto sm:h-15" src="${src}" alt="vist thing">`;
}
load();

// enter thing
const enter = document.getElementById("enter");
const blur1 = document.getElementById("blur");
const body = document.getElementById("body");

enter.addEventListener("click", () => {
  blur1.classList.remove("blur-md");
  body.classList.remove("overflow-hidden");

  audio.play();
  btn.textContent = "music off |";
  enter.classList.add("opacity-0");
  setTimeout(() => enter.remove(), 500);
});

//discord status via lanyard it really cool tool
// why i am talking to my self idk ?
const colors = {
  online: "bg-green-500",
  idle: "bg-yellow-500",
  dnd: "bg-red-500",
  offline: "bg-gray-500",
};

lanyard({
  userId: "977216031699386419",
  socket: true,
  onPresenceUpdate: (data) => {
    const dot2 = document.getElementById("carddot2");
    const text = document.getElementById("status-text");
    const avatar = document.getElementById("card-avatar");
    const status = document.getElementById("card-status");
    const banner = document.getElementById("banner");
    const name = document.getElementById("card-name");
    // const life = document.getElementById("status");
    const user = data.discord_user;

    const user2 = {
      banner: "e30828ed1c1f579f3aae5ebc63654a79", //banner hash thing :)
    };

    banner.style.backgroundImage = `url(https://cdn.discordapp.com/banners/${user.id}/${user2.banner}.webp?size=1024)`;

    if (data.active_on_discord_desktop && data.active_on_discord_mobile) {
      status.textContent = `hmm right now i am on both laptop and phone`;
    } else if (data.active_on_discord_mobile) {
      status.textContent = `on phone i think`;
    } else if (data.active_on_discord_desktop) {
      status.textContent = `Right Now I am on laptop`;
    } else {
      status.textContent = `idk not online right now`;
    }

    if (user.avatar) {
      const format = user.avatar.startsWith("a_") ? "gif" : "webp";
      avatar.src = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${format}?size=256`;
    }
    dot2.className = `absolute bottom-1 right-1 size-5 rounded-full border-4 border-[#111214] ${colors[data.discord_status]}`;
    text.textContent = data.discord_status;
    name.textContent = `${data.discord_user.display_name}`;
    // life.textContent = `${data.kv.status}`
  },
});
