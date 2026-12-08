const navLinks = document.querySelectorAll('.ul-list li a');
const sections = document.querySelectorAll('section');

function removeActive() {
  navLinks.forEach(link => link.parentElement.classList.remove('active'));
}

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    window.scrollTo({
      top: targetSection.offsetTop - 80, 
      behavior: 'smooth'
    });

    removeActive();
    link.parentElement.classList.add('active');
  });
});

window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      removeActive();
      const activeLink = document.querySelector(`.ul-list li a[href="#${section.id}"]`);
      if (activeLink) activeLink.parentElement.classList.add('active');
    }
  });

  if(window.scrollY > 500){
    backToTop.style.display = "flex";
  } else {
    backToTop.style.display = "none";
  }

  revealElements.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 150;

    if(elementTop < windowHeight - revealPoint){
      el.classList.add('active-reveal');
    }
  });
});

const revealElements = document.querySelectorAll('.home-container, .about-container, .projects-container, .services-container, .contact-content');
revealElements.forEach(el => el.classList.add('reveal'));

const backToTop = document.createElement('div');
backToTop.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
backToTop.id = "back-to-top";
document.body.appendChild(backToTop);

backToTop.style.cssText = `
  position: fixed;
  bottom: 40px;
  right: 40px;
  background: #474af0;
  color: white;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: none;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 1000;
  transition: transform 0.3s ease;
`;

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

backToTop.addEventListener('mouseover', () => backToTop.style.transform = 'scale(1.2)');
backToTop.addEventListener('mouseout', () => backToTop.style.transform = 'scale(1)');

const cards = document.querySelectorAll('.project-card, .c1, .service-card');
cards.forEach(card => {
  card.addEventListener('mouseenter', () => card.style.transform = 'translateY(-8px) scale(1.05)');
  card.addEventListener('mouseleave', () => card.style.transform = 'translateY(0) scale(1)');
});

const typingElement = document.querySelector('.info-home h3'); 
const words = ["Frontend Developer", "UI/UX Designer", "Web Enthusiast", "React Developer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function type() {
    const currentWord = words[wordIndex];
    let displayedText = currentWord.substring(0, charIndex);
    
    typingElement.innerHTML = displayedText + '<span class="cursor">|</span>';

    if (!isDeleting && charIndex < currentWord.length) {
        charIndex++;
        setTimeout(type, typingSpeed);
    } else if (isDeleting && charIndex > 0) {
        charIndex--;
        setTimeout(type, typingSpeed / 2);
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) {
            wordIndex = (wordIndex + 1) % words.length;
        }
        setTimeout(type, 1000);
    }
}

document.addEventListener('DOMContentLoaded', type);

document.addEventListener("DOMContentLoaded", () => {
  const loadingText = document.getElementById("loading-text");
  const mainIcon = document.querySelector(".main-icon");
  const subIcons = document.querySelectorAll(".sub-icons i");
  const designerText = document.getElementById("designer-text");
  const mainPage = document.getElementById("main-page");
  const loadingScreen = document.getElementById("loading-screen");

  function showElement(element, delay=0){
    setTimeout(() => {
      element.classList.remove("hidden");
      element.classList.add("fall");
    }, delay);
  }

  showElement(loadingText, 0);          
  showElement(mainIcon, 800);         
  subIcons.forEach((icon, idx) => {
    showElement(icon, 1600 + idx*400);  
  });
  showElement(designerText, 2800);    

  setTimeout(() => {
    if (loadingScreen) {
      loadingScreen.style.opacity = '0';
      setTimeout(() => loadingScreen.style.display='none', 500);
    }
    if (mainPage) {
      mainPage.classList.add("visible");
    }
  }, 4000);
});

