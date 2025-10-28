         // --------happening worldwide dropdown effect------------


const worldBtn = document.getElementById("worldBtn");
    const worldDropped = document.getElementById("worldDropped");

    worldBtn.addEventListener("click", () => {
      const expanded = worldBtn.getAttribute("aria-expanded") === "true";
      worldBtn.setAttribute("aria-expanded", !expanded);
      worldDropped.classList.toggle("show");
    });

    document.addEventListener("click", (event) => {
      if (!worldBtn.contains(event.target) && !worldDropped.contains(event.target)) {
        worldBtn.setAttribute("aria-expanded", "false");
        worldDropped.classList.remove("show");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        worldBtn.setAttribute("aria-expanded", "false");
        worldDropped.classList.remove("show");
      }
    });


 // --------more resources dropdown effect------------

  (function(){
      const moreRes = document.querySelector('.more-res');
      const btn = document.getElementById('m-r');
      const content = document.getElementById('m-r-content');

      if(!btn || !content) {
        console.error('More resources: button or content not found.');
        return;
      }

      // toggle function (measures content height for smooth animation)
      function openDropdown(){
        btn.classList.add('open');
        content.classList.add('open');
        // set explicit maxHeight to content's scrollHeight so transition animates
        content.style.maxHeight = content.scrollHeight + 'px';
        btn.setAttribute('aria-expanded','true');
        content.setAttribute('aria-hidden','false');
      }

      function closeDropdown(){
        btn.classList.remove('open');
        content.classList.remove('open');
        // animate to 0
        content.style.maxHeight = '0';
        btn.setAttribute('aria-expanded','false');
        content.setAttribute('aria-hidden','true');
      }

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = btn.classList.contains('open');
        if(isOpen){
          closeDropdown();
        } else {
          // close other dropdowns if you have them (optional)
          // open this one
          openDropdown();
        }
      });

      // close when clicking outside
      document.addEventListener('click', (ev) => {
        if (!moreRes.contains(ev.target) && btn.classList.contains('open')) {
          closeDropdown();
        }
      });

      // close on Escape
      document.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape' && btn.classList.contains('open')) closeDropdown();
      });

      // optional: when transition ends and it's open, remove maxHeight so internal changes don't get clipped
      content.addEventListener('transitionend', (ev) => {
        if (ev.propertyName === 'max-height' && btn.classList.contains('open')) {
          content.style.maxHeight = content.scrollHeight + 'px'; // keep exact height
        }
      });

      // ---- debug helper (uncomment if needed) ----
      // console.log('More resources dropdown initialised');
    })();



     // --------circular progress bar---------

 document.querySelectorAll('.circle-bar').forEach((bar) => {
  const circle = bar.querySelector('.progress-bar');
  const text = bar.querySelector('.percent-text');
  const radius = circle.getAttribute('r');
  const circumference = 2 * Math.PI * radius;
  const targetPercent = 1; // set your value here (0–100)

  circle.style.strokeDasharray = circumference;
  circle.style.strokeDashoffset = circumference;

  // Animate circle
  setTimeout(() => {
    const offset = circumference - (targetPercent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
  }, 100);

  // Animate number
  let current = 0;
  const duration = 2000;
  const stepTime = Math.max(Math.floor(duration / targetPercent), 20);

  const counter = setInterval(() => {
    current++;
    text.textContent = current + "%";
    if (current >= targetPercent) {
      clearInterval(counter);
    }
  }, stepTime);
});

    

    


// -------left section-2-------------

 
    const section = document.getElementById("section2");
    const readMore = section.querySelector(".read-more");

    readMore.addEventListener("click", function (e) {
      e.preventDefault();
      section.classList.add("expanded"); // expand only once
    });


    // -------left section-3-------------
  

    const EMOJIS = ["💚","💐","🙏","❤️‍🩹","👏","✨"];
const reactions = Object.fromEntries(EMOJIS.map(e => [e, []]));
let currentEmoji = null;

const iconBtn = document.getElementById('iconBtn');
const popup = document.getElementById('popup');
const staticWrap = document.getElementById('staticEmojis');
const totalBadge = document.getElementById('totalBadge');

const overlay = document.getElementById('overlay');
const formModal = document.getElementById('formModal');
const chosenEmojiEl = document.getElementById('chosenEmoji');
const emailInput = document.getElementById('email');
const continueBtn = document.getElementById('continueBtn');
const closeForm = document.getElementById('closeForm');

const listModal = document.getElementById('listModal');
const listEmojiEl = document.getElementById('listEmoji');
const namesEl = document.getElementById('names');
const closeList = document.getElementById('closeList');

function buildUI(){
  // static emojis
  EMOJIS.forEach(emo=>{
    const span=document.createElement('span');
    span.className='emoji-btn';
    span.textContent=emo;
    span.addEventListener('click',()=>openList(emo));
    staticWrap.insertBefore(span, totalBadge);
  });
  // popup emojis
  EMOJIS.forEach(emo=>{
    const p=document.createElement('span');
    p.className='emoji-btn';
    p.textContent=emo;
    p.addEventListener('click',()=>openForm(emo));
    popup.appendChild(p);
  });
}
buildUI();

iconBtn.addEventListener('click', ()=>{
  popup.classList.toggle('active');
});

function openForm(emo){
  currentEmoji = emo;
  chosenEmojiEl.textContent = emo;
  showModal(formModal);
  popup.classList.remove('active');
  emailInput.value = '';
  setTimeout(()=>emailInput.focus(), 50);
}

function openList(emo){
  listEmojiEl.textContent = emo;
  fillList(emo);
  showModal(listModal);
}

function fillList(emo){
  const arr = reactions[emo];
  namesEl.innerHTML = arr.length
    ? arr.map((email,i)=>`<li>${i+1}. ${email}</li>`).join('')
    : '<li>No one has completed this action yet.</li>';
}

continueBtn.addEventListener('click', ()=>{
  const email = emailInput.value.trim();
  if(!email){
    emailInput.reportValidity();
    return;
  }
  if(currentEmoji){
    reactions[currentEmoji].push(email);
    updateTotal();
  }
  closeAll();
});

function updateTotal(){
  const total = EMOJIS.reduce((sum,emo)=> sum + reactions[emo].length, 0);
  totalBadge.textContent = total;
}

function showModal(which){
  overlay.classList.add('active');
  formModal.classList.add('hidden');
  listModal.classList.add('hidden');
  which.classList.remove('hidden');
  requestAnimationFrame(()=> which.classList.add('show'));
}

function closeAll(){
  overlay.classList.remove('active');
  formModal.classList.remove('show');
  listModal.classList.remove('show');
  setTimeout(()=>{
    formModal.classList.add('hidden');
    listModal.classList.add('hidden');
  }, 300);
}

closeForm.addEventListener('click', closeAll);
closeList.addEventListener('click', closeAll);
overlay.addEventListener('click', (e)=>{
  if(e.target === overlay) closeAll();
});

document.addEventListener('click', (e)=>{
  const bar = document.getElementById('bar');
  if(!bar.contains(e.target)){
    popup.classList.remove('active');
  }
});






// -------------------scroll-------------------

// ===== Scroll Feature: Active only on large screens (≥1024px) =====
(function () {
  const main = document.querySelector('.main');
  const left = document.querySelector('.left');
  const right = document.querySelector('.right');
  if (!main || !left || !right) return;

  let placeholder = null;
  let ticking = false;
  let scrollActive = false; // track whether scroll effect runs

  let originalLeft = 0;
  let originalWidth = 0;

  function createPlaceholderIfNeeded() {
    if (placeholder) return;
    placeholder = document.createElement('div');
    placeholder.className = 'right-placeholder';
    const rect = right.getBoundingClientRect();
    originalLeft = rect.left + window.scrollX;
    originalWidth = rect.width;
    placeholder.style.width = `${originalWidth}px`;
    placeholder.style.height = `${right.offsetHeight}px`;
    placeholder.style.display = 'block';
    placeholder.style.visibility = 'hidden';
    right.parentNode.insertBefore(placeholder, right);
  }

  function removePlaceholder() {
    if (placeholder) {
      placeholder.remove();
      placeholder = null;
    }
  }

  function resetRightToFlow() {
    removePlaceholder();
    right.style.position = '';
    right.style.top = '';
    right.style.left = '';
    right.style.width = '';
    right.style.bottom = '';
    right.style.zIndex = '';
    right.style.margin = '';
  }

  function stickRightFixed() {
    createPlaceholderIfNeeded();
    right.style.position = 'fixed';
    right.style.top = '0px';
    right.style.left = `${originalLeft}px`;
    right.style.width = `${originalWidth}px`;
    right.style.zIndex = '50';
  }

  function pinRightAbsolute(absoluteTopFromMain) {
    createPlaceholderIfNeeded();
    right.style.position = 'absolute';
    right.style.top = `${absoluteTopFromMain}px`;
    right.style.left = `${originalLeft - main.getBoundingClientRect().left}px`;
    right.style.width = `${originalWidth}px`;
  }

  function onScrollTick() {
    if (!scrollActive) return; // stop logic when inactive

    const scrollY = window.scrollY || window.pageYOffset;
    const mainRect = main.getBoundingClientRect();
    const mainTopGlobal = mainRect.top + scrollY;
    const leftRect = left.getBoundingClientRect();
    const leftBottomGlobal = leftRect.bottom + scrollY;
    const rightHeight = right.offsetHeight;

    const fixStart = mainTopGlobal;
    const fixEnd = leftBottomGlobal - rightHeight;

    if (scrollY < fixStart) resetRightToFlow();
    else if (scrollY >= fixStart && scrollY < fixEnd) stickRightFixed();
    else {
      const absoluteTopFromMain = Math.max(0, fixEnd - mainTopGlobal);
      pinRightAbsolute(absoluteTopFromMain);
    }
  }

  function scheduleScroll() {
    if (!scrollActive) return;
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        onScrollTick();
        ticking = false;
      });
    }
  }

  function handleResize() {
    const screenWidth = window.innerWidth;

    // 👇 Disable scroll completely below 1024px
    if (screenWidth < 1024) {
      scrollActive = false;
      resetRightToFlow();
      right.style.display = ''; // respect CSS media query (hide via CSS)
      return;
    }

    // Enable scroll for desktop only
    scrollActive = true;
    right.style.display = ''; // ensure visible
    onScrollTick();
  }

  window.addEventListener('load', handleResize);
  window.addEventListener('resize', handleResize);
  window.addEventListener('scroll', scheduleScroll, { passive: true });
  window.addEventListener('touchmove', scheduleScroll, { passive: true });
})();



    // ------------slide---------
    

      const track = document.getElementById('sliderTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;

    let index = 0;

    function updateSlider() {
      track.style.transform = `translateX(-${index * 100}%)`;
    }

    nextBtn.addEventListener('click', () => {
      index = (index + 1) % totalSlides; // loop back to start
      updateSlider();
    });

    prevBtn.addEventListener('click', () => {
      index = (index - 1 + totalSlides) % totalSlides; // loop back to last
      updateSlider();
    });







     (function () {
            const track = document.getElementById('sliderTrack');
            const originalSlides = Array.from(track.querySelectorAll('.slide'));
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');

            const style = getComputedStyle(document.documentElement);
            const slideW = parseInt(style.getPropertyValue('--slide-w')) || 250;
            const gap = parseInt(style.getPropertyValue('--gap')) || 35;
            const visible = parseInt(style.getPropertyValue('--visible')) || 4;
            const step = slideW + gap;
            const total = originalSlides.length;

            const firstClones = originalSlides.slice(0, visible).map(s => s.cloneNode(true));
            const lastClones = originalSlides.slice(total - visible, total).map(s => s.cloneNode(true));

            lastClones.forEach(clone => track.insertBefore(clone, track.firstChild));
            firstClones.forEach(clone => track.appendChild(clone));

            let currentIndex = visible;
            track.style.transition = 'none';
            track.style.transform = `translateX(${-currentIndex * step}px)`;
            track.getBoundingClientRect();
            track.style.transition = 'transform 0.45s ease';

            let isAnimating = false;

            function moveTo(index, withTransition = true) {
                track.style.transition = withTransition ? 'transform 0.45s ease' : 'none';
                track.style.transform = `translateX(${-index * step}px)`;
            }

            nextBtn.addEventListener('click', () => {
                if (isAnimating) return;
                isAnimating = true;
                currentIndex++;
                moveTo(currentIndex, true);
            });

            prevBtn.addEventListener('click', () => {
                if (isAnimating) return;
                isAnimating = true;
                currentIndex--;
                moveTo(currentIndex, true);
            });

            track.addEventListener('transitionend', (e) => {
                if (e.propertyName !== 'transform') return;
                const firstRealIndex = visible;
                const lastRealIndex = visible + total - 1;
                const afterLastCloneIndex = visible + total;

                if (currentIndex >= afterLastCloneIndex) {
                    currentIndex = firstRealIndex;
                    moveTo(currentIndex, false);
                    track.getBoundingClientRect();
                }

                if (currentIndex < firstRealIndex) {
                    currentIndex = total + currentIndex;
                    moveTo(currentIndex, false);
                    track.getBoundingClientRect();
                }

                setTimeout(() => { isAnimating = false; }, 20);
            });

            window.addEventListener('load', () => {
                track.getBoundingClientRect();
                moveTo(currentIndex, false);
            });

            window.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowRight') nextBtn.click();
                if (e.key === 'ArrowLeft') prevBtn.click();
            });

            window._slider = { track, step, visible, total, currentIndex };
        })();




        // --------donation protected button----------

          (function () {
      const btn = document.getElementById("donationPopupBtn");
      const overlay = document.getElementById("donationOverlay");
      const modal = document.getElementById("donationModal");
      const close = document.getElementById("donationClose");

      function openModal() {
        overlay.classList.add("active");
      }

      function closeModal() {
        overlay.classList.remove("active");
      }

      btn.addEventListener("click", openModal);
      close.addEventListener("click", closeModal);

      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal();
      });

      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
      });
    })();



    // ---------old updates a-tag-----------


      (function () {
      const trigger = document.getElementById("updatesTrigger");
      const overlay = document.getElementById("updatesOverlay");
      const modal = document.getElementById("updatesModal");
      const close = document.getElementById("updatesClose");

      function openModal(e) {
        e.preventDefault(); // stop link from navigating
        overlay.classList.add("active");
      }

      function closeModal() {
        overlay.classList.remove("active");
      }

      trigger.addEventListener("click", openModal);
      close.addEventListener("click", closeModal);

      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal();
      });

      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
      });
    })();








    // ------------carousel slide---------



    (function () {
  const track = document.querySelector('.reaper-track');
  const slides = Array.from(document.querySelectorAll('.reaper-slide'));
  const prevBtn = document.querySelector('.reaper-prev');
  const nextBtn = document.querySelector('.reaper-next');
  const indicatorsWrap = document.querySelector('.reaper-indicators');

  let index = 0;
  const total = slides.length;

  // create indicators
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'reaper-dot';
    if (i === 0) dot.classList.add('reaper-active');
    dot.addEventListener('click', () => moveTo(i));
    indicatorsWrap.appendChild(dot);
  });

  const dots = indicatorsWrap.querySelectorAll('.reaper-dot');

  function updateSlide() {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(d => d.classList.remove('reaper-active'));
    dots[index].classList.add('reaper-active');
  }

  function moveTo(i) {
    index = (i + total) % total;
    updateSlide();
  }

  prevBtn.addEventListener('click', () => moveTo(index - 1));
  nextBtn.addEventListener('click', () => moveTo(index + 1));
})();





    // -----------------media queiry hamburger--------------


   (function () {
      const hamburgerBtn = document.getElementById('hamburgerBtn');
      const sideMenu = document.getElementById('sideMenu');
      const closeBtn = document.getElementById('closeBtn');
      const overlay = document.getElementById('overlay');

      function openMenu() {
        sideMenu.classList.add('open');
        overlay.classList.add('show');
        document.body.classList.add('menu-open');
        sideMenu.setAttribute('aria-hidden', 'false');
        overlay.setAttribute('aria-hidden', 'false');
        hamburgerBtn.setAttribute('aria-expanded', 'true');
      }

      function closeMenu() {
        sideMenu.classList.remove('open');
        overlay.classList.remove('show');
        document.body.classList.remove('menu-open');
        sideMenu.setAttribute('aria-hidden', 'true');
        overlay.setAttribute('aria-hidden', 'true');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      }

      hamburgerBtn.addEventListener('click', openMenu);
      closeBtn.addEventListener('click', closeMenu);
      overlay.addEventListener('click', closeMenu);

      // close on Escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
      });

      // If user resizes outside the 768-1024 range, ensure menu is closed
      window.addEventListener('resize', () => {
        if (window.innerWidth < 768 || window.innerWidth > 1024) {
          closeMenu();
        }
      });

      // defensive: close menu if the page loads with width outside the range
      if (window.innerWidth < 768 || window.innerWidth > 1024) {
        closeMenu();
      }
    })();


    
// ---------------2nd ciclular pogress bar--------------

// function animateCircle(fillSelector, valueSelector, percent) {
//   const circle = document.querySelector(fillSelector);
//   const text = document.querySelector(valueSelector);
//   if (!circle || !text) return; // if not visible, skip

//   const radius = circle.r.baseVal.value;
//   const circumference = 2 * Math.PI * radius;
//   circle.style.strokeDasharray = circumference;
//   circle.style.strokeDashoffset = circumference;

//   let progress = 0;
//   const animation = setInterval(() => {
//     progress++;
//     const offset = circumference - (progress / 100) * circumference;
//     circle.style.strokeDashoffset = offset;
//     text.textContent = `${progress}%`;

//     if (progress >= percent) clearInterval(animation);
//   }, 20);
// }

// // Run based on screen size
// if (window.innerWidth > 1025) {
//   animateCircle(".main-progress-fill", "#main-progress-value", 75);
// } else if (window.innerWidth <= 1025 && window.innerWidth >= 769) {
//   animateCircle(".donation-progress-fill", "#donation-progress-value", 75);

// }



