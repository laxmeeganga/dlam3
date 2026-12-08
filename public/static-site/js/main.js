/* ==========================================================================
   Divine Love American Mission (DLAM) — Static Site Scripts
   Vanilla JavaScript + Bootstrap 5 Modal/Collapse API (no framework required)
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'dlam_saved_pledges_v1';

  var GIVING_FUNDS = {
    'building-futures': {
      label: 'Building Futures! K–12 Campaign',
      shortDesc: 'Supports the $2.1M four-year school campus in Tirupati District.',
      impacts: {
        35: 'Contributes toward foundational building materials for the 24-classroom wing.',
        75: 'Helps outfit classroom learning fixtures and shared student library shelving.',
        150: 'Supports desks, benches, and furnishings for student learning spaces.',
        500: 'Advances laboratory benchwork for the 4 science labs and meal kitchen.',
        1000: 'Directly strengthens a major milestone of the four-year campus build.'
      }
    },
    education: {
      label: 'Education for Children',
      shortDesc: 'School access, supplies, and encouragement for disadvantaged youth.',
      impacts: {
        35: 'Provides notebooks, writing tools, and foundational study materials.',
        75: 'Helps cover textbooks, school bag supplies, and classroom resources.',
        150: 'Supports ongoing school enrollment resources for vulnerable students.',
        500: 'Equips a group of students with annual educational supplies and uniforms.',
        1000: 'Broadens classroom resources and mentoring across partner school programs.'
      }
    },
    'clean-water': {
      label: 'Clean Water Access',
      shortDesc: 'Rural well installation and long-term maintenance solutions.',
      impacts: {
        35: 'Helps fund water-quality checks and minor handpump seal replacements.',
        75: 'Supports preventive maintenance tools for installed village wells.',
        150: 'Contributes toward piping, concrete drainage pads, and hardware.',
        500: 'Meaningfully accelerates preparation for the next rural community well.',
        1000: 'Major contribution toward installing and sustaining a new village well.'
      }
    },
    'womens-empowerment': {
      label: "Women's Empowerment",
      shortDesc: 'Practical vocational training and small-enterprise initiatives.',
      impacts: {
        35: 'Supplies practice fabric, thread, shears, and tailoring patterns.',
        75: "Supports a trainee's hands-on workshop instruction materials.",
        150: 'Helps maintain shared sewing machines and vocational workshop space.',
        500: 'Equips a cohort of women with essential trade training kits.',
        1000: 'Expands small-enterprise training access for women across rural villages.'
      }
    },
    'elderly-care': {
      label: 'Care for the Elderly',
      shortDesc: 'Helping older neighbors facing hardship meet essential needs with dignity.',
      impacts: {
        35: 'Helps provide nutritious household staples for an elderly neighbor.',
        75: 'Supports seasonal comfort essentials and regular local volunteer visits.',
        150: 'Extends practical food and daily-need support across multiple seniors.',
        500: 'Strengthens community-led elder care outreach over multiple months.',
        1000: 'Sustains broad dignity-centered assistance coordinated with DLCT.'
      }
    },
    general: {
      label: 'Where Most Needed (DLAM Mission Fund)',
      shortDesc: 'Flexible support directed to the highest-priority DLAM & DLCT programs.',
      impacts: {
        35: 'Directs immediate practical care wherever needs are most urgent.',
        75: 'Supports classrooms, clean water upkeep, or family training programs.',
        150: 'Provides adaptable funding across DLAM and DLCT community initiatives.',
        500: 'Strengthens multi-program continuity for children, women, and elders.',
        1000: 'Empowers strategic partnership grants vetted by DLAM leadership.'
      }
    }
  };

  var PROGRAMS = {
    education: {
      id: 'education',
      title: 'Education for Children',
      icon: 'menu_book',
      iconClass: 'text-navy',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrD7eLQzAQ-QqjFqsjeusZh-XZE3fhcdNSCxafcFFh5U7e0_LNhIyOhggJHFrP-hUZ6P-s1R0KFVs3IHsDgCvYTBkDS2-7FWW7iGVh9nPJHbXFyokl613pabcPqh1FVk-dHWnF17H--fHKAWbPZelJrhsj-KvUHOvxXQnaV9Qgg0Fd5ikIxQ_mnmXk81uy9vF1aQ_Gb7oMpjw7rI9tMP5LUrAIxhMqtAnp4jWNL6EA0ueRhYdBKphNJ1p0Vf7w',
      imageAlt: 'Indian schoolgirl smiling at her classroom desk',
      milestone: '1,000+',
      milestoneLabel: 'children enrolled in school programs',
      paragraphs: [
        'Across underserved rural communities in India, many children face barriers that keep them from consistent, supportive schooling. Through our partnership with Divine Love Charitable Trust (DLCT), DLAM helps connect vulnerable children—including orphans and youth from low-income households—with stable classrooms, learning materials, and caring mentors.',
        'Beyond classroom instruction, education programs encourage regular attendance, character development, and long-term academic readiness so families can break cycles of economic hardship with dignity.'
      ],
      focusAreas: [
        'School enrollment support for orphans and disadvantaged youth',
        'Textbooks, notebooks, uniforms, and essential classroom supplies',
        'Mentorship and encouragement grounded in compassion and respect',
        'Pathway toward our flagship Building Futures! K–12 campus in Tirupati District'
      ],
      suggestedGift: 75,
      giftNote: 'Helps provide school supplies, notebooks, and learning resources for enrolled students.'
    },
    'clean-water': {
      id: 'clean-water',
      title: 'Clean Water Access',
      icon: 'water_drop',
      iconClass: 'text-navy',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrBcSwWV6-SpXYn-N6arkstMUYzj3CK0ZARIc-CKH9aDMIJpTX0cjdEEKm-UmVfOTxI_c0iQIv-ranNKXlBdGWcp_6ZosmLecY-NFd1YQijgzpL412fLhzli7tbAAH-IsuZR1zWFEU5S9PKKgn4cQjpIhk-zaEdHSSax3PX5Qfc-4gsRQKLtbJI1LeuoudFlypdJJ8DCj2lIDceb29d82OMr1Y0iWaV_4OGqF8vID5PLyQhJ30cJEgSq',
      imageAlt: 'Clean water flowing from a rural village handpump',
      milestone: '12',
      milestoneLabel: 'clean-water wells installed in rural communities',
      paragraphs: [
        'Reliable access to clean drinking water protects community health, reduces daily time spent collecting water from distant sources, and helps children stay in school.',
        'Working alongside local leaders and DLCT field coordinators, we support rural well installations as well as ongoing maintenance planning so every water point remains dependable season after season.'
      ],
      focusAreas: [
        'Community site assessment with local village residents',
        'Drilling, handpump installation, and durable concrete drainage pads',
        'Ongoing maintenance and repair coordination through DLCT',
        'Improved daily access for families, schools, and elderly neighbors'
      ],
      suggestedGift: 150,
      giftNote: 'Supports well upkeep, filtration hardware, and new rural water-access installation funds.'
    },
    'womens-empowerment': {
      id: 'womens-empowerment',
      title: "Women's Empowerment",
      icon: 'diversity_3',
      iconClass: 'text-crimson',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrALU4OhNNNVqZV632fFYwXTABtrgiml7sGiL65PPvW1LnGM__V2-s4bp2awCEY3E8rg8bmHvQgg_EH9pA34qikTg992pqvt8FKj5AKszcHxNTBA3JODBNgD412O54fCbROrin53j93Ke-WM7w_HnvTynxJgEg0DOldgvuSNE7ANZUwRX6aPN7Hag7AZcRPolUtT7hzmI5fV5dNZordLT18qYPNRE1U_VNWaDC0laEhOkxxj767Qk_UT',
      imageAlt: 'Smiling Indian woman operating a sewing machine in a training workshop',
      milestone: '150',
      milestoneLabel: 'women trained in marketable trade skills',
      paragraphs: [
        'When women gain practical, marketable trade skills, the entire household grows more resilient. Income earned locally helps cover groceries, school fees, healthcare, and family savings.',
        'In partnership with DLCT, DLAM supports hands-on vocational cohorts—such as tailoring and garment craft—combined with guidance to launch or join small community enterprises.'
      ],
      focusAreas: [
        'Structured hands-on tailoring and vocational trade workshops',
        'Shared workshop equipment and sewing machine access',
        'Practical guidance for household income and small-enterprise readiness',
        'Peer encouragement groups connecting trainees across neighboring villages'
      ],
      suggestedGift: 100,
      giftNote: 'Helps fund vocational training materials, fabric kits, and shared workshop instruction.'
    },
    'elderly-care': {
      id: 'elderly-care',
      title: 'Care for the Elderly',
      icon: 'volunteer_activism',
      iconClass: 'text-crimson',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrBEtzXypSlq8nXsaCIZriUr3EIxoHONlwIIGxoObPR2qHHoHHc7MlzDX6wxwSNzUc6TijfBOK3NZEaW7VUvtYtDj1a7n6DonbLgAsf79AZwzHyIk-5BjtY8OeS6sGDoQzxRdZNmaHOegn1asyz583B-kxS4Y5xhgdG2XvPKygHUa5NSqEnHwZvcdpyI4XAY-kwSN42-hPnT0egwlr3nEfAgZwkH95o-dtigWzNxkLkvM5uAYUIOfyH2NBI',
      imageAlt: 'Warm portrait of a smiling elderly Indian man',
      milestone: 'Ongoing',
      milestoneLabel: 'community-led elder care outreach',
      paragraphs: [
        'Older adults in rural areas who lack family support or steady income often face quiet vulnerability. Inspired by the Christian call to honor and care for our neighbors, DLAM partners with DLCT to stand beside elderly community members experiencing hardship.',
        "Outreach initiatives focus on meeting practical daily needs—such as nutritious staples, basic essentials, and compassionate community presence—always affirming each person's inherent worth."
      ],
      focusAreas: [
        'Essential nutrition and household staple assistance for seniors in hardship',
        'Basic clothing, bedding, and seasonal comfort provisions',
        'Compassionate check-ins coordinated by trusted local DLCT volunteers',
        'Dignity-first care integrated with local community relationships'
      ],
      suggestedGift: 50,
      giftNote: 'Assists local elder outreach initiatives providing essential daily staples with dignity.'
    }
  };

  var STORIES = {
    'building-futures-vision': {
      title: 'Advancing the Four-Year Vision for Building Futures! in Tirupati District',
      category: 'Campaign',
      date: 'Spring 2025',
      location: 'Tirupati District, Andhra Pradesh',
      readTime: '3 min read',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrAvt77Lp8CsEIP0wkyAx39zxJ7QVhrenZ6VZ7D9iYHZeM_f_KjxuS7JBBpCT0SWSxBcFgN5HOVa6HSF-5E3YM0ST4HxPea0-YOw8WzVP_i-TY5pw9wJEq2FMwSf9xbZVT3s7vwOjHHu1I9bz-PdpL4hgouuFVbEz4U5JSjcnDj27wrmMToY_zlmFXMUWsaMuWK1XiD8i8g6TJg3Vnb18fcCzDl-kiGeS05c1Nr4TpWuPWUXu3_9hVyqA3I',
      imageAlt: 'Architectural view of the Building Futures K-12 School campus',
      fund: 'building-futures',
      paragraphs: [
        "A school can change more than a child's day—it can change the direction of a life. Over the coming four years, Divine Love American Mission (DLAM) and Divine Love Charitable Trust (DLCT) are working side by side to advance BUILDING FUTURES!, our $2.1 million campaign to establish a permanent K–12 campus in Tirupati District, Andhra Pradesh, India.",
        'Architectural plans prioritize practical durability, natural light, and welcoming community spaces: 24 classrooms, 4 science laboratories, a central library reading center, an assembly hall, and a dedicated meal kitchen supporting mid-day nutrition.',
        'As funds are raised and local milestones progress, DLAM is committed to sharing transparent updates with donors, partner churches, and families supporting the initiative.'
      ]
    },
    'twelve-rural-wells': {
      title: 'Twelve Rural Clean-Water Wells Serving Communities with Safer Daily Access',
      category: 'Clean Water',
      date: 'Winter 2025',
      location: 'Rural Andhra Pradesh',
      readTime: '3 min read',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrBcSwWV6-SpXYn-N6arkstMUYzj3CK0ZARIc-CKH9aDMIJpTX0cjdEEKm-UmVfOTxI_c0iQIv-ranNKXlBdGWcp_6ZosmLecY-NFd1YQijgzpL412fLhzli7tbAAH-IsuZR1zWFEU5S9PKKgn4cQjpIhk-zaEdHSSax3PX5Qfc-4gsRQKLtbJI1LeuoudFlypdJJ8DCj2lIDceb29d82OMr1Y0iWaV_4OGqF8vID5PLyQhJ30cJEgSq',
      imageAlt: 'Clean water flowing from a rural village handpump',
      fund: 'clean-water',
      paragraphs: [
        'Reliable water transforms the rhythm of a rural household. Through joint efforts carried out by DLAM and DLCT with donor support, 12 clean-water wells have been installed in rural communities where families previously navigated unsafe or distant sources.',
        'Each well project begins with listening to local residents and coordinating with DLCT teams on site suitability, drainage, and practical maintenance routines. Keeping a handpump working year after year is just as important as the day water first flows.',
        'With safer water nearby, children spend less time carrying containers and more time focusing on their studies.'
      ]
    },
    'women-trade-skills': {
      title: '150 Women Equipped with Practical Trade Skills for Family Livelihoods',
      category: "Women's Empowerment",
      date: 'Autumn 2024',
      location: 'Partner Training Workshops',
      readTime: '2 min read',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrALU4OhNNNVqZV632fFYwXTABtrgiml7sGiL65PPvW1LnGM__V2-s4bp2awCEY3E8rg8bmHvQgg_EH9pA34qikTg992pqvt8FKj5AKszcHxNTBA3JODBNgD412O54fCbROrin53j93Ke-WM7w_HnvTynxJgEg0DOldgvuSNE7ANZUwRX6aPN7Hag7AZcRPolUtT7hzmI5fV5dNZordLT18qYPNRE1U_VNWaDC0laEhOkxxj767Qk_UT',
      imageAlt: 'Smiling Indian woman operating a sewing machine in a training workshop',
      fund: 'womens-empowerment',
      paragraphs: [
        'Sustainable opportunity starts within the household. Reaching the milestone of 150 women trained in marketable trade skills reflects years of patient mentorship and practical instruction guided by DLCT.',
        'Participants learn garment measurement, stitching, repairs, and foundational business habits inside supportive peer workshops. Graduates use their skills to serve neighbors, fulfill local school-uniform and tailoring orders, and contribute directly to family stability.',
        'Donor contributions keep workshop equipment maintained and open doors for the next cohort of trainees.'
      ]
    },
    'students-enrolled-milestone': {
      title: 'Surpassing 1,000+ Children Enrolled Across Partner School Programs',
      category: 'Education',
      date: 'Summer 2024',
      location: 'Andhra Pradesh, India',
      readTime: '3 min read',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrA5GzWYF_qWnJwiKGmyUeMRm3r6ciSxsMigE3YV0HhtPah6dqm_gblRh7e10XHuz6kYNxDMK9pcG--B4uI57LamRGe55p3UGuKriBojBsIqWV9D3tJJRk9dXVL5hcM6qH3VAcbnJNlrKMfuFwVFMc2Mq3_zarsqYlVmMI4fSZcIxJ6ulrTtArnRmrmbivdN2g0Sz1rgF1232e6hHrw0izq0jA6eujfRbw2PS0Oirq2Vaqb6n0ENt9uAMtQ',
      imageAlt: 'Four smiling Indian schoolchildren standing together in blue uniforms',
      fund: 'education',
      paragraphs: [
        'Every number represents a student with unique curiosity, gifts, and dreams. Together with DLCT, donor generosity has helped enroll more than 1,000 children—including orphans and disadvantaged youth—into supportive school programs.',
        'Local educators emphasize both academic fundamentals and character formation, creating classrooms where children feel known, safe, and encouraged to persevere.',
        'This growing community of learners is the very inspiration behind our Building Futures! four-year K–12 campus vision.'
      ]
    }
  };

  function getSavedPledges() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function savePledge(pledge) {
    var list = getSavedPledges();
    list.unshift(pledge);
    var trimmed = list.slice(0, 10);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    } catch (err) {
      // Ignore storage quota issues
    }
    return trimmed;
  }

  function getImpactNote(fundId, amount) {
    var fund = GIVING_FUNDS[fundId] || GIVING_FUNDS.general;
    if (amount >= 1000) return fund.impacts[1000];
    if (amount >= 500) return fund.impacts[500];
    if (amount >= 150) return fund.impacts[150];
    if (amount >= 75) return fund.impacts[75];
    return fund.impacts[35];
  }

  function formatMoney(num) {
    return num.toLocaleString('en-US', {
      minimumFractionDigits: num % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    });
  }

  function clearNode(el) {
    while (el && el.firstChild) {
      el.removeChild(el.firstChild);
    }
  }

  function getBootstrapModal(el) {
    if (!el || !window.bootstrap || !window.bootstrap.Modal) return null;
    return window.bootstrap.Modal.getOrCreateInstance(el);
  }

  /* 1. Resilient Image Fallbacks */
  function initImageFallbacks() {
    var imgs = document.querySelectorAll('img');
    imgs.forEach(function (img) {
      img.addEventListener('error', function () {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = '1';
        var fallback = document.createElement('div');
        fallback.className = img.className + ' img-fallback-box';
        fallback.setAttribute('role', 'img');
        fallback.setAttribute('aria-label', img.alt || 'Mission photograph');
        var icon = document.createElement('span');
        icon.className = 'material-symbols-outlined text-gold-bright';
        icon.style.fontSize = '2rem';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = img.dataset.fallbackIcon || 'photo_camera';
        fallback.appendChild(icon);
        if (img.dataset.fallbackLabel) {
          var label = document.createElement('span');
          label.className = 'label-sm text-primary-soft';
          label.textContent = img.dataset.fallbackLabel;
          fallback.appendChild(label);
        }
        if (img.parentNode) {
          img.parentNode.replaceChild(fallback, img);
        }
      });
    });
  }

  /* 2. Render Recent Pledge Lists (Donate Modal + Accountability Page) */
  function renderPledgeLists() {
    var pledges = getSavedPledges();

    var modalWrap = document.getElementById('modalRecentPledgesWrap');
    var modalList = document.getElementById('modalRecentPledgesList');
    if (modalWrap && modalList) {
      clearNode(modalList);
      if (pledges.length === 0) {
        modalWrap.classList.add('d-none');
      } else {
        modalWrap.classList.remove('d-none');
        pledges.slice(0, 3).forEach(function (p) {
          var li = document.createElement('li');
          li.className =
            'd-flex flex-wrap align-items-center justify-content-between gap-2 bg-surface-low px-3 py-2 rounded-2 label-sm fw-normal';
          var refSpan = document.createElement('span');
          refSpan.className = 'font-mono-dlam text-navy';
          refSpan.textContent = p.reference;
          var fundSpan = document.createElement('span');
          fundSpan.textContent = p.fundLabel;
          var amtSpan = document.createElement('span');
          amtSpan.className = 'font-mono-dlam fw-semibold';
          amtSpan.textContent = '$' + formatMoney(p.amount) + (p.frequency === 'monthly' ? '/mo' : '');
          li.appendChild(refSpan);
          li.appendChild(fundSpan);
          li.appendChild(amtSpan);
          modalList.appendChild(li);
        });
      }
    }

    var acctWrap = document.getElementById('accountabilityPledgeCard');
    var acctList = document.getElementById('accountabilityPledgeList');
    if (acctWrap && acctList) {
      clearNode(acctList);
      if (pledges.length === 0) {
        acctWrap.classList.add('d-none');
      } else {
        acctWrap.classList.remove('d-none');
        pledges.forEach(function (p) {
          var li = document.createElement('li');
          li.className = 'p-3 rounded-2 bg-surface-low border border-dlam d-flex flex-column gap-1';
          var top = document.createElement('div');
          top.className = 'd-flex align-items-center justify-content-between gap-2';
          var refSpan = document.createElement('span');
          refSpan.className = 'font-mono-dlam label-sm text-navy';
          refSpan.textContent = p.reference;
          var amtSpan = document.createElement('span');
          amtSpan.className = 'font-mono-dlam body-md fw-semibold text-crimson';
          amtSpan.textContent = '$' + formatMoney(p.amount) + (p.frequency === 'monthly' ? '/mo' : '');
          top.appendChild(refSpan);
          top.appendChild(amtSpan);
          var sub = document.createElement('span');
          sub.className = 'label-sm fw-normal text-muted-dlam';
          sub.textContent = p.fundLabel + ' · ' + p.createdAt;
          li.appendChild(top);
          li.appendChild(sub);
          acctList.appendChild(li);
        });
      }
    }
  }

  /* 3. Donation Pledge Modal Controller */
  function initDonateModal() {
    var modalEl = document.getElementById('donateModal');
    if (!modalEl) return;

    var form = document.getElementById('donateForm');
    var receiptView = document.getElementById('donateReceiptView');
    var titleEl = document.getElementById('donateModalTitle');
    var fundSelect = document.getElementById('donateFundSelect');
    var fundDesc = document.getElementById('donateFundDesc');
    var customWrap = document.getElementById('customAmountWrap');
    var customInput = document.getElementById('customAmountInput');
    var impactNoteEl = document.getElementById('donateImpactNote');
    var tributeToggle = document.getElementById('donateTributeToggle');
    var tributeInput = document.getElementById('donateTributeInput');
    var errorEl = document.getElementById('donateError');
    var submitLabel = document.getElementById('donateSubmitLabel');
    var freqButtons = modalEl.querySelectorAll('[data-frequency]');
    var amountButtons = modalEl.querySelectorAll('[data-amount]');
    var anotherBtn = document.getElementById('donateAnotherBtn');
    var copyRefBtn = document.getElementById('copyReceiptRefBtn');

    var state = {
      frequency: 'one-time',
      preset: 75,
      fund: 'general',
      lastReference: ''
    };

    function getActiveAmount() {
      if (state.preset === 'custom') {
        var val = parseFloat(customInput ? customInput.value : '');
        return isFinite(val) ? val : 0;
      }
      return state.preset;
    }

    function syncUI() {
      freqButtons.forEach(function (btn) {
        var isActive = btn.dataset.frequency === state.frequency;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      amountButtons.forEach(function (btn) {
        var val = btn.dataset.amount === 'custom' ? 'custom' : parseInt(btn.dataset.amount, 10);
        var isActive = val === state.preset;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      if (customWrap) {
        customWrap.classList.toggle('d-none', state.preset !== 'custom');
      }

      var fund = GIVING_FUNDS[state.fund] || GIVING_FUNDS.general;
      if (fundDesc) fundDesc.textContent = fund.shortDesc;

      var amt = getActiveAmount();
      if (impactNoteEl) {
        impactNoteEl.textContent =
          amt >= 5
            ? getImpactNote(state.fund, amt)
            : 'Enter an amount of $5 or more to preview how your gift supports this program.';
      }

      if (submitLabel) {
        if (amt >= 5) {
          submitLabel.textContent =
            'Confirm ' +
            (state.frequency === 'monthly' ? 'Monthly ' : '') +
            '$' +
            formatMoney(amt) +
            ' Pledge';
        } else {
          submitLabel.textContent = 'Confirm Giving Pledge';
        }
      }
    }

    function showFormView() {
      if (form) form.classList.remove('d-none');
      if (receiptView) receiptView.classList.add('d-none');
      if (titleEl) titleEl.textContent = 'Make a Gift to DLAM';
      if (errorEl) errorEl.classList.add('d-none');
      renderPledgeLists();
      syncUI();
    }

    function openWithOptions(fund, amount) {
      state.fund = fund && GIVING_FUNDS[fund] ? fund : 'general';
      if (fundSelect) fundSelect.value = state.fund;
      var presets = [35, 75, 150, 500, 1000];
      var parsed = amount ? parseFloat(amount) : NaN;
      if (isFinite(parsed) && parsed >= 5) {
        if (presets.indexOf(parsed) !== -1) {
          state.preset = parsed;
          if (customInput) customInput.value = '';
        } else {
          state.preset = 'custom';
          if (customInput) customInput.value = String(parsed);
        }
      } else {
        state.preset = 75;
        if (customInput) customInput.value = '';
      }
      showFormView();
      var instance = getBootstrapModal(modalEl);
      if (instance) instance.show();
    }

    window.dlamOpenDonate = openWithOptions;

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-open-donate]');
      if (!trigger) return;
      e.preventDefault();
      openWithOptions(trigger.dataset.donateFund || 'general', trigger.dataset.donateAmount || '');
    });

    freqButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.frequency = btn.dataset.frequency || 'one-time';
        syncUI();
      });
    });

    amountButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.preset = btn.dataset.amount === 'custom' ? 'custom' : parseInt(btn.dataset.amount, 10);
        if (state.preset !== 'custom' && customInput) customInput.value = '';
        syncUI();
        if (state.preset === 'custom' && customInput) customInput.focus();
      });
    });

    if (fundSelect) {
      fundSelect.addEventListener('change', function () {
        state.fund = fundSelect.value;
        syncUI();
      });
    }

    if (customInput) {
      customInput.addEventListener('input', syncUI);
    }

    if (tributeToggle && tributeInput) {
      tributeToggle.addEventListener('change', function () {
        tributeInput.classList.toggle('d-none', !tributeToggle.checked);
      });
    }

    if (anotherBtn) {
      anotherBtn.addEventListener('click', showFormView);
    }

    if (copyRefBtn) {
      copyRefBtn.addEventListener('click', function () {
        if (!state.lastReference || !navigator.clipboard) return;
        navigator.clipboard.writeText(state.lastReference).then(function () {
          copyRefBtn.textContent = 'Copied';
          window.setTimeout(function () {
            copyRefBtn.textContent = 'Copy';
          }, 2000);
        });
      });
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (errorEl) errorEl.classList.add('d-none');

        var amt = getActiveAmount();
        var nameInput = document.getElementById('donateNameInput');
        var emailInput = document.getElementById('donateEmailInput');
        var donorName = nameInput ? nameInput.value.trim() : '';
        var donorEmail = emailInput ? emailInput.value.trim() : '';
        var tributeText =
          tributeToggle && tributeToggle.checked && tributeInput ? tributeInput.value.trim() : '';

        function fail(msg) {
          if (errorEl) {
            errorEl.textContent = msg;
            errorEl.classList.remove('d-none');
          }
        }

        if (!isFinite(amt) || amt < 5) {
          return fail('Please select or enter a gift amount of at least $5.');
        }
        if (donorName.length < 2) {
          return fail('Please enter your full name for the giving record.');
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail)) {
          return fail('Please enter a valid email address for receipt details.');
        }

        var fund = GIVING_FUNDS[state.fund] || GIVING_FUNDS.general;
        var reference =
          'DLAM-' +
          new Date().getFullYear() +
          '-' +
          Math.floor(100000 + Math.random() * 900000);
        var pledge = {
          reference: reference,
          amount: Math.round(amt * 100) / 100,
          frequency: state.frequency,
          fundId: state.fund,
          fundLabel: fund.label,
          donorName: donorName,
          donorEmail: donorEmail,
          tribute: tributeText || '',
          createdAt: new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          })
        };

        savePledge(pledge);
        state.lastReference = reference;
        renderPledgeLists();

        var setTxt = function (id, val) {
          var node = document.getElementById(id);
          if (node) node.textContent = val;
        };

        setTxt('receiptDonorName', pledge.donorName);
        setTxt(
          'receiptAmountSummary',
          '$' + formatMoney(pledge.amount) + (pledge.frequency === 'monthly' ? ' / month' : ' one-time')
        );
        setTxt('receiptFundSummary', pledge.fundLabel);
        setTxt('receiptRef', pledge.reference);
        setTxt('receiptDate', pledge.createdAt);
        setTxt('receiptFund', pledge.fundLabel);
        setTxt(
          'receiptSchedule',
          '$' + formatMoney(pledge.amount) + ' (' + pledge.frequency + ')'
        );
        setTxt('receiptEmail', pledge.donorEmail);

        var mailLink = document.getElementById('receiptMailLink');
        if (mailLink) {
          mailLink.href =
            'mailto:info@DivineLoveAmericanMission.org?subject=' +
            encodeURIComponent('Donation Pledge ' + pledge.reference);
        }

        var tributeRow = document.getElementById('receiptTributeRow');
        if (tributeRow) {
          tributeRow.classList.toggle('d-none', !pledge.tribute);
          setTxt('receiptTribute', pledge.tribute);
        }

        form.classList.add('d-none');
        if (receiptView) receiptView.classList.remove('d-none');
        if (titleEl) titleEl.textContent = 'Thank You for Standing With Us';
      });
    }

    renderPledgeLists();
    syncUI();
  }

  /* 4. Program Detail Modal Controller */
  function initProgramModal() {
    var modalEl = document.getElementById('programModal');
    if (!modalEl) return;

    var supportBtn = document.getElementById('programModalSupportBtn');
    var activeProgram = null;

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-program-id]');
      if (!trigger) return;
      e.preventDefault();
      var program = PROGRAMS[trigger.dataset.programId];
      if (!program) return;
      activeProgram = program;

      var img = document.getElementById('programModalImg');
      if (img) {
        img.src = program.image;
        img.alt = program.imageAlt;
      }
      var title = document.getElementById('programModalTitle');
      if (title) title.textContent = program.title;
      var icon = document.getElementById('programModalIcon');
      if (icon) {
        icon.textContent = program.icon;
        icon.className = 'material-symbols-outlined headline-lg ' + program.iconClass;
      }
      var milestone = document.getElementById('programModalMilestone');
      if (milestone) milestone.textContent = program.milestone;
      var mLabel = document.getElementById('programModalMilestoneLabel');
      if (mLabel) mLabel.textContent = program.milestoneLabel;

      var bodyWrap = document.getElementById('programModalParagraphs');
      if (bodyWrap) {
        clearNode(bodyWrap);
        program.paragraphs.forEach(function (text) {
          var p = document.createElement('p');
          p.className = 'body-md text-muted-dlam mb-2';
          p.textContent = text;
          bodyWrap.appendChild(p);
        });
      }

      var focusList = document.getElementById('programModalFocusList');
      if (focusList) {
        clearNode(focusList);
        program.focusAreas.forEach(function (area) {
          var li = document.createElement('li');
          li.className = 'd-flex align-items-start gap-2 body-md text-muted-dlam';
          var check = document.createElement('span');
          check.className = 'material-symbols-outlined title-md text-success-dlam flex-shrink-0 mt-1';
          check.setAttribute('aria-hidden', 'true');
          check.textContent = 'check_circle';
          var span = document.createElement('span');
          span.textContent = area;
          li.appendChild(check);
          li.appendChild(span);
          focusList.appendChild(li);
        });
      }

      var giftAmt = document.getElementById('programModalGiftAmt');
      if (giftAmt) giftAmt.textContent = 'Suggested gift: $' + program.suggestedGift;
      var giftNote = document.getElementById('programModalGiftNote');
      if (giftNote) giftNote.textContent = ' — ' + program.giftNote;

      var instance = getBootstrapModal(modalEl);
      if (instance) instance.show();
    });

    if (supportBtn) {
      supportBtn.addEventListener('click', function () {
        var instance = getBootstrapModal(modalEl);
        if (instance) instance.hide();
        if (activeProgram && window.dlamOpenDonate) {
          window.setTimeout(function () {
            window.dlamOpenDonate(activeProgram.id, activeProgram.suggestedGift);
          }, 180);
        }
      });
    }
  }

  /* 5. Story Reader Modal Controller */
  function initStoryModal() {
    var modalEl = document.getElementById('storyModal');
    if (!modalEl) return;

    var supportBtn = document.getElementById('storyModalSupportBtn');
    var activeFund = 'general';

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-story-id]');
      if (!trigger) return;
      e.preventDefault();
      var story = STORIES[trigger.dataset.storyId];
      if (!story) return;
      activeFund = story.fund;

      var img = document.getElementById('storyModalImg');
      if (img) {
        img.src = story.image;
        img.alt = story.imageAlt;
      }
      var cat = document.getElementById('storyModalCategory');
      if (cat) cat.textContent = story.category;
      var meta = document.getElementById('storyModalMeta');
      if (meta) meta.textContent = ' · ' + story.date + ' · ' + story.location + ' · ' + story.readTime;
      var title = document.getElementById('storyModalTitle');
      if (title) title.textContent = story.title;

      var body = document.getElementById('storyModalBody');
      if (body) {
        clearNode(body);
        story.paragraphs.forEach(function (text) {
          var p = document.createElement('p');
          p.className = 'body-lg text-muted-dlam mb-3';
          p.textContent = text;
          body.appendChild(p);
        });
      }

      var instance = getBootstrapModal(modalEl);
      if (instance) instance.show();
    });

    if (supportBtn) {
      supportBtn.addEventListener('click', function () {
        var instance = getBootstrapModal(modalEl);
        if (instance) instance.hide();
        if (window.dlamOpenDonate) {
          window.setTimeout(function () {
            window.dlamOpenDonate(activeFund, 75);
          }, 180);
        }
      });
    }
  }

  /* 6. Legal Modal (Privacy Policy / Terms of Use) */
  function initLegalModal() {
    var modalEl = document.getElementById('legalModal');
    if (!modalEl) return;

    var titleEl = document.getElementById('legalModalTitle');
    var privacyBody = document.getElementById('legalPrivacyContent');
    var termsBody = document.getElementById('legalTermsContent');

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-legal-doc]');
      if (!trigger) return;
      e.preventDefault();
      var isPrivacy = trigger.dataset.legalDoc === 'privacy';
      if (titleEl) titleEl.textContent = isPrivacy ? 'Privacy Policy' : 'Terms of Use';
      if (privacyBody) privacyBody.classList.toggle('d-none', !isPrivacy);
      if (termsBody) termsBody.classList.toggle('d-none', isPrivacy);
      var instance = getBootstrapModal(modalEl);
      if (instance) instance.show();
    });
  }

  /* 7. Homepage Building Futures 6-Tile Campus Inspector */
  function initCampusTiles() {
    var tiles = document.querySelectorAll('[data-campus-tile]');
    var detailBox = document.getElementById('campusDetailBox');
    if (!tiles.length || !detailBox) return;

    var detailHeading = document.getElementById('campusDetailHeading');
    var detailText = document.getElementById('campusDetailText');
    var closeBtn = document.getElementById('campusDetailClose');
    var activeId = null;

    tiles.forEach(function (tile) {
      tile.addEventListener('click', function () {
        var id = tile.dataset.campusTile;
        if (activeId === id) {
          activeId = null;
          tile.classList.remove('is-active');
          tile.setAttribute('aria-pressed', 'false');
          detailBox.classList.add('d-none');
          return;
        }
        activeId = id;
        tiles.forEach(function (t) {
          var match = t === tile;
          t.classList.toggle('is-active', match);
          t.setAttribute('aria-pressed', match ? 'true' : 'false');
        });
        if (detailHeading) detailHeading.textContent = tile.dataset.campusHeading || '';
        if (detailText) detailText.textContent = tile.dataset.campusDetail || '';
        detailBox.classList.remove('d-none');
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        activeId = null;
        tiles.forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-pressed', 'false');
        });
        detailBox.classList.add('d-none');
      });
    }
  }

  /* 8. Campaign Page Blueprint Explorer & Phase Tabs */
  function initCampaignExplorer() {
    var btns = document.querySelectorAll('[data-blueprint-btn]');
    if (btns.length) {
      var iconEl = document.getElementById('blueprintIcon');
      var phaseEl = document.getElementById('blueprintPhase');
      var titleEl = document.getElementById('blueprintTitle');
      var descEl = document.getElementById('blueprintDesc');

      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          btns.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
            var bIcon = b.querySelector('.material-symbols-outlined');
            if (bIcon) {
              bIcon.classList.toggle('text-gold-bright', active);
              bIcon.classList.toggle('text-navy', !active);
            }
            var bSub = b.querySelector('[data-blueprint-sub]');
            if (bSub) {
              bSub.classList.toggle('text-primary-soft', active);
              bSub.classList.toggle('text-muted-dlam', !active);
            }
          });
          if (iconEl) iconEl.textContent = btn.dataset.icon || 'groups';
          if (phaseEl) phaseEl.textContent = btn.dataset.phase || '';
          if (titleEl) titleEl.textContent = btn.dataset.title || '';
          if (descEl) descEl.textContent = btn.dataset.desc || '';
        });
      });
    }

    var phaseTabs = document.querySelectorAll('[data-phase-tab]');
    var phasePanels = document.querySelectorAll('[data-phase-panel]');
    if (phaseTabs.length && phasePanels.length) {
      phaseTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var target = tab.dataset.phaseTab;
          phaseTabs.forEach(function (t) {
            var match = t === tab;
            t.classList.toggle('active', match);
            t.setAttribute('aria-selected', match ? 'true' : 'false');
          });
          phasePanels.forEach(function (panel) {
            panel.classList.toggle('d-none', panel.dataset.phasePanel !== target);
          });
        });
      });
    }
  }

  /* 9. Category Filters (Our Work & Stories pages) */
  function initCategoryFilters() {
    var groups = document.querySelectorAll('[data-filter-group]');
    groups.forEach(function (group) {
      var targetName = group.dataset.filterGroup;
      var buttons = group.querySelectorAll('[data-filter-value]');
      var items = document.querySelectorAll('[data-filter-item="' + targetName + '"]');

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var val = btn.dataset.filterValue;
          buttons.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('active', active);
            b.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          items.forEach(function (item) {
            var match = val === 'All' || item.dataset.category === val;
            item.classList.toggle('d-none', !match);
          });
        });
      });
    });
  }

  /* 10. Copy-to-Clipboard Buttons */
  function initCopyButtons() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-copy-text]');
      if (!btn || !navigator.clipboard) return;
      var text = btn.dataset.copyText;
      var original = btn.dataset.copyOriginal || btn.textContent;
      btn.dataset.copyOriginal = original;
      var feedback = btn.dataset.copyFeedback || 'Copied';
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = feedback;
        window.setTimeout(function () {
          btn.textContent = original;
        }, 2000);
      });
    });
  }

  /* 11. Newsletter & Contact Forms */
  function initForms() {
    var newsForm = document.getElementById('newsletterForm');
    if (newsForm) {
      var newsInput = document.getElementById('newsletterEmail');
      var newsError = document.getElementById('newsletterError');
      var newsSuccess = document.getElementById('newsletterSuccess');
      newsForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (newsError) newsError.classList.add('d-none');
        var val = newsInput ? newsInput.value.trim() : '';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          if (newsError) {
            newsError.textContent = 'Please enter a valid email address.';
            newsError.classList.remove('d-none');
          }
          return;
        }
        try {
          window.localStorage.setItem('dlam_newsletter_email', val);
        } catch (err) {
          // Ignore storage error
        }
        newsForm.classList.add('d-none');
        if (newsSuccess) newsSuccess.classList.remove('d-none');
      });
    }

    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
      var cName = document.getElementById('contactName');
      var cEmail = document.getElementById('contactEmail');
      var cTopic = document.getElementById('contactTopic');
      var cMsg = document.getElementById('contactMessage');
      var cError = document.getElementById('contactError');
      var cSuccess = document.getElementById('contactSuccess');
      var cReset = document.getElementById('contactResetBtn');

      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (cError) cError.classList.add('d-none');
        var name = cName ? cName.value.trim() : '';
        var email = cEmail ? cEmail.value.trim() : '';
        var topic = cTopic ? cTopic.value : 'General Question';
        var msg = cMsg ? cMsg.value.trim() : '';

        function fail(text) {
          if (cError) {
            cError.textContent = text;
            cError.classList.remove('d-none');
          }
        }

        if (name.length < 2) return fail('Please enter your name.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Please enter a valid email address.');
        if (msg.length < 10) return fail('Please write a brief message (at least 10 characters).');

        var outName = document.getElementById('contactSuccessName');
        var outTopic = document.getElementById('contactSuccessTopic');
        var outLink = document.getElementById('contactSuccessMail');
        if (outName) outName.textContent = name;
        if (outTopic) outTopic.textContent = topic;
        if (outLink) {
          outLink.href =
            'mailto:info@DivineLoveAmericanMission.org?subject=' + encodeURIComponent(topic);
        }

        contactForm.classList.add('d-none');
        if (cSuccess) cSuccess.classList.remove('d-none');
      });

      if (cReset) {
        cReset.addEventListener('click', function () {
          if (cMsg) cMsg.value = '';
          if (cSuccess) cSuccess.classList.add('d-none');
          contactForm.classList.remove('d-none');
        });
      }
    }
  }

  /* 12. Mobile menu icon toggle sync */
  function initMobileMenuIcon() {
    var navEl = document.getElementById('mobileNav');
    var iconEl = document.getElementById('mobileMenuIcon');
    if (!navEl || !iconEl) return;
    navEl.addEventListener('show.bs.collapse', function () {
      iconEl.textContent = 'close';
    });
    navEl.addEventListener('hide.bs.collapse', function () {
      iconEl.textContent = 'menu';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initImageFallbacks();
    initDonateModal();
    initProgramModal();
    initStoryModal();
    initLegalModal();
    initCampusTiles();
    initCampaignExplorer();
    initCategoryFilters();
    initCopyButtons();
    initForms();
    initMobileMenuIcon();
  });
})();