const CHRONO_FPS_URL = "data:text/html;base64,PCFkb2N0eXBlIGh0bWw+PGh0bWw+PGhlYWQ+PG1ldGEgY2hhcnNldD0idXRmLTgiPjx0aXRsZT5DSFJPTk8tVk9JRCBGUFM8L3RpdGxlPjxzdHlsZT4qe21hcmdpbjowO3BhZGRpbmc6MDtib3gtc2l6aW5nOmJvcmRlci1ib3h9aHRtbCxib2R5e3dpZHRoOjEwMCU7aGVpZ2h0OjEwMCU7b3ZlcmZsb3c6aGlkZGVuO2JhY2tncm91bmQ6IzA1MDcwZH1jYW52YXN7ZGlzcGxheTpibG9jazt3aWR0aDoxMDB2dztoZWlnaHQ6MTAwdmg7aW1hZ2UtcmVuZGVyaW5nOnBpeGVsYXRlZDtjdXJzb3I6Y3Jvc3NoYWlyfTwvc3R5bGU+PC9oZWFkPjxib2R5PjxjYW52YXMgaWQ9ImMiPjwvY2FudmFzPjxzY3JpcHQ+KCgpPT57Y29uc3QgVz00MDAsSD0yMjUsYz1kb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYycpLHg9Yy5nZXRDb250ZXh0KCcyZCcpO2Mud2lkdGg9VztjLmhlaWdodD1IO2NvbnN0IE09W1sxLDEsMSwxLDEsMSwxLDEsMSwxLDEsMSwxLDEsMSwxXSxbMSwwLDAsMCwwLDAsMiwwLDAsMiwwLDAsMCwwLDAsMV0sWzEsMCwyLDIsMCwwLDAsMCwwLDAsMCwwLDIsMiwwLDFdLFsxLDAsMiwwLDAsMCwwLDIsMiwwLDAsMCwwLDIsMCwxXSxbMSwwLDAsMCwwLDIsMCwwLDAsMCwyLDAsMCwwLDAsMV0sWzEsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDFdLFsxLDIsMCwwLDIsMCwwLDEsMSwwLDAsMiwwLDAsMiwxXSxbMSwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMV0sWzEsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDFdLFsxLDIsMCwwLDIsMCwwLDEsMSwwLDAsMiwwLDAsMiwxXSxbMSwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMV0sWzEsMCwwLDAsMCwyLDAsMCwwLDAsMiwwLDAsMCwwLDFdLFsxLDAsMiwwLDAsMCwwLDIsMiwwLDAsMCwwLDIsMCwxXSxbMSwwLDIsMiwwLDAsMCwwLDAsMCwwLDAsMiwyLDAsMV0sWzEsMCwwLDAsMCwwLDIsMCwwLDIsMCwwLDAsMCwwLDFdLFsxLDEsMSwxLDEsMSwxLDEsMSwxLDEsMSwxLDEsMSwxXV07bGV0IGFjPW51bGw7ZnVuY3Rpb24gc25kKGYsZCx0PSdzcXVhcmUnLHY9LjA4KXt0cnl7aWYoIWFjKWFjPW5ldyh3aW5kb3cuQXVkaW9Db250ZXh0fHx3aW5kb3cud2Via2l0QXVkaW9Db250ZXh0KSgpO2lmKGFjLnN0YXRlPT09J3N1c3BlbmRlZCcpYWMucmVzdW1lKCk7Y29uc3Qgbz1hYy5jcmVhdGVPc2NpbGxhdG9yKCksZz1hYy5jcmVhdGVHYWluKCk7by50eXBlPXQ7by5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZixhYy5jdXJyZW50VGltZSk7by5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZShNYXRoLm1heCgzMCxmKi4zNSksYWMuY3VycmVudFRpbWUrZCk7Zy5nYWluLnNldFZhbHVlQXRUaW1lKHYsYWMuY3VycmVudFRpbWUpO2cuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKC4wMDEsYWMuY3VycmVudFRpbWUrZCk7by5jb25uZWN0KGcpO2cuY29ubmVjdChhYy5kZXN0aW5hdGlvbik7by5zdGFydCgpO28uc3RvcChhYy5jdXJyZW50VGltZStkKTt9Y2F0Y2goZSl7fX1sZXQgcHg9OCxweT04LGFuZz0wLGhwPTEwMCxjaHJvbm89MTAwLHNjb3JlPTAsd2F2ZT0xLGRlYWQ9MCxzdGFydGVkPTA7bGV0IHJlY29pbD0wLGZsYXNoPTAsaGl0TWFyaz0wLHNoYWtlPTAsZGFzaENkPTAsc2xvdz0wLGZvdks9MCxtc2c9JycsbXNnVD0wO2xldCBlbnRzPVtdLGtleXM9e30sekJ1Zj1uZXcgRmxvYXQzMkFycmF5KFcpO2Z1bmN0aW9uIG9wZW5TcG90KCl7Zm9yKGxldCBpPTA7aTw2MDtpKyspe2NvbnN0IGV4PTEuNStNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkqMTMpLGV5PTEuNStNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkqMTMpO2lmKE1bZXl8MF1bZXh8MF09PT0wJiZNYXRoLmh5cG90KGV4LXB4LGV5LXB5KT4zLjUpcmV0dXJuW2V4LGV5XTt9cmV0dXJuWzEuNSwxLjVdO31mdW5jdGlvbiBzcGF3bldhdmUoKXtlbnRzPWVudHMuZmlsdGVyKGU9PmUuaz09PSdiJ3x8ZS5rPT09J2gnKTtmb3IobGV0IGk9MDtpPDMrd2F2ZSoyO2krKyl7Y29uc3RbZXgsZXldPW9wZW5TcG90KCksdD1pJTM9PT0wPydzJzoncic7ZW50cy5wdXNoKHtrOnQseDpleCx5OmV5LGhwOnQ9PT0ncyc/MjozLGNkOjErTWF0aC5yYW5kb20oKSoyLGY6MH0pO31pZihlbnRzLmZpbHRlcihlPT5lLms9PT0nYicpLmxlbmd0aDwzKXtmb3IobGV0IGk9MDtpPDI7aSsrKXtjb25zdFtieCxieV09b3BlblNwb3QoKTtlbnRzLnB1c2goe2s6J2InLHg6YngseTpieSxocDoxLGY6MH0pO319bXNnPSdXQVZFICcrd2F2ZTttc2dUPTI7fWZ1bmN0aW9uIHJlc2V0KCl7c3RhcnRlZD0xO3B4PTg7cHk9ODthbmc9MDtocD0xMDA7Y2hyb25vPTEwMDtzY29yZT0wO3dhdmU9MTtkZWFkPTA7cmVjb2lsPTA7Zmxhc2g9MDtoaXRNYXJrPTA7c2hha2U9MDtkYXNoQ2Q9MDtzbG93PTA7Zm92Sz0wO2VudHM9W107c3Bhd25XYXZlKCk7fWZ1bmN0aW9uIGJsb2NrZWQobngsbnkpe2NvbnN0IHI9LjIyO3JldHVybiBNWyhueS1yKXwwXVsobngtcil8MF18fE1bKG55LXIpfDBdWyhueCtyKXwwXXx8TVsobnkrcil8MF1bKG54LXIpfDBdfHxNWyhueStyKXwwXVsobngrcil8MF07fWZ1bmN0aW9uIG1vdmVQKGR4LGR5KXtpZighYmxvY2tlZChweCtkeCxweSkpcHgrPWR4O2lmKCFibG9ja2VkKHB4LHB5K2R5KSlweSs9ZHk7fWZ1bmN0aW9uIGJvb20oYngsYnkpe3NuZCg5MCwuMjgsJ3Nhd3Rvb3RoJywuMTQpO3NoYWtlPS4zNTtmb3IoY29uc3QgZSBvZiBlbnRzKXtpZihlLmhwPjAmJihlLms9PT0ncid8fGUuaz09PSdzJ3x8ZS5rPT09J2InKSYmTWF0aC5oeXBvdChlLngtYngsZS55LWJ5KTwyLjcpe2UuaHAtPTQ7ZS5mPS4yO2lmKGUuaHA8PTApe3Njb3JlKz0xNTA7aWYoZS5rPT09J2InKXNldFRpbWVvdXQoKCk9PmJvb20oZS54LGUueSksNjApO319fX1mdW5jdGlvbiBzaG9vdCgpe2lmKCFzdGFydGVkfHxkZWFkKXtyZXNldCgpO3JldHVybjt9aWYocmVjb2lsPi4xMilyZXR1cm47cmVjb2lsPS4zNTtmbGFzaD0uMTI7c25kKDUyMCwuMSwnc2F3dG9vdGgnLC4wOSk7Y29uc3QgZHg9TWF0aC5jb3MoYW5nKSxkeT1NYXRoLnNpbihhbmcpO2xldCBiZXN0PW51bGwsYmVzdEQ9MWU5O2Zvcihjb25zdCBlIG9mIGVudHMpe2lmKGUuaHA8PTB8fGUuaz09PSdwJ3x8ZS5rPT09J2gnKWNvbnRpbnVlO2NvbnN0IHZ4PWUueC1weCx2eT1lLnktcHkscHJvaj12eCpkeCt2eSpkeTtpZihwcm9qPD0uMnx8cHJvaj49YmVzdEQpY29udGludWU7Y29uc3QgcGVycD1NYXRoLmFicyh2eCpkeS12eSpkeCk7aWYocGVycDwuMzYmJnByb2o8ekJ1ZltXPj4xXSsuMjUpe2Jlc3Q9ZTtiZXN0RD1wcm9qO319aWYoYmVzdCl7YmVzdC5ocC09MTtiZXN0LmY9LjE1O2hpdE1hcms9LjE4O3NuZCg4ODAsLjA2LCd0cmlhbmdsZScsLjA4KTtpZihiZXN0LmhwPD0wKXtpZihiZXN0Lms9PT0nYicpYm9vbShiZXN0LngsYmVzdC55KTtlbHNle3Njb3JlKz1iZXN0Lms9PT0ncyc/MTUwOjEwMDtpZihNYXRoLnJhbmRvbSgpPC4zKWVudHMucHVzaCh7azonaCcseDpiZXN0LngseTpiZXN0LnksaHA6MSxmOjB9KTt9fX19ZnVuY3Rpb24gZGFzaCgpe2lmKCFzdGFydGVkfHxkZWFkfHxkYXNoQ2Q+MClyZXR1cm47ZGFzaENkPTEuMjtmb3ZLPS4yMjtzbmQoMjYwLC4xMiwnc2luZScsLjA5KTtsZXQgbXg9MCxteT0wO2NvbnN0IGZ4PU1hdGguY29zKGFuZyksZnk9TWF0aC5zaW4oYW5nKSxyeD0tZnkscnk9Zng7aWYoa2V5cy5LZXlXfHxrZXlzLkFycm93VXApe214Kz1meDtteSs9Znl9aWYoa2V5cy5LZXlTfHxrZXlzLkFycm93RG93bil7bXgtPWZ4O215LT1meX1pZihrZXlzLktleUEpe214LT1yeDtteS09cnl9aWYoa2V5cy5LZXlEKXtteCs9cng7bXkrPXJ5fWlmKCFteCYmIW15KXtteD1meDtteT1meX1jb25zdCBsPU1hdGguaHlwb3QobXgsbXkpfHwxO2ZvcihsZXQgaT0wO2k8MTA7aSsrKW1vdmVQKChteC9sKSouMjIsKG15L2wpKi4yMik7fW9ua2V5ZG93bj1lPT57a2V5c1tlLmNvZGVdPTE7aWYoZS5jb2RlPT09J1NwYWNlJ3x8ZS5jb2RlLnN0YXJ0c1dpdGgoJ0Fycm93JykpZS5wcmV2ZW50RGVmYXVsdCgpO2lmKGUuY29kZT09PSdTcGFjZSd8fGUuY29kZT09PSdLZXlGJylzaG9vdCgpO2lmKGUuY29kZT09PSdLZXlFJ3x8ZS5jb2RlPT09J0tleVEnKWRhc2goKTtpZihlLmNvZGU9PT0nS2V5UicpcmVzZXQoKTt9O29ua2V5dXA9ZT0+e2tleXNbZS5jb2RlXT0wO307Yy5vbmNvbnRleHRtZW51PWU9PmUucHJldmVudERlZmF1bHQoKTtjLm9ubW91c2Vkb3duPWU9PntpZihjLnJlcXVlc3RQb2ludGVyTG9jayYmZG9jdW1lbnQucG9pbnRlckxvY2tFbGVtZW50IT09Yyl0cnl7Yy5yZXF1ZXN0UG9pbnRlckxvY2soKTt9Y2F0Y2goXyl7fWlmKGUuYnV0dG9uPT09MilrZXlzLlJNPTE7ZWxzZSBzaG9vdCgpO307b25tb3VzZXVwPWU9PntpZihlLmJ1dHRvbj09PTIpa2V5cy5STT0wO307b25tb3VzZW1vdmU9ZT0+e2lmKGRvY3VtZW50LnBvaW50ZXJMb2NrRWxlbWVudD09PWMpYW5nKz1lLm1vdmVtZW50WCouMDAyNjt9O2xldCBsdD1wZXJmb3JtYW5jZS5ub3coKTtmdW5jdGlvbiBsb29wKG5vdyl7Y29uc3QgZHQ9TWF0aC5taW4oLjA1LChub3ctbHQpLzEwMDApO2x0PW5vdztyZWNvaWw9TWF0aC5tYXgoMCxyZWNvaWwtZHQqMS44KTtmbGFzaD1NYXRoLm1heCgwLGZsYXNoLWR0KTtoaXRNYXJrPU1hdGgubWF4KDAsaGl0TWFyay1kdCk7c2hha2U9TWF0aC5tYXgoMCxzaGFrZS1kdCk7ZGFzaENkPU1hdGgubWF4KDAsZGFzaENkLWR0KTtmb3ZLPU1hdGgubWF4KDAsZm92Sy1kdCoxLjIpO2lmKG1zZ1Q+MCltc2dULT1kdDtpZihzdGFydGVkJiYhZGVhZCl7c2xvdz0oa2V5cy5TaGlmdExlZnR8fGtleXMuU2hpZnRSaWdodHx8a2V5cy5STSkmJmNocm9ubz4yPzE6MDtpZihzbG93KWNocm9ubz1NYXRoLm1heCgwLGNocm9uby1kdCozNCk7ZWxzZSBjaHJvbm89TWF0aC5taW4oMTAwLGNocm9ubytkdCoxNCk7Y29uc3QgZWR0PWR0KihzbG93Py4yMjoxKSxzcD0zLjQqZHQsZng9TWF0aC5jb3MoYW5nKSxmeT1NYXRoLnNpbihhbmcpLHJ4PS1meSxyeT1meDtpZihrZXlzLktleVd8fGtleXMuQXJyb3dVcCltb3ZlUChmeCpzcCxmeSpzcCk7aWYoa2V5cy5LZXlTfHxrZXlzLkFycm93RG93biltb3ZlUCgtZngqc3AsLWZ5KnNwKTtpZihrZXlzLktleUEpbW92ZVAoLXJ4KnNwLC1yeSpzcCk7aWYoa2V5cy5LZXlEKW1vdmVQKHJ4KnNwLHJ5KnNwKTtpZihrZXlzLkFycm93TGVmdClhbmctPTIuNCpkdDtpZihrZXlzLkFycm93UmlnaHQpYW5nKz0yLjQqZHQ7Zm9yKGNvbnN0IGUgb2YgZW50cyl7aWYoZS5ocDw9MCljb250aW51ZTtpZihlLmY+MCllLmYtPWR0O2NvbnN0IGR4PXB4LWUueCxkeT1weS1lLnksZD1NYXRoLmh5cG90KGR4LGR5KTtpZihlLms9PT0naCcpe2lmKGQ8LjYpe2hwPU1hdGgubWluKDEwMCxocCsyNSk7ZS5ocD0wO3NuZCg2NjAsLjEyLCdzaW5lJywuMDgpO319ZWxzZSBpZihlLms9PT0ncCcpe2NvbnN0IG54PWUueCtlLnZ4KmVkdCxueT1lLnkrZS52eSplZHQ7aWYoTVtueXwwXVtueHwwXSllLmhwPTA7ZWxzZXtlLng9bng7ZS55PW55O31pZihNYXRoLmh5cG90KHB4LWUueCxweS1lLnkpPC4zNSl7aHAtPTE0O2UuaHA9MDtzaGFrZT0uMjU7c25kKDEyMCwuMTUsJ3Nhd3Rvb3RoJywuMTIpO319ZWxzZSBpZihlLms9PT0ncid8fGUuaz09PSdzJyl7Y29uc3QgZXNwPShlLms9PT0ncic/MS44NTouOTUpKmVkdDtpZihkPihlLms9PT0ncyc/NC4yOi43KSl7Y29uc3Qgbng9ZS54KyhkeC9kKSplc3Asbnk9ZS55KyhkeS9kKSplc3A7aWYoIU1bZS55fDBdW254fDBdKWUueD1ueDtpZighTVtueXwwXVtlLnh8MF0pZS55PW55O31pZihlLms9PT0ncicmJmQ8LjY1JiZlLmNkPD0wKXtocC09MTI7ZS5jZD0uOTtzaGFrZT0uMjU7c25kKDEyMCwuMTUsJ3Nhd3Rvb3RoJywuMTIpO31lLmNkLT1lZHQ7aWYoZS5rPT09J3MnJiZlLmNkPD0wJiZkPDExKXtlLmNkPTIuMTtjb25zdCBwc3A9NC41O2VudHMucHVzaCh7azoncCcseDplLngseTplLnksdng6KGR4L2QpKnBzcCx2eTooZHkvZCkqcHNwLGhwOjEsZjowfSk7fX19ZW50cz1lbnRzLmZpbHRlcihlPT5lLmhwPjApO2lmKGhwPD0wKXtocD0wO2RlYWQ9MTtpZihkb2N1bWVudC5leGl0UG9pbnRlckxvY2spdHJ5e2RvY3VtZW50LmV4aXRQb2ludGVyTG9jaygpO31jYXRjaChfKXt9fWlmKCFlbnRzLnNvbWUoZT0+ZS5rPT09J3InfHxlLms9PT0ncycpKXt3YXZlKys7aHA9TWF0aC5taW4oMTAwLGhwKzIwKTtzcGF3bldhdmUoKTt9fWNvbnN0IGcxPXguY3JlYXRlTGluZWFyR3JhZGllbnQoMCwwLDAsSD4+MSk7ZzEuYWRkQ29sb3JTdG9wKDAsJyMwNTA4MTQnKTtnMS5hZGRDb2xvclN0b3AoMSxzbG93PycjMDgyNDM2JzonIzEyMTkyZScpO3guZmlsbFN0eWxlPWcxO3guZmlsbFJlY3QoMCwwLFcsSD4+MSk7Y29uc3QgZzI9eC5jcmVhdGVMaW5lYXJHcmFkaWVudCgwLEg+PjEsMCxIKTtnMi5hZGRDb2xvclN0b3AoMCwnIzBiMGUxOCcpO2cyLmFkZENvbG9yU3RvcCgxLCcjMTgyMDMzJyk7eC5maWxsU3R5bGU9ZzI7eC5maWxsUmVjdCgwLEg+PjEsVyxIPj4xKTtjb25zdCBzeD1zaGFrZT8oTWF0aC5yYW5kb20oKS0uNSkqODowLHN5PXNoYWtlPyhNYXRoLnJhbmRvbSgpLS41KSo2OjA7Y29uc3QgZm92PS42Nitmb3ZLLGR4PU1hdGguY29zKGFuZyksZHk9TWF0aC5zaW4oYW5nKSxwbHg9LWR5KmZvdixwbHk9ZHgqZm92O2ZvcihsZXQgY29sPTA7Y29sPFc7Y29sKyspe2NvbnN0IGNhbVg9Mipjb2wvVy0xLHJ4PWR4K3BseCpjYW1YLHJ5PWR5K3BseSpjYW1YO2xldCBteD1weHwwLG15PXB5fDA7Y29uc3QgZGR4PXJ4PT09MD8xZTk6TWF0aC5hYnMoMS9yeCksZGR5PXJ5PT09MD8xZTk6TWF0aC5hYnMoMS9yeSk7bGV0IHN0eCxzdHksc2R4LHNkeTtpZihyeDwwKXtzdHg9LTE7c2R4PShweC1teCkqZGR4O31lbHNle3N0eD0xO3NkeD0obXgrMS1weCkqZGR4O31pZihyeTwwKXtzdHk9LTE7c2R5PShweS1teSkqZGR5O31lbHNle3N0eT0xO3NkeT0obXkrMS1weCkqZGR5O31sZXQgaGl0PTAsc2lkZT0wLHN0PTA7d2hpbGUoIWhpdCYmc3QrKzwzMil7aWYoc2R4PHNkeSl7c2R4Kz1kZHg7bXgrPXN0eDtzaWRlPTA7fWVsc2V7c2R5Kz1kZHk7bXkrPXN0eTtzaWRlPTE7fWlmKG15Pj0wJiZteTwxNiYmbXg+PTAmJm14PDE2JiZNW215XVtteF0+MCloaXQ9TVtteV1bbXhdO31jb25zdCBwZD1NYXRoLm1heCguMSxzaWRlPT09MD9zZHgtZGR4OnNkeS1kZHkpO3pCdWZbY29sXT1wZDtjb25zdCBsaD0oSC9wZCl8MCx0b3A9KChILWxoKT4+MSkrc3k7Y29uc3Qgd3g9c2lkZT09PTA/cHkrcGQqcnk6cHgrcGQqcng7Y29uc3Qgc3RyaXBlPSgod3gtTWF0aC5mbG9vcih3eCkpKjh8MCklMj09PTA/MTouODU7Y29uc3Qgc2hhZGU9TWF0aC5tYXgoLjEyLE1hdGgubWluKDEsMi42LyhwZCsuNikpKSooc2lkZT8uNzg6MSkqc3RyaXBlO2lmKGhpdD09PTIpeC5maWxsU3R5bGU9J3JnYignKygzMCpzaGFkZXwwKSsnLCcrKDIxMCpzaGFkZXwwKSsnLCcrKDIzNSpzaGFkZXwwKSsnKSc7ZWxzZSB4LmZpbGxTdHlsZT0ncmdiKCcrKDcwKnNoYWRlfDApKycsJysoOTUqc2hhZGV8MCkrJywnKygxNzUqc2hhZGV8MCkrJyknO3guZmlsbFJlY3QoY29sLHRvcCwxLGxoKTt9Y29uc3QgaWRldD0xLyhwbHgqZHktZHgqcGx5KTtjb25zdCB2aXM9ZW50cy5tYXAoZT0+e2NvbnN0IGV4PWUueC1weCxleT1lLnktcHk7cmV0dXJue2UsZDI6ZXgqZXgrZXkqZXksdHg6aWRldCooZHkqZXgtZHgqZXkpLHR5OmlkZXQqKC1wbHkqZXgrcGx4KmV5KX07fSkuZmlsdGVyKHM9PnMudHk+LjE1KS5zb3J0KChhLGIpPT5iLmQyLWEuZDIpO2Zvcihjb25zdCBzIG9mIHZpcyl7Y29uc3QgZT1zLmUsc2N4PSgoVy8yKSooMStzLnR4L3MudHkpK3N4KXwwO2NvbnN0IHN6PU1hdGgubWluKEgqMS40LCgoSC9zLnR5KSooZS5rPT09J3AnfHxlLms9PT0naCc/LjQyOi44MikpfDApO2NvbnN0IHgwPXNjeC0oc3o+PjEpLHkwPShIPj4xKS0oc3o+PjEpKyhlLms9PT0naCd8fGUuaz09PSdiJz9zeiouMTg6MCkrc3k7Y29uc3QgY29sPWUuZj4wPycjZmZmJzplLms9PT0ncic/JyNmZjNiNWMnOmUuaz09PSdzJz8nI2Q5NDZlZic6ZS5rPT09J2InPycjZmI5MjNjJzplLms9PT0naCc/JyM0YWRlODAnOicjZmRlMDQ3Jztmb3IobGV0IGN4PU1hdGgubWF4KDAseDApO2N4PE1hdGgubWluKFcseDArc3opO2N4Kyspe2lmKHMudHk8ekJ1ZltjeF0pe3guZmlsbFN0eWxlPWNvbDt4LmZpbGxSZWN0KGN4LHkwLDEsc3opO2lmKGUuaz09PSdyJ3x8ZS5rPT09J3MnKXt4LmZpbGxTdHlsZT0nIzA5MGQxNic7aWYoTWF0aC5hYnMoY3gtc2N4KTxzeiouMjIpeC5maWxsUmVjdChjeCx5MCtzeiouMjIsMSxzeiouMTUpO319fX1jb25zdCB3eD0oVz4+MSkrc3grcmVjb2lsKjE4LHd5PUgtMzYrcmVjb2lsKjI2K3N5O2lmKGZsYXNoPjApe3guZmlsbFN0eWxlPScjZmVmMDhhJzt4LmJlZ2luUGF0aCgpO3guYXJjKHd4LTEyLHd5LTYsMTQsMCw3KTt4LmZpbGwoKTt9eC5maWxsU3R5bGU9JyMzMzQxNTUnO3guZmlsbFJlY3Qod3gtMTgsd3ktNCwzNiw0Mik7eC5maWxsU3R5bGU9JyMzOGJkZjgnO3guZmlsbFJlY3Qod3gtNix3eSs0LDEyLDIwKTt4LnN0cm9rZVN0eWxlPWhpdE1hcms+MD8nI2ZmM2I1Yyc6JyM1ZWVhZDQnO3gubGluZVdpZHRoPTE7eC5iZWdpblBhdGgoKTt4Lm1vdmVUbygoVz4+MSktNixIPj4xKTt4LmxpbmVUbygoVz4+MSktMixIPj4xKTt4Lm1vdmVUbygoVz4+MSkrMixIPj4xKTt4LmxpbmVUbygoVz4+MSkrNixIPj4xKTt4Lm1vdmVUbyhXPj4xLChIPj4xKS02KTt4LmxpbmVUbyhXPj4xLChIPj4xKS0yKTt4Lm1vdmVUbyhXPj4xLChIPj4xKSsyKTt4LmxpbmVUbyhXPj4xLChIPj4xKSs2KTt4LnN0cm9rZSgpO2NvbnN0IG1zPTM7eC5maWxsU3R5bGU9J3JnYmEoNSw4LDE2LC43KSc7eC5maWxsUmVjdCg2LDYsMTYqbXMsMTYqbXMpO2ZvcihsZXQgcj0wO3I8MTY7cisrKWZvcihsZXQgcT0wO3E8MTY7cSsrKWlmKE1bcl1bcV0pe3guZmlsbFN0eWxlPU1bcl1bcV09PT0yPycjMjJkM2VlJzonIzQ3NTU2OSc7eC5maWxsUmVjdCg2K3EqbXMsNityKm1zLG1zLG1zKTt9Zm9yKGNvbnN0IGUgb2YgZW50cyl7eC5maWxsU3R5bGU9ZS5rPT09J2InPycjZmI5MjNjJzplLms9PT0naCc/JyM0YWRlODAnOmUuaz09PSdwJz8nI2ZkZTA0Nyc6JyNmZjNiNWMnO3guZmlsbFJlY3QoNStlLngqbXMsNStlLnkqbXMsMiwyKTt9eC5maWxsU3R5bGU9JyNmZmYnO3guZmlsbFJlY3QoNStweCptcyw1K3B5Km1zLDMsMyk7eC5maWxsU3R5bGU9J3JnYmEoMCwwLDAsLjQ1KSc7eC5maWxsUmVjdCg2LEgtMjQsMTgwLDE4KTt4LmZpbGxTdHlsZT0nI2ZmM2I1Yyc7eC5maWxsUmVjdCg4LEgtMjEsaHAqLjg1LDUpO3guZmlsbFN0eWxlPScjMzhiZGY4Jzt4LmZpbGxSZWN0KDgsSC0xMyxjaHJvbm8qLjg1LDUpO3guZmlsbFN0eWxlPScjZTJmMWZmJzt4LmZvbnQ9J2JvbGQgMTBweCBtb25vc3BhY2UnO3guZmlsbFRleHQoJ1cnK3dhdmUrJyBQVFM6JytzY29yZSwxMDAsSC0xMSk7aWYoc2xvdyl7eC5zdHJva2VTdHlsZT0ncmdiYSg1NiwxODksMjQ4LC41KSc7eC5saW5lV2lkdGg9NDt4LnN0cm9rZVJlY3QoMiwyLFctNCxILTQpO31pZighc3RhcnRlZHx8ZGVhZCl7eC5maWxsU3R5bGU9J3JnYmEoNCw2LDEyLC43MiknO3guZmlsbFJlY3QoMCwwLFcsSCk7eC5maWxsU3R5bGU9JyM1ZWVhZDQnO3gudGV4dEFsaWduPSdjZW50ZXInO3guZm9udD0nYm9sZCAxOHB4IG1vbm9zcGFjZSc7eC5maWxsVGV4dChkZWFkPydHQU1FIE9WRVInOidDSFJPTk8tVk9JRCBGUFMnLFc+PjEsKEg+PjEpLTIyKTt4LmZpbGxTdHlsZT0nI2UyZjFmZic7eC5mb250PScxMXB4IG1vbm9zcGFjZSc7eC5maWxsVGV4dChkZWFkPydXQVZFICcrd2F2ZSsnIHwgU0NPUkUgJytzY29yZSsnIHwgQ0xJQ0sgT1IgUiBUTyBSRVRSWSc6J1dBU0QgTU9WRSB8IE1PVVNFL0FSUk9XUyBMT09LIHwgQ0xJQ0svU1BBQ0UgU0hPT1QnLFc+PjEsSD4+MSk7eC5maWxsVGV4dCgnU0hJRlQvUi1DTElDSyBTTE9XLU1PIHwgRSBCTElOSyBEQVNIIHwgU0hPT1QgT1JBTkdFIEJBUlJFTFMnLFc+PjEsKEg+PjEpKzE2KTt4LnRleHRBbGlnbj0nbGVmdCc7fWVsc2UgaWYobXNnVD4wKXt4LmZpbGxTdHlsZT0nIzVlZWFkNCc7eC50ZXh0QWxpZ249J2NlbnRlcic7eC5mb250PSdib2xkIDE0cHggbW9ub3NwYWNlJzt4LmZpbGxUZXh0KG1zZyxXPj4xLDMyKTt4LnRleHRBbGlnbj0nbGVmdCc7fXJlcXVlc3RBbmltYXRpb25GcmFtZShsb29wKTt9cmVxdWVzdEFuaW1hdGlvbkZyYW1lKGxvb3ApO30pKCk7PC9zY3JpcHQ+PC9ib2R5PjwvaHRtbD4=";

