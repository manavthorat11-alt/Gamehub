window.handleGameImageError = (img) => {
  img.style.display = 'none';
  const container = img.parentElement;
  if (container) {
    const emblem = container.querySelector('.game-emblem-wrapper');
    const title = container.querySelector('.game-cover-title');
    if (emblem) emblem.style.display = 'flex';
    if (title) title.style.display = 'block';
  }
};

document.addEventListener('DOMContentLoaded', () => {
  
  // --- MOBILE NAVIGATION TOGGLE ---
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      // Animation on mobile toggle button lines
      const spans = mobileToggle.querySelectorAll('span');
      if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    // Close menu when clicking links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }

  // --- SCROLL ACTIVE LINK & SCROLLED NAVBAR ---
  const header = document.getElementById('site-header');
  const sections = document.querySelectorAll('section[id]');

  const handleScrollEffects = () => {
    // Header scrolled state
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active link highlighting
    let scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  };

  window.addEventListener('scroll', handleScrollEffects);
  handleScrollEffects(); // Trigger once on mount

  // --- SCROLL-TRIGGERED REVEAL ANIMATION ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- GAMES DATABASE ---
  const gamesList = [
    {
      id: 1,
      title: "Marvel's Spider-Man 2",
      genre: "action",
      players: "Single Player",
      rating: 5,
      image: "https://media.rawg.io/media/games/5e4/5e449df5fa715873bf92a54359eb3687.jpg",
      bg: "linear-gradient(135deg, #1f0505 0%, #b81414 100%)",
      iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#ff4a4a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emblem-svg">
        <path d="M32 4 L32 60 M4 32 L60 32 M12 12 L52 52 M52 12 L12 52" stroke="#ff2222" stroke-width="0.75" opacity="0.35"/>
        <path d="M32 18 A14 14 0 0 0 18 32 A14 14 0 0 0 32 46 A14 14 0 0 0 46 32 A14 14 0 0 0 32 18 Z" stroke="#ff2222" stroke-width="0.75" opacity="0.35"/>
        <path d="M32 20 L32 44 M32 26 C30 20 22 24 22 32 C22 38 28 40 32 42 C36 40 42 38 42 32 C42 24 34 20 32 26 Z" fill="#ff1111" stroke="#fff" stroke-width="1.5"/>
        <path d="M22 32 Q14 30 10 24 M22 36 Q12 38 8 46 M42 32 Q50 30 54 24 M42 36 Q52 38 56 46" stroke="#fff" stroke-width="1.5"/>
      </svg>`,
      desc: "Swing, jump, and utilize the new Web Wings to travel across Marvel's New York, switching between Peter Parker and Miles Morales."
    },
    {
      id: 2,
      title: "EA Sports FC 24",
      genre: "sports",
      players: "1-4 Players (Co-op)",
      rating: 5,
      image: "https://cdn.akamai.steamstatic.com/steam/apps/2195250/library_600x900.jpg",
      bg: "linear-gradient(135deg, #021a0c 0%, #0ca34a 100%)",
      iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#22ff82" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emblem-svg">
        <circle cx="32" cy="32" r="24" stroke="#22ff82" stroke-width="2"/>
        <circle cx="32" cy="32" r="8" stroke="#22ff82" stroke-width="1.5"/>
        <path d="M32 8 L32 24 M32 40 L32 56 M8 32 L24 32 M40 32 L56 32" stroke="#22ff82" stroke-width="1.5"/>
        <path d="M15 15 L23 23 M49 15 L41 23 M15 49 L23 41 M49 49 L41 41" stroke="#22ff82" stroke-width="1.5"/>
      </svg>`,
      desc: "Experience the next chapter of football gaming with HyperMotionV, PlayStyles optimized by Opta, and a revolutionized Frostbite Engine."
    },
    {
      id: 3,
      title: "Tekken 8",
      genre: "fighting",
      players: "1-2 Players (Co-op)",
      rating: 5,
      image: "https://cdn.akamai.steamstatic.com/steam/apps/1778820/library_600x900.jpg",
      bg: "linear-gradient(135deg, #180229 0%, #760cb8 100%)",
      iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#c05eff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emblem-svg">
        <path d="M20 38 L20 24 C20 20 28 18 32 24 C36 18 44 20 44 24 L44 38 M20 32 L44 32" stroke="#c05eff" stroke-width="2.5" />
        <path d="M12 12 L24 24 L18 26 L32 44 M52 12 L40 24 L46 26 L32 44" stroke="#ffea00" stroke-width="2" />
      </svg>`,
      desc: "Get ready for the next-generation fighter featuring redesigned characters, aggressive mechanics, and stunning Unreal Engine 5 visual details."
    },
    {
      id: 4,
      title: "Mortal Kombat 1",
      genre: "fighting",
      players: "1-2 Players (Co-op)",
      rating: 5,
      image: "https://cdn.akamai.steamstatic.com/steam/apps/1971870/library_600x900.jpg",
      bg: "linear-gradient(135deg, #2b1402 0%, #9e510a 100%)",
      iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#ffa622" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emblem-svg">
        <circle cx="32" cy="32" r="26" stroke="#ffa622" stroke-width="2" />
        <path d="M20 44 C20 44 24 30 36 28 C42 27 46 20 42 14 C36 20 30 26 24 26 C18 26 12 36 20 44 Z" fill="#ffa622" />
        <path d="M32 32 C36 34 40 30 44 32 C48 34 44 46 32 46 C24 46 20 38 32 32 Z" fill="#ffa622" />
      </svg>`,
      desc: "Discover a reborn Mortal Kombat Universe created by the Fire God Liu Kang. Experience new fighting mechanics and gruesome fatalities."
    },
    {
      id: 5,
      title: "Grand Theft Auto V (PS5)",
      genre: "action",
      players: "Single / Online Co-op",
      rating: 5,
      image: "https://cdn.akamai.steamstatic.com/steam/apps/271590/library_600x900.jpg",
      bg: "linear-gradient(135deg, #021f13 0%, #0b8f5c 100%)",
      iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#22ffb0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emblem-svg">
        <rect x="8" y="14" width="48" height="36" rx="4" stroke="#22ffb0" stroke-width="2"/>
        <path d="M32 8 L32 56 M24 22 C24 22 28 18 32 18 C38 18 38 26 32 28 C26 30 26 38 32 38 C38 38 40 34 40 34" stroke="#22ffb0" stroke-width="3" />
      </svg>`,
      desc: "Explore Los Santos with up to 4K resolution, 60 frames per second, HDR options, ray tracing, and faster loading times."
    },
    {
      id: 6,
      title: "Elden Ring",
      genre: "action",
      players: "Single / Online Co-op",
      rating: 5,
      image: "https://cdn.akamai.steamstatic.com/steam/apps/1245620/library_600x900.jpg",
      bg: "linear-gradient(135deg, #17130a 0%, #7a632a 100%)",
      iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#ffd700" stroke-width="2.5" class="emblem-svg">
        <circle cx="32" cy="24" r="14" stroke="#ffd700" />
        <circle cx="23" cy="38" r="14" stroke="#ffd700" />
        <circle cx="41" cy="38" r="14" stroke="#ffd700" />
        <line x1="32" y1="4" x2="32" y2="60" stroke="#ffd700" stroke-width="1.5" />
        <path d="M10 46 C20 32 44 32 54 46" stroke="#ffd700" stroke-width="2" />
      </svg>`,
      desc: "Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between."
    },
    {
      id: 7,
      title: "Gran Turismo 7",
      genre: "racing",
      players: "1-2 Players (Co-op)",
      rating: 5,
      image: "https://media.rawg.io/media/games/a23/a232759e5140e6c27fc582d966e33bdc.jpg",
      bg: "linear-gradient(135deg, #021721 0%, #0b6c91 100%)",
      iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#3bc7ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emblem-svg">
        <circle cx="32" cy="32" r="24" stroke="#3bc7ff" stroke-dasharray="4,4" />
        <path d="M32 32 L50 20" stroke="#3bc7ff" stroke-width="3" />
        <circle cx="32" cy="32" r="4" fill="#fff" />
        <path d="M16 44 L48 44 M24 40 L40 40" stroke="#3bc7ff" stroke-width="1.5" />
      </svg>`,
      desc: "The Real Driving Simulator. Whether you're a competitive racer, collector, fine-tuner, or designer—find your line in GT7."
    },
    {
      id: 8,
      title: "WWE 2K24",
      genre: "sports",
      players: "1-4 Players (Co-op)",
      rating: 5,
      image: "https://cdn.akamai.steamstatic.com/steam/apps/2315690/library_600x900.jpg",
      bg: "linear-gradient(135deg, #1f0210 0%, #8c0c4e 100%)",
      iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#ff5eba" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emblem-svg">
        <path d="M8 24 L20 16 L32 20 L44 16 L56 24 L50 48 L14 48 Z" stroke="#ff5eba" stroke-width="2"/>
        <path d="M26 28 L32 38 L38 28" stroke="#ff5eba" stroke-width="2" />
        <line x1="8" y1="36" x2="56" y2="36" stroke="#ff5eba" stroke-width="1.5"/>
      </svg>`,
      desc: "A gripping retelling of WrestleMania's greatest moments. Features match types like Guest Referee, Ambulance, Casket, and Gauntlet."
    },
    {
      id: 9,
      title: "It Takes Two",
      genre: "co-op",
      players: "2 Players (Only Co-op)",
      rating: 5,
      image: "https://cdn.akamai.steamstatic.com/steam/apps/1426210/library_600x900.jpg",
      bg: "linear-gradient(135deg, #1d022b 0%, #890ca1 100%)",
      iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#ff6bff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emblem-svg">
        <rect x="12" y="24" width="20" height="20" rx="2" stroke="#ff6bff" />
        <rect x="28" y="16" width="20" height="20" rx="2" stroke="#ff6bff" />
        <circle cx="28" cy="28" r="4" fill="#ff6bff" />
      </svg>`,
      desc: "Embark on the craziest journey of your life in this genre-bending platform adventure built purely for two-player split-screen fun."
    },
    {
      id: 10,
      title: "God of War Ragnarök",
      genre: "action",
      players: "Single Player",
      rating: 5,
      image: "https://cdn.akamai.steamstatic.com/steam/apps/2322010/library_600x900.jpg",
      bg: "linear-gradient(135deg, #03141f 0%, #257499 100%)",
      iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#68d2ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emblem-svg">
        <path d="M18 42 C14 38 12 28 20 20 C28 12 36 12 44 20 C52 28 50 38 46 42 M14 46 L50 46" stroke="#68d2ff" stroke-width="2.5" />
        <path d="M32 12 L32 46" stroke="#68d2ff" stroke-width="1.5" stroke-dasharray="2,2"/>
      </svg>`,
      desc: "Kratos and Atreus must journey to each of the Nine Realms in search of answers as Asgardian forces prepare for a prophesied battle."
    },
    {
      id: 11,
      title: "Hogwarts Legacy",
      genre: "action",
      players: "Single Player",
      rating: 4,
      image: "https://cdn.akamai.steamstatic.com/steam/apps/990080/library_600x900.jpg",
      bg: "linear-gradient(135deg, #0b051f 0%, #4c189c 100%)",
      iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#a366ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emblem-svg">
        <path d="M14 48 L50 14" stroke="#a366ff" stroke-width="3"/>
        <circle cx="48" cy="12" r="1.5" fill="#fff"/>
        <path d="M42 8 Q46 12 50 8 Q46 12 42 8" stroke="#fff" stroke-width="1"/>
        <path d="M46 16 Q50 12 54 16 Q50 12 46 16" stroke="#fff" stroke-width="1"/>
      </svg>`,
      desc: "An immersive, open-world action RPG set in the world introduced in the Harry Potter books. Decide the fate of the wizarding world."
    },
    {
      id: 12,
      title: "Call of Duty: MW III",
      genre: "action",
      players: "Single / Online Co-op",
      rating: 4,
      image: "https://cdn.akamai.steamstatic.com/steam/apps/1938090/library_600x900.jpg",
      bg: "linear-gradient(135deg, #151c05 0%, #546b15 100%)",
      iconSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="#bfff3b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emblem-svg">
        <circle cx="32" cy="32" r="16" stroke="#bfff3b" stroke-width="2"/>
        <circle cx="32" cy="32" r="6" stroke="#bfff3b" stroke-width="1.5"/>
        <path d="M32 8 L32 20 M32 44 L32 56 M8 32 L20 32 M44 32 L56 32" stroke="#bfff3b" stroke-width="2"/>
      </svg>`,
      desc: "Adapt or die in a fight against the ultimate threat. Captain Price and Task Force 141 face the ultranationalist Vladimir Makarov."
    }
  ];

  const gamesGrid = document.getElementById('games-grid');
  const searchInput = document.getElementById('games-search');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const bookingGameSelect = document.getElementById('booking-game');

  // Populate booking game dropdown list
  if (bookingGameSelect) {
    // Clear and add default option
    bookingGameSelect.innerHTML = '<option value="">Select a Game Preference (Optional)</option>';
    // Sort games alphabetically
    const sortedGames = [...gamesList].sort((a, b) => a.title.localeCompare(b.title));
    sortedGames.forEach(game => {
      const option = document.createElement('option');
      option.value = game.title;
      option.textContent = game.title;
      bookingGameSelect.appendChild(option);
    });
  }

  // Render Games Function
  const renderGames = (filteredList) => {
    if (!gamesGrid) return;
    
    gamesGrid.innerHTML = '';
    
    if (filteredList.length === 0) {
      gamesGrid.innerHTML = `
        <div class="no-games-found reveal revealed">
          <div class="no-games-icon">🎮</div>
          <h3>No games matching search</h3>
          <p style="color: var(--text-dim); margin-top: 10px;">Try searching for another title or choosing a different genre tab.</p>
        </div>
      `;
      return;
    }
    
    filteredList.forEach(game => {
      // Build stars string
      let stars = '';
      for (let i = 0; i < 5; i++) {
        stars += i < game.rating ? '★' : '☆';
      }

      const gameCard = document.createElement('div');
      gameCard.className = 'game-card reveal revealed';
      gameCard.setAttribute('data-id', game.id);
      
      gameCard.innerHTML = `
        <div class="game-image-container" style="background: ${game.bg}; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%;">
          <span class="game-genre-tag">${game.genre}</span>
          
          <!-- Realistic Cover Image -->
          <img src="${game.image}" alt="${game.title}" class="game-poster" onerror="handleGameImageError(this)">
          
          <!-- Vector Emblem Representation (Fallback if image fails) -->
          <div class="game-emblem-wrapper" style="display: none;">
            ${game.iconSvg}
          </div>
          
          <!-- Default Card Title (static on cover, fallback if image fails) -->
          <h3 class="game-cover-title" style="display: none;">${game.title}</h3>
          
          <!-- Dynamic Hover details sheet -->
          <div class="game-card-overlay">
            <h3 class="game-title">${game.title}</h3>
            <div class="game-meta">
              <span class="game-players">👥 ${game.players}</span>
              <span class="game-rating">${stars}</span>
            </div>
            <p class="game-desc">${game.desc}</p>
            <a href="#booking" class="game-cta-click game-cta">Book Console Now</a>
          </div>
        </div>
      `;

      // Quick book trigger on card click
      const bookBtn = gameCard.querySelector('.game-cta-click');
      if (bookBtn) {
        bookBtn.addEventListener('click', (e) => {
          if (bookingGameSelect) {
            bookingGameSelect.value = game.title;
            // Trigger update on form
            calculateBookingCost();
          }
        });
      }

      gamesGrid.appendChild(gameCard);
    });
  };

  // Initial render of all games
  renderGames(gamesList);

  // Search & Filter Logic
  let activeGenre = 'all';
  let searchQuery = '';

  const filterAndSearchGames = () => {
    const filtered = gamesList.filter(game => {
      const matchesGenre = activeGenre === 'all' || game.genre === activeGenre;
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            game.desc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesGenre && matchesSearch;
    });
    renderGames(filtered);
  };

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      filterAndSearchGames();
    });
  }

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeGenre = tab.getAttribute('data-genre');
      filterAndSearchGames();
    });
  });

  // --- BOOKING ESTIMATOR & FORM CALCULATOR ---
  const bookingForm = document.getElementById('ps5-booking-form');
  const inputDuration = document.getElementById('booking-duration');
  const inputSetup = document.getElementById('booking-setup');
  const inputPlayers = document.getElementById('booking-players');

  // Outputs
  const calcBaseRate = document.getElementById('calc-base-rate');
  const calcHours = document.getElementById('calc-hours');
  const calcSubtotal = document.getElementById('calc-subtotal');
  const calcPlayersCount = document.getElementById('calc-players-count');
  const calcMultiplayerFee = document.getElementById('calc-multiplayer-fee');
  const calcDiscountRow = document.getElementById('calc-discount-row');
  const calcDiscount = document.getElementById('calc-discount');
  const calcTotal = document.getElementById('calc-total');

  const calculateBookingCost = () => {
    if (!inputDuration || !inputSetup || !inputPlayers) return;

    const durationVal = inputDuration.value;
    const setupVal = inputSetup.value;
    const playersVal = parseInt(inputPlayers.value) || 1;

    let hourlyRate = 100; // Default Standard Station
    let rateText = "₹100/hr";
    
    if (setupVal === 'vip') {
      hourlyRate = 150; // VIP Station
      rateText = "₹150/hr";
    }

    if (calcBaseRate) calcBaseRate.textContent = rateText;

    let durationHours = 1;
    let specialPassName = "";
    let baseCost = 0;
    let isSpecialPass = false;

    // Check for special packages or parse hourly values
    if (durationVal === 'daypass') {
      baseCost = 500; // Flat price
      specialPassName = "Day Pass (6 Hrs)";
      durationHours = 6;
      isSpecialPass = true;
    } else if (durationVal === 'nightowl') {
      baseCost = 700; // Flat price
      specialPassName = "Night Owl Pass (10 Hrs)";
      durationHours = 10;
      isSpecialPass = true;
    } else {
      durationHours = parseInt(durationVal) || 1;
      baseCost = hourlyRate * durationHours;
    }

    if (calcHours) {
      calcHours.textContent = isSpecialPass ? specialPassName : `${durationHours} Hour${durationHours > 1 ? 's' : ''}`;
    }
    if (calcSubtotal) {
      calcSubtotal.textContent = `₹${baseCost}`;
    }

    // Multiplayer Fee: Extra Controllers.
    // +₹30 per hour for each additional player (DualSense battery, seating, wear & tear)
    // For flat passes, multiplayer fee is a flat additions: Day Pass +₹100 per extra player, Night Owl +₹150 per extra player
    let multiplayerFee = 0;
    const extraPlayers = playersVal - 1;

    if (extraPlayers > 0) {
      if (durationVal === 'daypass') {
        multiplayerFee = 100 * extraPlayers;
      } else if (durationVal === 'nightowl') {
        multiplayerFee = 150 * extraPlayers;
      } else {
        multiplayerFee = 30 * durationHours * extraPlayers;
      }
    }

    if (calcPlayersCount) {
      calcPlayersCount.textContent = `${playersVal} Gamer${playersVal > 1 ? 's' : ''} (${extraPlayers} Extra)`;
    }
    if (calcMultiplayerFee) {
      calcMultiplayerFee.textContent = `+₹${multiplayerFee}`;
    }

    // Calculate Discounts (only apply to standard hourly rates, not pre-discounted special passes)
    let subtotalWithMultiplayer = baseCost + multiplayerFee;
    let discountAmount = 0;
    let discountPercent = 0;

    if (!isSpecialPass) {
      if (durationHours === 2) {
        discountPercent = 5;
      } else if (durationHours === 3) {
        discountPercent = 10;
      } else if (durationHours >= 4) {
        discountPercent = 15;
      }
      
      if (discountPercent > 0) {
        discountAmount = Math.round(subtotalWithMultiplayer * (discountPercent / 100));
      }
    }

    // Toggle Discount Row in UI
    if (calcDiscountRow && calcDiscount) {
      if (discountAmount > 0) {
        calcDiscountRow.style.display = 'flex';
        calcDiscount.textContent = `-₹${discountAmount} (${discountPercent}%)`;
      } else {
        calcDiscountRow.style.display = 'none';
      }
    }

    // Final Total
    const finalTotal = subtotalWithMultiplayer - discountAmount;
    if (calcTotal) {
      calcTotal.textContent = `₹${finalTotal}`;
    }

    return {
      rateText,
      durationText: isSpecialPass ? specialPassName : `${durationHours} Hrs`,
      setupText: setupVal === 'vip' ? "VIP Lounge Couch" : "Standard Station",
      playersText: `${playersVal} Gamer${playersVal > 1 ? 's' : ''}`,
      discountText: discountAmount > 0 ? `₹${discountAmount} (${discountPercent}% Off)` : "None",
      totalPrice: finalTotal
    };
  };

  // Event Listeners for Live Estimate Updates
  if (bookingForm) {
    [inputDuration, inputSetup, inputPlayers].forEach(elem => {
      if (elem) elem.addEventListener('change', calculateBookingCost);
    });
    // Trigger on mount
    calculateBookingCost();
  }

  // --- WHATSAPP BOOKING INTEGRATION ---
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('booking-name-input').value.trim();
      const phone = document.getElementById('booking-phone').value.trim();
      const date = document.getElementById('booking-date').value;
      const time = document.getElementById('booking-time').value;
      const gameVal = bookingGameSelect.value || "Any / Mix of Games";

      if (!name || !phone || !date || !time) {
        alert("Please fill in all the booking fields.");
        return;
      }

      // Fetch latest computed calculations
      const costDetails = calculateBookingCost();

      // Construct WhatsApp message
      const intro = `🎮 *NEW BOOKING REQUEST - GAME ON VIBES* 🎮\n`;
      const separator = `--------------------------------------------\n`;
      const bodyMsg = `👤 *Gamer Name:* ${name}\n` +
                      `📱 *Contact No:* ${phone}\n` +
                      `📅 *Date:* ${date}\n` +
                      `⏰ *Time Slot:* ${time}\n` +
                      `⌛ *Duration:* ${costDetails.durationText}\n` +
                      `👥 *No. of Players:* ${costDetails.playersText}\n` +
                      `🛋️ *Setup Console:* ${costDetails.setupText}\n` +
                      `🎯 *Game Preference:* ${gameVal}\n` +
                      `💰 *Estimated Cost:* ₹${costDetails.totalPrice}\n`;
      const outro = `--------------------------------------------\n` +
                    `_Please confirm my booking slot. Thanks!_`;

      const fullMessage = encodeURIComponent(intro + separator + bodyMsg + outro);
      const ownerWhatsApp = "917218538154"; // Provided phone number: 7218538154
      const whatsappURL = `https://wa.me/${ownerWhatsApp}?text=${fullMessage}`;

      // Open in a new tab
      window.open(whatsappURL, '_blank');
    });
  }

  // --- FAQS ACCORDION ---
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.parentElement;
      const isActive = parent.classList.contains('active');
      
      // Close all accordions
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-answer').style.maxHeight = null;
      });

      // If it wasn't active, open it
      if (!isActive) {
        parent.classList.add('active');
        const answer = parent.querySelector('.faq-answer');
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  // Smooth click scroll links helper (excluding form action overrides)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});
