document.addEventListener('DOMContentLoaded', () => {
  
  // Announcement Card Button logic
  const actionButtons = document.querySelectorAll('.card-action-btn');
  actionButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const buttonText = e.target.innerText;
      if (buttonText === 'Report Issue') {
        console.log('Redirecting to Bug Report page...');
      } else if (buttonText === 'Read Rules') {
        console.log('Redirecting to Rules page...');
      }
    });
  });

  // Discussion Join Buttons
  const joinButtons = document.querySelectorAll('.join-btn');
  joinButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const btn = e.target;
      if (btn.innerText === 'Join') {
        btn.innerText = 'Joined';
        btn.style.background = '#10b981';
        btn.style.color = '#ffffff';
      } else {
        btn.innerText = 'Join';
        btn.style.background = '#ffffff';
        btn.style.color = '#0b0b0e';
      }
    });
  });

  // Profile Dropdown Functionality
  const avatarTrigger = document.getElementById('profile-avatar-trigger');
  const dropdownMenu = document.getElementById('profile-dropdown-menu');

  if (avatarTrigger && dropdownMenu) {
    avatarTrigger.addEventListener('click', (event) => {
      event.stopPropagation(); 
      const isActive = dropdownMenu.classList.toggle('is-active');
      avatarTrigger.setAttribute('aria-expanded', isActive);
    });

    document.addEventListener('click', (event) => {
      const clickedInsideTrigger = event.target.closest('#profile-avatar-trigger');
      const clickedInsideMenu = dropdownMenu.contains(event.target);

      if (!clickedInsideMenu && !clickedInsideTrigger) {
        dropdownMenu.classList.remove('is-active');
        avatarTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }
});

// Copy to Clipboard Utility
window.copyToClipboard = function(event) {
  const copyText = document.getElementById("myInviteLink");
  if (!copyText) return;
  
  navigator.clipboard.writeText(copyText.value);
  
  const btn = event.target;
  const originalText = btn.innerText;
  btn.innerText = "Copied!";
  
  setTimeout(() => {
    btn.innerText = originalText;
  }, 2000);
}