const playChronoBtn = document.getElementById("play-chrono-fps");
if (playChronoBtn) {
  playChronoBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const html = atob(CHRONO_FPS_URL.split(",")[1]);
    const blobUrl = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    const win = window.open(blobUrl, "_blank");
    if (!win) {
      window.location.href = blobUrl;
    }
  });
}

const copyChronoBtn = document.getElementById("copy-chrono-fps");
if (copyChronoBtn) {
  copyChronoBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    const original = copyChronoBtn.innerHTML;
    try {
      await navigator.clipboard.writeText(CHRONO_FPS_URL);
      copyChronoBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = CHRONO_FPS_URL;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      copyChronoBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
    }
    setTimeout(() => { copyChronoBtn.innerHTML = original; }, 1800);
  });
}

const PROJECT_GALLERIES = {
  "dungeon-dragon": {
    title: "C4 × Dungeon & Dragon — Interactive Experience",
    items: [
      {
        src: "images/dungeon-dragon-showcase.png",
        caption: "Desktop Showcase (Light Mode) — Curvilinear Sidebar, Promo Cutout & Glassmorphic Ticket Card"
      },
      {
        src: "images/dungeon-dragon-dark.png",
        caption: "Dark Mode · The Null World — Animated Celestial Kitsune, Email Session & Live Wallet"
      }
    ]
  },
  "google-calendar": {
    title: "Google Calendar Redesign",
    items: [
      {
        src: "images/google-calendar-redesign.png",
        caption: "Weekly Schedule Overview — Dark Glassmorphism Dashboard, Invitations & Upcoming Event Card"
      },
      {
        src: "images/google-calendar-event.png",
        caption: "Event Details & Live Timeline — Real-Time Clock Line & Interactive Schedule Panel"
      },
      {
        src: "images/google-calendar-mobile.png",
        caption: "Mobile Responsive View — Dedicated Vertical Layout for Compact Screens"
      }
    ]
  }
};

