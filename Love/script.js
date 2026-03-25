  let size = 18;
  let padX = 20;
  let padY = 10;

  let noCount = 0;

  /* ✅ messages for chat */
  let messages = [
  "Hi babi THANK YOU FOR SAYING YES :3. ILOVEYOU WE WILL HAVE THE BEST GRAND BALL OF OUR LIFE you know things have been hard this past few months and i just wanted to say is im SO PROUD OF YOU, you are strong because you overcame all those bad things that were given to you.",

  "You are a very strong woman and will always be someone special to every one of us. Thanks you for being the person who can be trusted and a worthy person in our hearts. You always make things better for people and thats one of the reasons i admire you. Ikaw ang tahanan ko at ang aking pahinga and will forever will be.",

  "I remember the time when it was our first dance, it was beautiful, it was magical, and most importantly it was something special. Everything about you is beautiful no matter what, i love you because of who YOU are. Please promise me that you will never change one bit omkies? ",
  
  "Dont ever think badly about yourself omkies? you are special to me, YOU gave me my first experience in about everything. Dont worry because i will never ever leave you, it will be a sin to leave you. YOU are the reason why im always joyful. I am happy that my family is always happy for you too.",

  "You did everything that you could and you are tired, you are a very hardworking baby. I promise i will always be there for you through all the ups and downs, no matter what happens. if ever you feel tired just talk to me or run to me because i will forever be your tahanan.",
  
  "You made me realize my flaws and insecurities are something that i should not be worried about, THANK YOU FOR DOING YOUR BEST FOR ME.",

  "I have chosen this song because every one of this love songs always reminds me of you. You have made me think of you through my mind and soul, you have bewitched me with your personality and strengths. You are the reason why i am going up in life, without you i wouldve never made it at the top.",

  "I wanna see us together in a mountain looking at the clouds in switzerland, seeing beautiful clouds and terrains. I want to grow old with you and i want to do everything with you AND i want to explore around the world with you. I want to see us succesful and happy in the future with cats.",

  "I will forever choose you in every lifetime and in every dimensions, you will always be the one ill love. I will never stop til i get to see you in that beautiful long white dress and til i put a ring in your finger and say my vows.",

  "Thank you for saying yes my sweetheart.",

  "I love you."
  ];

  let msgIndex = 0;

  window.onload = function () {
    const title = document.querySelector(".title"); 
    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");
    const nextBtn = document.getElementById("nextBtn");
    const heartsContainer = document.getElementById("hearts");
    const bgMusic = document.getElementById("bgMusic");
    


    function makeYesBigger() {
      noCount++;

      let text = "Lah? Oh come on";

      for (let i = 0; i < noCount; i++) {
        text += " please";
      }

      title.textContent = text;

      size += 5;
      padX += 6;
      padY += 3;

      yesBtn.style.fontSize = size + "px";
      yesBtn.style.padding = padY + "px " + padX + "px";
    }

    noBtn.addEventListener("click", makeYesBigger);

    const container = document.querySelector(".container");
    const photoScene = document.getElementById("photoScene");

 yesBtn.addEventListener("click", function () {
  container.style.display = "none";
  photoScene.style.display = "flex";

  // ✅ PLAY music ONLY here
  bgMusic.currentTime = 0;
  bgMusic.play();

  msgIndex = 0;
  typeText();
});
  const chatBox = document.getElementById("chatBox");

chatBox.addEventListener("click", function () {
  if (nextBtn.style.display === "block") {
    msgIndex++;
    if (msgIndex < messages.length) {
      typeText();
    } else {
      nextBtn.style.display = "none"; // hide arrow after last message

      // ✅ Show final "I LOVE YOU" scene
      const finalScene = document.getElementById("finalScene");
      finalScene.style.display = "flex";


      // Start floating flowers
      const floatingFlowers = document.getElementById("floatingFlowers");
      function createFlower() {
        const flower = document.createElement("div");
        flower.classList.add("floatingFlower");
        const flowerEmojis = ["🌸","🌺","🌼","💐","🌷"];
        flower.textContent = flowerEmojis[Math.floor(Math.random()*flowerEmojis.length)];
        flower.style.left = Math.random() * 100 + "vw";
        flower.style.fontSize = 20 + Math.random()*30 + "px";
        flower.style.animationDuration = 4 + Math.random()*4 + "s";

        floatingFlowers.appendChild(flower);

        setTimeout(()=>flower.remove(), 8000);
      }

      setInterval(createFlower, 300);
    }
  }
});

    function createHeart() {
      const heart = document.createElement("div");

      heart.classList.add("heart");

      const layers = ["layer1", "layer2", "layer3"];

      const randomLayer =
        layers[Math.floor(Math.random() * layers.length)];

      heart.classList.add(randomLayer);

      heart.innerHTML = "❤";

      heart.style.left = Math.random() * 100 + "vw";

      heart.style.fontSize =
        10 + Math.random() * 30 + "px";

      heart.style.animationDuration =
        4 + Math.random() * 4 + "s";

      heartsContainer.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 8000);
    }

    setInterval(createHeart, 200);
  };


function typeText() {
  const box = document.getElementById("sorryText");
  const nextBtn = document.getElementById("nextBtn");
  const sound = document.getElementById("typeSound");

  let text = messages[msgIndex];
  let i = 0;

  box.textContent = "";
  nextBtn.style.display = "none";
  nextBtn.classList.remove("active");

  // ✅ START looping sound
  sound.volume = 0.3;
  sound.currentTime = 0;
  sound.loop = true;
  sound.play();

  function typing() {
    if (i < text.length) {
      box.textContent += text.charAt(i);
      i++;
      setTimeout(typing, 35);
    } else {
      // ✅ STOP looping sound properly
      sound.pause();
      sound.currentTime = 0;
      sound.loop = false;

      nextBtn.style.display = "block";
      nextBtn.classList.add("active");
    }
  }

  typing();
}
