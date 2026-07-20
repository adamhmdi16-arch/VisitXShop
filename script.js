// ---------- language toggle (AR <-> EN) ----------
  let currentLang = 'ar';
  const TRANSLATIONS = {
    "Visit Store — خدمات ماين كرافت، ديسكورد، وبرمجة": "Visit Store — Minecraft, Discord & Coding Services",
    "الرئيسية": "Home",
    "ماين كرافت": "Minecraft",
    "ديسكورد": "Discord",
    "البرمجة": "Coding",
    "الخدمات": "Services",
    "الأسعار": "Pricing",
    "تواصل": "Contact",
    "Visit Store — خدمات مخصصة بالكامل": "Visit Store — Fully Custom Services",
    "نحوّل فكرتك إلى واقع": "We turn your idea into reality",
    "برمجة": "Coding",
    "أشتغل في كل اللي يخص ماين كرافت والديسكورد والبرمجة — بلقنات، مودات، بوتات، سيرفرات جاهزة، ومشاريع كاملة. اختر اللي تحتاجه وضيفه لطلبك، وأرسله لي مباشرة عبر ديسكورد.": "I work across everything Minecraft, Discord, and coding — plugins, mods, bots, ready-made servers, and full projects. Pick what you need, add it to your order, and send it to me directly on Discord.",
    "تواصل عبر ديسكورد": "Contact via Discord",
    "شوف الأسعار": "View Pricing",
    "أقسام خدمات رئيسية": "Core service areas",
    "دعم فني عبر ديسكورد": "24/7 support on Discord",
    "تخصيص حسب طلبك": "Fully tailored to your request",
    "حل مشاكل": "Troubleshooting",
    "طلب بلقن مخصص — قيد التنفيذ": "Custom plugin request — in progress",
    "إعداد سيرفر ديسكورد كامل — تم التسليم": "Full Discord server setup — delivered",
    "إصلاح خطأ برمجي — تم الحل ✓": "Code bug fix — resolved ✓",
    "بوت ديسكورد مخصص — قيد التطوير": "Custom Discord bot — in development",
    "صيانة بلقن — تم الحل ✓": "Plugin maintenance — resolved ✓",
    "الطاقة الاستيعابية لهذا الشهر": "This month's capacity",
    "7 / 10 مقاعد محجوزة": "7 / 10 slots booked",
    "باقي 3 مقاعد فقط لطلبات هذا الشهر — كل طلب أشتغل عليه بتركيز كامل من البداية للتسليم، فالمقاعد محدودة عشان الجودة ما تتأثر.": "Only 3 slots left for this month — every order gets my full focus from start to delivery, so slots are limited to protect quality.",
    "قسم ماين كرافت": "Minecraft",
    "عالم ماين كرافت": "The Minecraft World",
    "كل اللي يخص سيرفرك من الداخل — بلقنات مخصصة، مودات، وضبط كونفجات يخليه يشتغل بأفضل شكل.": "Everything about your server from the inside — custom plugins, mods, and config tuning so it runs at its best.",
    "بلقنات": "Plugins",
    "أسوي لك بلقن من الصفر بالضبط زي ما تتخيله، أو أدخل على بلقن عندك أصلًا وأضيف له اللي ناقصه.": "I'll build you a plugin from scratch exactly the way you imagine it, or work on an existing plugin and add what's missing.",
    "مودات": "Mods",
    "أبرمج لك مود Client خاص فيك بنفس روح مودات مثل Feather وLunar، أو أي مود مخصص تبيه — فيه كل اللي تريده وأكثر، من الصفر وحسب فكرتك بالضبط.": "I'll code you a custom client mod in the spirit of Feather or Lunar, or any custom mod idea you have — everything you want and more, built from scratch around your exact idea.",
    "Client Mod مخصص": "Custom Client Mod",
    "مود مخصص بالكامل": "Fully custom mod",
    "السعر: يبدأ من 2$ - 5$ (يزيد حسب الطلب)": "Price: starts from $2 - $5 (increases based on the order)",
    "كونفجات": "Configs",
    "عندك كونفج بلقن وتبي تطوره؟ أسوي لك تحسين وتعديل وتطوير كامل حسب طلبك. وعندي كونفجات جاهزة لبلقنات معروفة، مثل كونفج GrimAC مطوّر يشتغل بقوة تقارب Vulcan المدفوع.": "Have a plugin config you want improved? I'll fully tune, edit, and develop it around your request. I also have ready-made configs for popular plugins — like a tuned GrimAC config that performs close to paid Vulcan.",
    "تطوير كونفج موجود": "Improve an existing config",
    "GrimAC مطوّر": "Tuned GrimAC",
    "قسم الديسكورد": "Discord",
    "مجتمع الديسكورد": "Discord Community",
    "سيرفر جاهز يفتح فيه أعضاءك من أول يوم، أو بوت يسوي بالضبط اللي تحتاجه سيرفرك.": "A ready-made server your members can join from day one, or a bot that does exactly what your server needs.",
    "سيرفرات جاهزة": "Ready-made Servers",
    "أجهز لك سيرفر ديسكورد كامل — رومات، رتب، صلاحيات وتصميم — تسلمه جاهز وتبدأ تستقبل الأعضاء على طول، بدون ما تتعب في الإعداد.": "I'll set up a complete Discord server — channels, roles, permissions, and design — delivered ready so you can start welcoming members right away, no setup hassle.",
    "بوتات ديسكورد": "Discord Bots",
    "أبرمج لك بوت بأي فكرة في بالك — إدارة، ترحيب، حماية، ألعاب داخل السيرفر... أو حتى فكرة غريبة ما شفتها بمكان ثاني، من الصفر.": "I'll build a bot for any idea you have — moderation, welcome messages, protection, in-server games... or even something you haven't seen anywhere else, built from scratch.",
    "قسم البرمجة": "Coding",
    "البرمجة بشكل عام": "General Coding",
    "برمجة في أغلب المجالات — من مشروع كامل إلى تعديل بسيط على كود موجود.": "Coding across most fields — from a full project to a small edit on existing code.",
    "برمجة عامة": "General Development",
    "أشتغل بأغلب لغات البرمجة، وأختار الأداة المناسبة حسب مشروعك مو حسب اللي أعرفه بس.": "I work across most programming languages, and pick the right tool for your project, not just what I know best.",
    "مواقع إلكترونية": "Websites",
    "أسوي لك موقع من الصفر بالشكل اللي تبيه، سواء موقع تعريفي، متجر، أو أي فكرة عندك — من التصميم لين الرفع.": "I'll build you a website from scratch in the style you want — a landing page, a store, or any idea you have — from design to launch.",
    "تعديل أكواد": "Code Edits",
    "عندك كود أو مشروع جاهز وتبي تعديل عليه؟ أدخل عليه وأطوره حسب اللي تحتاجه بالضبط، بدون ما أعيد بناءه من الصفر لو مو لازم.": "Have an existing project you want changes to? I'll dive in and develop it exactly to your needs, without rebuilding it from scratch unless necessary.",
    "برمجة تطبيقات": "App Development",
    "أبني لك التطبيق كامل، من أول فكرة على الورق لين يصير نسخة تقدر تستخدمها فعلًا.": "I'll build your app from the ground up, from the first idea on paper to a version you can actually use.",
    "مشاريع برمجية": "Software Projects",
    "أي شي يخص البرمجة عمومًا، مشروعك أمانة عندي من أول خطوة لين التسليم.": "Anything code-related in general — your project is in safe hands from the first step to delivery.",
    "قسم الخدمات": "Services",
    "عندك مشكلة؟ هذا بالضبط اللي نسويه — نفحص، نلقى السبب، ونحله. وكل هذا بأرخص الأسعار وأعلى جودة.": "Got a problem? That's exactly what we do — diagnose, find the cause, and fix it. All at the lowest prices and highest quality.",
    "البوت توقف عن الرد على الأوامر": "The bot stopped responding to commands",
    "حل مشاكل بوتات الديسكورد": "Discord Bot Troubleshooting",
    "بوتك توقف فجأة أو صار فيه خطأ؟ أفتح الكود وأدور على المشكلة وأصلحها بأسرع وقت.": "Your bot suddenly stopped or has a bug? I'll open the code, find the issue, and fix it fast.",
    "تم الحل ✓": "Resolved ✓",
    "إعداد السيرفر متوقف في المنتصف": "Server setup stuck halfway",
    "إكمال السيرفرات": "Server Completion",
    "سيرفرك وقف في النص وما لقيت وقت تكمله؟ أستلمه من نفس النقطة اللي وصلت لها وأخلصه لك مرتب.": "Your server setup stalled and you never had time to finish it? I'll pick it up exactly where you left off and finish it cleanly.",
    "خطأ غير معروف السبب": "Unknown cause of error",
    "حل الأخطاء البرمجية": "Bug Fixing",
    "طالع خطأ برمجي وما تدري وينه بالضبط؟ ابعثه لي، أدور على السبب وأشرحه لك وأصلحه.": "Seeing a code error and not sure where it's coming from? Send it over — I'll find the cause, explain it, and fix it.",
    "البلقن أو المود أو الموقع ما يشتغل بشكل صحيح": "Plugin, mod, or site isn't working right",
    "صيانة البلقنات والمودات والمواقع": "Plugin, Mod & Site Maintenance",
    "بلقن أو مود أو موقع عندك يسوي مشاكل أو ما يفتح صح؟ أدور على سبب العطل بالضبط وأرجعه يشتغل زي ما يفترض.": "A plugin, mod, or site causing problems or not opening right? I'll find the exact cause and get it working the way it should.",
    "قسم الأسعار": "Pricing",
    "أغلب الخدمات تبدأ من 2$ إلى 5$ كحد أدنى، وبعدين يزيد السعر تدريجيًا حسب حجم الطلب وتفاصيله. ضيف اللي يهمك لطلبك، وأرسله لي عبر ديسكورد ونحدد السعر النهائي مع بعض قبل ما نبدأ.": "Most services start from a minimum of $2 to $5, and the price then increases gradually based on the size and details of the order. Add what matters to you to your order and send it to me on Discord, and we'll agree on the final price before we start.",
    "تبدأ من 2$ - 5$": "Starting from $2 - $5",
    "وتزيد حسب حجم وتفاصيل الطلب": "increases based on order size & details",
    "بلقن مخصص من الصفر": "Custom plugin from scratch",
    "تعديل بلقن أو مود موجود": "Edit an existing plugin or mod",
    "ضبط كونفجات وأداء السيرفر": "Config & server performance tuning",
    "أضف للطلب": "Add to order",
    "مُضاف ✓": "Added ✓",
    "التفاصيل": "Details",
    "سيرفر جاهز كامل التصميم": "Fully designed ready-made server",
    "بوت مخصص بأي فكرة": "Custom bot, any idea",
    "إكمال سيرفر متوقف": "Finish a stalled server",
    "مشروع أو تطبيق كامل": "A full project or app",
    "تصميم موقع إلكتروني": "Website design",
    "تعديل كود موجود": "Edit existing code",
    "حل خطأ برمجي محدد": "Fix a specific bug",
    "الأسعار المكتوبة هي الحد الأدنى فقط، وما نعطي سعر نهائي ثابت مسبقًا لأن كل طلب يختلف — كلمنا وحدد لنا تفاصيل مشروعك ونرد عليك بسعر فورًا.": "The listed prices are only the minimum, and we don't give a fixed final price upfront because every order is different — talk to us and share your project details, and we'll get back to you with a price right away.",
    "تواصل معنا": "Contact Us",
    "أسرع طريقة نرد عليك فيها هي عبر سيرفر الديسكورد.": "The fastest way to reach us is through the Discord server.",
    "للطلبات: توجه لقناة الطلبات داخل السيرفر — ولو واجهتك أي مشكلة: افتح تذكرة في قناة الدعم.": "For orders: head to the orders channel on the server. Running into an issue? Open a ticket in the support channel.",
    "البريد الإلكتروني": "Email",
    "نسخ": "Copy",
    "حساب ديسكورد": "Discord Username",
    "آيدي الديسكورد": "Discord ID",
    "سيرفر المتجر": "Store Server",
    "دخول السيرفر": "Join Server",
    "جاهز تبدأ مشروعك الجاي؟": "Ready to start your next project?",
    "انضم للسيرفر اليوم، وخل فكرتك تتحول لشي حقيقي — بلقن، بوت، أو مشروع كامل.": "Join the server today, and let your idea become real — a plugin, a bot, or a complete project.",
    "انضم للديسكورد": "Join Discord",
    "شوف الباقات": "View Packages",
    "نشتغل في كل اللي يخص ماين كرافت والديسكورد والبرمجة — من الفكرة الأولى لين التسليم النهائي. مشروعك أمانة عندنا من أول خطوة.": "We work across everything Minecraft, Discord, and coding — from the first idea to final delivery. Your project is in safe hands from step one.",
    "التنقل": "Navigation",
    "الدعم والتواصل": "Support & Contact",
    "الخدمات وحل المشاكل": "Services & Troubleshooting",
    "معلومات التواصل": "Contact Info",
    "تذاكر الدعم عبر ديسكورد": "Support tickets on Discord",
    "© 2026 Visit Store — جميع الحقوق محفوظة": "© 2026 Visit Store — All rights reserved",
    "شكرًا لزيارتك، نشوفك في السيرفر": "Thanks for visiting, see you on the server",
    "هذا الموقع مستقل ومختص بتقديم خدمات مخصصة، وغير تابع أو مرتبط رسميًا بـ Mojang Studios أو Discord Inc.": "This site is independent and provides custom services; it is not officially affiliated with Mojang Studios or Discord Inc.",
    "طلبك": "Your Order",
    "لسه ما اخترت أي خدمة — روح لقسم الأسعار وضيف اللي يهمك.": "You haven't picked any services yet — head to the pricing section and add what you need.",
    "راح نجهز لك رسالة جاهزة فيها كل الخدمات المختارة عشان ترسلها لنا مباشرة عبر ديسكورد.": "We'll prepare a ready-made message with all the selected services so you can send it to us directly on Discord.",
    "إرسال الطلب عبر ديسكورد": "Send Order via Discord",
    "تمت الإضافة لطلبك! تواصل معنا الحين عبر سيرفر الديسكورد أو الإيميل عشان نكمل التفاصيل.": "Added to your order! Reach out now via our Discord server or email so we can sort out the details.",
    "ادخل السيرفر": "Join the Server",
    "راسلنا بالإيميل": "Email Us",
    "أو تواصل معنا مباشرة": "Or reach us directly"
  };

  const originalText = new WeakMap();
  function translatePage(lang){
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node){
        const p = node.parentElement;
        if(!p) return NodeFilter.FILTER_REJECT;
        if(p.closest('script,style')) return NodeFilter.FILTER_REJECT;
        // skip values that must stay as-is (email, discord id, links, mono ids)
        if(p.closest('.value, #cartList')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    let n;
    while((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(node=>{
      if(!originalText.has(node)) originalText.set(node, node.textContent);
      const orig = originalText.get(node);
      const trimmed = orig.trim();
      if(lang === 'en' && TRANSLATIONS[trimmed]){
        node.textContent = orig.replace(trimmed, TRANSLATIONS[trimmed]);
      } else {
        node.textContent = orig;
      }
    });
    document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'ar');
    document.documentElement.setAttribute('dir', lang === 'en' ? 'ltr' : 'rtl');
    document.title = lang === 'en' ? TRANSLATIONS["Visit Store — خدمات ماين كرافت، ديسكورد، وبرمجة"] : "Visit Store — خدمات ماين كرافت، ديسكورد، وبرمجة";
    const btn = document.getElementById('langToggle');
    if(btn) btn.textContent = lang === 'en' ? 'عربي' : 'EN';
    renderCart();
  }
  document.getElementById('langToggle').addEventListener('click', ()=>{
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    translatePage(currentLang);
  });

  // scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach(el=>io.observe(el));

  // animate capacity bar in when visible
  const capFill = document.getElementById('capFill');
  const capIo = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ capFill.style.width = '70%'; capIo.unobserve(e.target); } });
  }, { threshold: 0.4 });
  capIo.observe(document.getElementById('capacity'));

  // close mobile nav on link click
  document.querySelectorAll('nav a').forEach(a=>{
    a.addEventListener('click', ()=>{ document.getElementById('nav-toggle').checked = false; });
  });

  // copy to clipboard
  function flashCopied(btn){
    const original = btn.textContent;
    btn.textContent = (currentLang === 'en') ? 'Copied ✓' : 'تم النسخ ✓';
    setTimeout(()=>{ btn.textContent = original; }, 1600);
  }
  function fallbackCopy(text){
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus(); ta.select();
    try{ document.execCommand('copy'); } catch(err){ /* no-op */ }
    document.body.removeChild(ta);
  }
  function copyVal(id, btn){
    const text = document.getElementById(id).textContent.trim();
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(()=>flashCopied(btn)).catch(()=>{ fallbackCopy(text); flashCopied(btn); });
    } else {
      fallbackCopy(text); flashCopied(btn);
    }
  }

  // ---------- order cart logic ----------
  let cartItems = [];
  const cartList = document.getElementById('cartList');
  const cartBadge = document.getElementById('cartBadge');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartScrim = document.getElementById('cartScrim');
  const cartFab = document.getElementById('cartFab');
  const cartClose = document.getElementById('cartClose');
  const sendOrderBtn = document.getElementById('sendOrder');

  function renderCart(){
    if(cartItems.length === 0){
      cartList.innerHTML = (currentLang === 'en')
        ? '<div class="cart-empty">You haven\'t picked any services yet — head to the pricing section and add what you need.</div>'
        : '<div class="cart-empty">لسه ما اخترت أي خدمة — روح لقسم الأسعار وضيف اللي يهمك.</div>';
      cartBadge.style.display = 'none';
    } else {
      cartList.innerHTML = '';
      cartItems.forEach((item, idx)=>{
        const row = document.createElement('div');
        row.className = 'cart-item';
        const displayName = (currentLang === 'en' && TRANSLATIONS[item]) ? TRANSLATIONS[item] : item;
        const tagText = (currentLang === 'en') ? 'On request' : 'حسب الطلب';
        const removeLabel = (currentLang === 'en') ? 'Remove' : 'حذف';
        row.innerHTML = `
          <div>
            <div class="ci-name">${displayName}</div>
            <div class="ci-tag">${tagText}</div>
          </div>
          <button class="cart-remove" data-idx="${idx}" aria-label="${removeLabel}">✕</button>
        `;
        cartList.appendChild(row);
      });
      cartBadge.style.display = 'flex';
      cartBadge.textContent = cartItems.length;
      cartList.querySelectorAll('.cart-remove').forEach(btn=>{
        btn.addEventListener('click', ()=>{
          cartItems.splice(Number(btn.dataset.idx), 1);
          renderCart();
        });
      });
    }
    updateAddButtons();
  }

  function updateAddButtons(){
    document.querySelectorAll('.btn-add').forEach(btn=>{
      const name = btn.dataset.item;
      if(cartItems.includes(name)){
        btn.textContent = (currentLang === 'en') ? 'Added ✓' : 'مُضاف ✓';
        btn.classList.add('added');
      } else {
        btn.textContent = (currentLang === 'en') ? 'Add to order' : 'أضف للطلب';
        btn.classList.remove('added');
      }
    });
  }

  document.querySelectorAll('.btn-add').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const name = btn.dataset.item;
      let added = false;
      if(!cartItems.includes(name)){
        cartItems.push(name);
        added = true;
      } else {
        cartItems = cartItems.filter(i=>i!==name);
      }
      renderCart();
      if(added){
        document.getElementById('contact').scrollIntoView({ behavior:'smooth' });
        showOrderToast();
      }
    });
  });

  const orderToast = document.getElementById('orderToast');
  let toastTimer = null;
  function showOrderToast(){
    orderToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>{ orderToast.classList.remove('show'); }, 7000);
  }
  document.getElementById('otClose').addEventListener('click', ()=>{
    orderToast.classList.remove('show');
    clearTimeout(toastTimer);
  });

  function openCart(){ cartDrawer.classList.add('open'); cartScrim.classList.add('open'); }
  function closeCart(){ cartDrawer.classList.remove('open'); cartScrim.classList.remove('open'); }
  cartFab.addEventListener('click', ()=>{ cartDrawer.classList.contains('open') ? closeCart() : openCart(); });
  cartClose.addEventListener('click', closeCart);
  cartScrim.addEventListener('click', closeCart);

  sendOrderBtn.addEventListener('click', (e)=>{
    if(cartItems.length === 0) return;
    const names = cartItems.map(item => (currentLang === 'en' && TRANSLATIONS[item]) ? TRANSLATIONS[item] : item);
    const summary = (currentLang === 'en')
      ? 'I would like to order: ' + names.join(', ') + ' — please send me the price details.'
      : 'أبي أطلب: ' + names.join('، ') + ' — ابي تفاصيل السعر لو سمحت.';
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(summary).catch(()=>fallbackCopy(summary));
    } else {
      fallbackCopy(summary);
    }
  });

  renderCart();