const galleryModal = document.getElementById("gallery-modal");
const galleryTitle = document.getElementById("gallery-title");
const galleryCounter = document.getElementById("gallery-counter");
const galleryImage = document.getElementById("gallery-image");
const galleryCaption = document.getElementById("gallery-caption");
const galleryThumbs = document.getElementById("gallery-thumbs");
let currentGallery = null;
let currentGalleryIndex = 0;

function renderGalleryFrame() {
  if (!currentGallery || !galleryModal) return;
  const item = currentGallery.items[currentGalleryIndex];
  galleryTitle.textContent = currentGallery.title;
  galleryCounter.textContent = `${currentGalleryIndex + 1} / ${currentGallery.items.length}`;
  galleryImage.src = item.src;
  galleryImage.alt = item.caption;
  galleryCaption.textContent = item.caption;
  galleryThumbs.innerHTML = "";
  currentGallery.items.forEach((entry, idx) => {
    const thumb = document.createElement("img");
    thumb.src = entry.src;
    thumb.alt = entry.caption;
    if (idx === currentGalleryIndex) thumb.classList.add("active");
    thumb.addEventListener("click", () => {
      currentGalleryIndex = idx;
      renderGalleryFrame();
    });
    galleryThumbs.appendChild(thumb);
  });
}

function openGallery(key) {
  const data = PROJECT_GALLERIES[key];
  if (!data || !galleryModal) return;
  currentGallery = data;
  currentGalleryIndex = 0;
  renderGalleryFrame();
  galleryModal.classList.add("open");
  galleryModal.setAttribute("aria-hidden", "false");
}

function closeGallery() {
  if (!galleryModal) return;
  galleryModal.classList.remove("open");
  galleryModal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".gallery-trigger").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    const key = el.getAttribute("data-gallery");
    if (key) openGallery(key);
  });
});

if (galleryModal) {
  galleryModal.querySelector(".gallery-close")?.addEventListener("click", closeGallery);
  galleryModal.querySelector(".gallery-backdrop")?.addEventListener("click", closeGallery);
  galleryModal.querySelector(".gallery-prev")?.addEventListener("click", () => {
    if (!currentGallery) return;
    currentGalleryIndex = (currentGalleryIndex - 1 + currentGallery.items.length) % currentGallery.items.length;
    renderGalleryFrame();
  });
  galleryModal.querySelector(".gallery-next")?.addEventListener("click", () => {
    if (!currentGallery) return;
    currentGalleryIndex = (currentGalleryIndex + 1) % currentGallery.items.length;
    renderGalleryFrame();
  });
  document.addEventListener("keydown", (e) => {
    if (!galleryModal.classList.contains("open")) return;
    if (e.key === "Escape") closeGallery();
    if (e.key === "ArrowLeft") {
      currentGalleryIndex = (currentGalleryIndex - 1 + currentGallery.items.length) % currentGallery.items.length;
      renderGalleryFrame();
    }
    if (e.key === "ArrowRight") {
      currentGalleryIndex = (currentGalleryIndex + 1) % currentGallery.items.length;
      renderGalleryFrame();
    }
  });
}
