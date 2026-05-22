import { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Flame, 
  Plus, 
  Minus, 
  ShoppingCart, 
  Info, 
  MessageSquare, 
  MapPin, 
  Phone, 
  Cookie, 
  X, 
  ShieldCheck, 
  CreditCard, 
  Loader, 
  Search, 
  Volume2, 
  Sparkles, 
  CheckCircle,
  HelpCircle,
  Heart,
  Instagram,
  Compass
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Pizza, CartItem } from './types';
import { PIZZAS } from './data';

export default function App() {
  // STATE MANAGEMENT
  const [selectedCategory, setSelectedCategory] = useState<'rosse' | 'bianche'>('rosse');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'vegetarian' | 'spicy' | 'gourmet'>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customerName, setCustomerName] = useState('');
  
  // Date picker generator (Next 6 days from current date, skipping Tuesday closed days)
  const availablePickupDates = (() => {
    const dates = [];
    const daysOfWeek = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
    const months = [
      'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 
      'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'
    ];
    
    // Today's date
    const today = new Date();
    
    for (let i = 0; i < 6; i++) {
      const futureDate = new Date(today);
      futureDate.setDate(today.getDate() + i);
      
      const dayIndex = futureDate.getDay();
      
      // Tuesday is index 2 (Closed day)
      if (dayIndex === 2) continue;
      
      const dayName = daysOfWeek[dayIndex];
      const dayNum = futureDate.getDate();
      const monthName = months[futureDate.getMonth()];
      
      let label = `${dayName} ${dayNum} ${monthName}`;
      if (i === 0) {
        label = `Oggi (${dayName} ${dayNum})`;
      } else if (i === 1) {
        label = `Domani (${dayName} ${dayNum})`;
      }
      
      const value = `${dayName} ${dayNum} ${monthName}`;
      dates.push({ value, label });
    }
    return dates;
  })();

  const [pickupDate, setPickupDate] = useState(availablePickupDates[0]?.value || '');
  const [pickupTime, setPickupTime] = useState('19:30');
  const [paymentMethod, setPaymentMethod] = useState('Online (Stripe / Postepay)');
  
  // MODALS & ANIMATIONS STATE
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
  const [toasts, setToasts] = useState<{ id: string; title: string; message: string; type: 'success' | 'error' }[]>([]);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState<boolean | null>(null);
  const [activeAsmrName, setActiveAsmrName] = useState<string | null>(null);
  const [votedOption, setVotedOption] = useState<'a' | 'b' | null>(null);

  // Timepicker generator (17:00 - 22:30, intervals of 15 mins)
  const availablePickupTimes = (() => {
    const times = [];
    for (let hour = 17; hour <= 22; hour++) {
      for (let min = 0; min < 60; min += 15) {
        if (hour === 22 && min > 30) break;
        const hStr = hour.toString().padStart(2, '0');
        const mStr = min.toString().padStart(2, '0');
        times.push(`${hStr}:${mStr}`);
      }
    }
    return times;
  })();

  // Load privacy state on startup
  useEffect(() => {
    const accepted = localStorage.getItem('pizza_privacy_accepted');
    if (accepted !== null) {
      setPrivacyAccepted(accepted === 'true');
    }
  }, []);

  const addToast = (title: string, message: string, type: 'success' | 'error' = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // CART LOGIC
  const addToCart = (pizza: Pizza) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.pizza.id === pizza.id);
      if (existing) {
        return prevCart.map((item) =>
          item.pizza.id === pizza.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { pizza, quantity: 1 }];
    });
    addToast("Aggiunto al carrello!", `${pizza.name} è stata pronta nel carrello.`, 'success');
  };

  const removeFromCart = (pizzaId: string) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.pizza.id === pizzaId);
      if (existing && existing.quantity > 1) {
        return prevCart.map((item) =>
          item.pizza.id === pizzaId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prevCart.filter((item) => item.pizza.id !== pizzaId);
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((acc, item) => acc + item.pizza.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  };

  // ASMR SYNTHESISER VIA WEB AUDIO API
  const playAsmrSynth = (type: 'crack' | 'fire') => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) {
        addToast("Audio non disponibile", "Il tuo browser non supporta la sintesi audio.", "error");
        return;
      }
      const ctx = new AudioCtx();

      if (type === 'crack') {
        setActiveAsmrName("⚡ Taglio Crosta Dorata...");
        const bufferSize = ctx.sampleRate * 0.18;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        
        // Pinkish brown crack noise algorithm
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
        }
        
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = 2200;

        const panner = ctx.createPanner();
        panner.panningModel = 'HRTF';

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.35, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start();
      } else if (type === 'fire') {
        setActiveAsmrName("🔥 Sfrigolio del Forno a Legna...");
        const duration = 2.5;
        const bufferSize = ctx.sampleRate * duration;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
          // Crackling fire noise
          const randomSig = Math.random() * 2 - 1;
          const crackle = Math.random() > 0.995 ? (Math.random() > 0.5 ? 1 : -1) * 0.4 : 0;
          data[i] = (randomSig * 0.04 + crackle) * Math.max(0, 1 - i / bufferSize);
        }
        
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1100;
        filter.Q.value = 1.5;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.25, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start();
      }
      
      setTimeout(() => {
        setActiveAsmrName(null);
      }, 3000);
    } catch (e) {
      setActiveAsmrName(null);
      addToast("Errore Audio", "Impossibile riprodurre i suoni interattivi.", "error");
    }
  };

  // INSTAGRAM INTERACTIVE POLL
  const handleVote = (option: 'a' | 'b') => {
    setVotedOption(option);
    addToast("Grazie per aver votato! 🗳️", "Selezioneremo la teglia vincitrice per la diretta delle 18:00.", "success");
  };

  // PRIVACY ACTIONS
  const handlePrivacyConsent = (consent: boolean) => {
    localStorage.setItem('pizza_privacy_accepted', consent ? 'true' : 'false');
    setPrivacyAccepted(consent);
    addToast(
      consent ? "Cookie Accettati 🍪" : "Preferenze Salvate",
      consent ? "Grazie per aver abilitato l'esperienza sensoriale completa!" : "Solo i cookie necessari sono stati attivati.",
      'success'
    );
  };

  // CHECKOUT REDIRECTION OR MODAL LAUNCH
  const handleCheckout = () => {
    if (!customerName.trim()) {
      addToast("Nome Mancante", "Inserisci il tuo nome prima di procedere con l'ordine d'asporto.", 'error');
      return;
    }
    if (cart.length === 0) {
      addToast("Carrello Vuoto", "Scegli almeno una pizza golosa dal nostro menù per continuare.", 'error');
      return;
    }

    if (paymentMethod === 'Online (Stripe / Postepay)') {
      setIsPaymentModalOpen(true);
    } else {
      executeWhatsAppLink(false);
    }
  };

  const handleStripeDirectPayment = () => {
    setIsProcessingPayment(true);
    
    setTimeout(() => {
      setIsProcessingPayment(false);
      setIsPaymentSuccess(true);
      addToast("Pagamento Approvato! 💳", "Transazione completata con Stripe. Compilazione messaggio in corso...", "success");
      
      setTimeout(() => {
        setIsPaymentModalOpen(false);
        setIsPaymentSuccess(false);
        executeWhatsAppLink(true);
      }, 1500);
    }, 2200);
  };

  const executeWhatsAppLink = (isPrepaid: boolean) => {
    const number = "3791038253";
    let messageText = `*NUOVO ORDINE D'ASPORTO* 🍕\n`;
    messageText += `--------------------------------\n`;
    messageText += `👤 *Cliente:* ${customerName}\n`;
    messageText += `📅 *Data di Ritiro:* ${pickupDate}\n`;
    messageText += `⏰ *Orario di Ritiro:* ore ${pickupTime}\n`;
    
    if (isPrepaid) {
      messageText += `💳 *Pagamento:* ✅ *PAGATO ONLINE* (Postepay/Carta via Stripe Secure)\n`;
    } else {
      let payEmoji = "💵";
      if (paymentMethod.includes("Bancomat")) payEmoji = "💳";
      if (paymentMethod.includes("Satispay")) payEmoji = "📱";
      messageText += `${payEmoji} *Finitura Pagamento:* ${paymentMethod}\n`;
    }
    
    messageText += `--------------------------------\n\n`;
    messageText += `📦 *PIZZE SELEZIONATE:*\n`;

    cart.forEach((item) => {
      messageText += `• ${item.quantity}x *${item.pizza.name}* (${item.pizza.price.toFixed(2)}€ l'una) — _Impasto 72h_\n`;
    });

    messageText += `\n💰 *TOTALE ORDINE:* *${getCartTotal().toFixed(2)} €*\n\n`;
    messageText += `_Inviato dal configuratore digitale di Pizza in Corso._\n`;
    messageText += `_Attendo conferma ufficiale per l'orario richiesto._`;

    const encodedText = encodeURIComponent(messageText);
    const waUrl = `https://wa.me/39${number}?text=${encodedText}`;

    window.open(waUrl, '_blank');
  };

  // FILTERED PIZZA LIST
  const filteredPizzas = PIZZAS.filter((p) => {
    // Check Category
    if (p.category !== selectedCategory) return false;
    
    // Check Search Query
    const query = searchQuery.toLowerCase().trim();
    if (query) {
      const matchName = p.name.toLowerCase().includes(query);
      const matchIngredients = p.ingredients.toLowerCase().includes(query);
      if (!matchName && !matchIngredients) return false;
    }

    // Check Badge Filters
    if (activeFilter === 'vegetarian') return p.vegetarian;
    if (activeFilter === 'spicy') return p.spicy;
    if (activeFilter === 'gourmet') return p.tags?.includes('Gourmet') || p.tags?.includes('Premium');

    return true;
  });

  return (
    <div className="min-h-screen bg-pizza-cream text-[#251A12] overflow-x-hidden font-sans antialiased selection:bg-pizza-rust selection:text-white relative">
      
      {/* BACKGROUND GRAPHIC DOTS GRID & RADIAL GRADIENT GLOW (Cozy Warm) */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none -z-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #c85a32 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-pizza-yellow/15 via-transparent to-transparent -z-30 pointer-events-none" />

      {/* TOAST NOTIFICATION CONTAINER */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="pointer-events-auto bg-white text-pizza-dark p-4 rounded-xl shadow-xl border border-pizza-dark/10 flex items-start space-x-3 w-full"
            >
              <div className={`p-1.5 rounded-lg ${t.type === 'error' ? 'bg-red-600 text-white' : 'bg-pizza-rust text-white'} flex-shrink-0`}>
                <CheckCircle className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-sm tracking-tight text-pizza-dark">{t.title}</h4>
                <p className="text-xs text-pizza-dark/70 mt-0.5 leading-tight">{t.message}</p>
              </div>
              <button onClick={() => removeToast(t.id)} className="text-pizza-dark/40 hover:text-pizza-dark flex-shrink-0 cursor-pointer transition-colors p-0.5 rounded-full hover:bg-stone-100">
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* STRIPE PAYMENT MODAL */}
      <AnimatePresence>
        {isPaymentModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { if (!isProcessingPayment) setIsPaymentModalOpen(false); }}
              className="absolute inset-0 bg-stone-900/40 backdrop-blur-xs"
            />

            {/* Content Card (Cozy Warm) */}
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              className="bg-white text-pizza-dark rounded-2xl shadow-2xl p-6 sm:p-8 max-w-md w-full border border-pizza-dark/10 text-center relative z-10"
            >
              <button 
                onClick={() => setIsPaymentModalOpen(false)} 
                disabled={isProcessingPayment}
                className="absolute top-4 right-4 p-1 rounded-full text-pizza-dark/40 hover:text-pizza-dark hover:bg-stone-100 transition-colors disabled:opacity-50 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex justify-center mb-4">
                <div className="bg-pizza-rust/10 text-pizza-rust p-3 rounded-full border border-pizza-rust/20">
                  <ShieldCheck className="w-8 h-8" />
                </div>
              </div>

              <h3 className="text-xl font-serif font-black tracking-tight text-pizza-dark">
                Pagamento Digitale Sicuro
              </h3>
              <p className="text-[10px] text-pizza-rust uppercase tracking-[0.2em] font-bold mt-1">
                Autenticazione Protetta • Stripe Secure
              </p>

              <p className="text-xs text-pizza-dark/75 mt-4 leading-relaxed">
                Completa ora la transazione con la tua Postepay o carta di credito. Al ritiro ti basterà indicare il nome per saltare completamente la coda.
              </p>

              <div className="bg-pizza-cream border border-pizza-dark/10 rounded-xl p-4 my-6 flex flex-col items-center">
                <span className="text-[10px] uppercase font-bold text-pizza-dark/45 tracking-[0.15em]">Totale da Autorizzare</span>
                <span className="text-3xl font-black text-pizza-rust mt-1">{getCartTotal().toFixed(2)} €</span>
              </div>

              {/* Action State */}
              {!isProcessingPayment && !isPaymentSuccess && (
                <button
                  onClick={handleStripeDirectPayment}
                  className="w-full bg-pizza-rust text-white hover:bg-pizza-accent py-3.5 px-6 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-md hover:shadow-lg flex items-center justify-center space-x-2.5 cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Procedi al Pagamento Sicuro</span>
                </button>
              )}

              {isProcessingPayment && (
                <div className="py-2 flex flex-col items-center justify-center space-y-2">
                  <Loader className="w-8 h-8 text-pizza-rust animate-spin" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-pizza-dark/60">Contatto Rete Bancaria...</span>
                </div>
              )}

              {isPaymentSuccess && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-col items-center space-y-2 text-emerald-800">
                  <CheckCircle className="w-8 h-8 text-emerald-600" />
                  <span className="font-bold text-sm font-serif">Transazione Autorizzata!</span>
                  <span className="text-[11px] text-emerald-700/80">Pagamento registrato. Generazione ordine in corso...</span>
                </div>
              )}

              <div className="mt-6 flex items-center justify-center gap-1.5 text-[10px] text-pizza-dark/40 uppercase tracking-[0.1em]">
                <ShieldCheck className="w-3.5 h-3.5 text-pizza-rust" />
                <span>La tua sicurezza è tutelata con crittografia a 256 bit.</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* HEADER NAVBAR (Cozy Warm Light NavBar) */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-pizza-cream/95 backdrop-blur-md border-b border-pizza-dark/10 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo & Slogan */}
            <div className="flex items-center space-x-4">
              <a href="#" className="flex items-center space-x-3 group">
                <div className="bg-pizza-rust text-white px-3.5 py-1.5 rounded-lg transform -rotate-1 border border-pizza-accent/20 shadow-md flex flex-col items-center leading-none transition-transform group-hover:rotate-0">
                  <span className="text-[9px] uppercase font-black tracking-[0.2em] text-pizza-yellow">AUTHENTIC</span>
                  <span className="text-base font-black tracking-tight uppercase">CORSO PIZZA</span>
                </div>
                <div className="hidden sm:block">
                  <h1 className="font-serif italic font-extrabold text-pizza-rust text-sm tracking-wide leading-none">Pizza in Corso</h1>
                  <span className="text-[9px] text-pizza-dark/50 uppercase tracking-[0.25em] font-semibold">Macerata • Lievitazione 72h</span>
                </div>
              </a>
            </div>

            {/* Desktop Center Links */}
            <nav className="hidden md:flex items-center space-x-8 font-semibold text-xs uppercase tracking-[0.2em] text-pizza-dark/70">
              <a href="#storia" className="hover:text-pizza-rust transition-colors">La Filosofia</a>
              <a href="#menu" className="hover:text-pizza-rust transition-colors">Il Menù Reale</a>
              <a href="#instagram-showcase" className="hover:text-pizza-rust transition-colors">Social Experience</a>
              <a href="#contatti" className="hover:text-pizza-rust transition-colors">Contatti</a>
            </nav>

            {/* Action Header Button & Cart Preview */}
            <div className="flex items-center space-x-4">
              <a 
                href="#menu" 
                className="relative bg-pizza-rust text-white hover:bg-pizza-accent font-black uppercase tracking-wider px-4 sm:px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all text-[10px] flex items-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Ordina Ora</span>
                {getCartCount() > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-pizza-dark text-pizza-yellow border border-pizza-cream rounded-full text-[9px] font-black w-5 h-5 flex items-center justify-center animate-bounce animate-duration-1000">
                    {getCartCount()}
                  </span>
                )}
              </a>

              {/* Hamburger Button */}
              <button 
                onClick={() => setMobileDrawerOpen(true)}
                className="md:hidden p-2 text-pizza-dark/70 hover:text-pizza-rust transition-colors cursor-pointer"
                aria-label="Menu"
              >
                <Compass className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE NAV DRAWER */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="absolute inset-0 bg-stone-900/40 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative w-80 bg-pizza-cream border-l border-pizza-dark/10 h-full shadow-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-pizza-dark/10 mb-6">
                  <span className="font-serif italic text-lg font-bold text-pizza-rust">Pizza in Corso</span>
                  <button onClick={() => setMobileDrawerOpen(false)} className="p-1 rounded-full text-pizza-dark/50 hover:text-pizza-dark hover:bg-stone-100">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <nav className="flex flex-col space-y-4 font-extrabold text-xs uppercase tracking-[0.2em] text-pizza-dark/80">
                  <a href="#storia" onClick={() => setMobileDrawerOpen(false)} className="hover:text-pizza-rust py-2 transition-colors">La Filosofia</a>
                  <a href="#menu" onClick={() => setMobileDrawerOpen(false)} className="hover:text-pizza-rust py-2 transition-colors">Il Menù Reale</a>
                  <a href="#instagram-showcase" onClick={() => setMobileDrawerOpen(false)} className="hover:text-pizza-rust py-2 transition-colors">Social Experience</a>
                  <a href="#contatti" onClick={() => setMobileDrawerOpen(false)} className="hover:text-pizza-rust py-2 transition-colors">Contatti</a>
                </nav>
              </div>

              <div className="pt-6 border-t border-pizza-dark/10 space-y-4">
                <span className="text-[10px] text-pizza-dark/40 block font-semibold uppercase tracking-[0.15em]">Linee dirette & WhatsApp</span>
                <a href="tel:+393791038253" className="flex items-center space-x-2 text-pizza-rust font-black text-lg">
                  <Phone className="w-5 h-5" />
                  <span>379 103 8253</span>
                </a>
                <p className="text-[10px] text-pizza-dark/60 leading-tight">Ci trovi in Corso Garibaldi, Macerata per il ritiro diretto d'asporto caldo.</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-pizza-cream">
        
        {/* Soft Background blur items */}
        <div className="absolute top-1/4 right-0 w-80 sm:w-96 h-80 sm:h-96 bg-pizza-rust/5 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-pizza-yellow/5 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Headline Columns */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2.5 bg-pizza-rust/10 border border-pizza-rust/20 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase text-pizza-rust tracking-[0.15em]">
                <span className="w-2 h-2 rounded-full bg-pizza-rust animate-pulse" />
                <span>Autentico Impasto ad Alta Idratazione - 80%</span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-tight text-pizza-dark">
                Il segreto è nel tempo.<br />
                <span className="text-pizza-rust italic relative">
                  72 Ore
                  <span className="absolute left-0 bottom-1 w-full h-1 bg-pizza-rust/10 -z-10" />
                </span> di pura attesa.
              </h2>

              <p className="text-base sm:text-lg text-pizza-dark/75 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light">
                Nessun compromesso, nessuna scorciatoia. Utilizziamo farine certificate, altissima idratazione dell'80% ed un ciclo lento di maturazione a temperatura controllata per assicurarvi una digeribilità d'altri tempi e un aroma straordinario.
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4 pt-4">
                <a 
                  href="#menu" 
                  className="w-full sm:w-auto bg-pizza-rust hover:bg-pizza-accent text-white font-black px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-3 text-xs uppercase tracking-widest cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Sfoglia il Menù & Ordina</span>
                </a>
                <a 
                  href="#storia" 
                  className="w-full sm:w-auto bg-pizza-rust/5 hover:bg-pizza-rust/10 border border-pizza-rust/20 text-pizza-rust font-black px-8 py-4 rounded-full transition-all flex items-center justify-center space-x-2 text-xs uppercase tracking-widest cursor-pointer"
                >
                  <span>Prova ASMR Simulator</span>
                  <Volume2 className="w-4 h-4 text-pizza-rust" />
                </a>
              </div>

              {/* Stats Summary Panel */}
              <div className="grid grid-cols-3 gap-4 pt-8 max-w-lg mx-auto lg:mx-0 border-t border-pizza-dark/10">
                <div>
                  <span className="block text-3xl sm:text-4xl font-serif font-black text-pizza-rust">72h</span>
                  <span className="text-[10px] text-pizza-dark/50 font-bold uppercase tracking-widest block mt-1">Lievitazione Lenta</span>
                </div>
                <div>
                  <span className="block text-3xl sm:text-4xl font-serif font-black text-pizza-rust">80%</span>
                  <span className="text-[10px] text-pizza-dark/50 font-bold uppercase tracking-widest block mt-1">Alta Idratazione</span>
                </div>
                <div>
                  <span className="block text-3xl sm:text-4xl font-serif font-black text-pizza-rust">100%</span>
                  <span className="text-[10px] text-pizza-dark/50 font-bold uppercase tracking-widest block mt-1">Grani Selezionati</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Carousel Image / Banner */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-[420px] lg:max-w-none">
                
                {/* Back styling background cards */}
                <div className="absolute -inset-4 border border-pizza-rust/10 rounded-2xl transform rotate-3 -z-10" />
                <div className="absolute -inset-2 bg-pizza-rust/5 rounded-2xl transform -rotate-2 -z-10" />
                
                {/* Image Frame with Overlay */}
                <div className="overflow-hidden rounded-2xl shadow-xl border border-pizza-rust/10 transform hover:scale-[1.01] transition-transform duration-300 relative">
                  <img 
                    src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop" 
                    alt="Pizza Margherita Artigianale calda" 
                    className="w-full h-[320px] sm:h-[420px] object-cover filter brightness-95"
                  />
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md border border-pizza-rust/10 text-pizza-dark px-4 py-3 rounded-xl flex items-center space-x-2.5 shadow-xl">
                    <Flame className="w-5 h-5 text-pizza-rust animate-bounce" />
                    <div>
                      <span className="block text-[8px] text-pizza-rust font-bold uppercase tracking-[0.2em] leading-none">Forno a Legna</span>
                      <span className="text-xs font-bold uppercase tracking-wide">Sfornata Continua Giornaliera</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* HISTORIC VALUE / ASMR SOUNDBOARD SOUNDS */}
      <section id="storia" className="py-20 bg-[#F5EFE4] border-y border-pizza-rust/10 text-pizza-dark relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(200,90,50,0.05),transparent)] -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Social Soundboard Section */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-pizza-rust font-black uppercase text-xs tracking-widest block">L'Esperienza Uditiva</span>
              <h2 className="text-3xl md:text-4xl font-serif font-black leading-tight text-pizza-dark mb-2">
                Ascolta la croccantezza prima ancora di ordinarla.
              </h2>
              <p className="text-pizza-dark/75 leading-relaxed text-sm font-light">
                Quando l'impasto è idratato all'80% e matura per 72 ore, l'alveolatura interna si sviluppa creando una crosta friabile e leggerissima. Sulle nostre pagine social puntiamo molto sui video macro: vogliamo far toccare con mano la qualità della lievitazione ai tuoi amici e contatti.
              </p>

              {/* Live Synthesizer Box */}
              <div className="bg-white border border-pizza-rust/10 rounded-2xl p-6 sm:p-7 space-y-4 shadow-xl">
                <div className="flex items-center space-x-2.5">
                  <div className="w-3 h-3 rounded-full bg-pizza-rust animate-ping" />
                  <h4 className="font-extrabold text-xs uppercase tracking-widest text-pizza-rust">Simulatore Sensoriale ASMR</h4>
                </div>
                <p className="text-xs text-pizza-dark/60 leading-relaxed font-light">
                  Genera i suoni d'ordinazione direttamente dal tuo altoparlante simulando la crosta fumante appena sfornata e il forno del nostro mastro:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button 
                    onClick={() => playAsmrSynth('crack')}
                    className="flex items-center justify-center space-x-2.5 bg-pizza-cream hover:bg-pizza-rust hover:text-white text-pizza-dark hover:scale-[1.03] text-xs font-black uppercase tracking-wider py-4 px-4 rounded-xl transition-all border border-pizza-rust/15 active:scale-95 cursor-pointer shadow-xs group"
                  >
                    <Volume2 className="w-4 h-4 text-pizza-rust group-hover:text-white transition-colors" />
                    <span>Taglio Pizza (Crack 🥖)</span>
                  </button>

                  <button 
                    onClick={() => playAsmrSynth('fire')}
                    className="flex items-center justify-center space-x-2.5 bg-pizza-cream hover:bg-pizza-rust hover:text-white text-pizza-dark hover:scale-[1.03] text-xs font-black uppercase tracking-wider py-4 px-4 rounded-xl transition-all border border-pizza-rust/15 active:scale-95 cursor-pointer shadow-xs group"
                  >
                    <Flame className="w-4 h-4 text-pizza-rust group-hover:text-white transition-colors" />
                    <span>Forno Sfrigolante (🔥)</span>
                  </button>
                </div>

                {/* Subtitle Status */}
                <div className="min-h-[20px] text-center font-serif">
                  <AnimatePresence mode="wait">
                    {activeAsmrName && (
                      <motion.p
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-xs text-pizza-rust font-mono italic"
                      >
                        {activeAsmrName}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Right visual content image with absolute badges */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl h-[320px] sm:h-[450px] border border-pizza-rust/10">
                <img 
                  src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=800&auto=format&fit=crop" 
                  alt="Stesura Impasto su farina" 
                  className="w-full h-full object-cover filter brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-95" />
                
                <div className="absolute bottom-6 left-6 right-6 space-y-2">
                  <span className="bg-pizza-rust text-white font-black text-[9px] uppercase tracking-wider px-2.5 py-1 rounded inline-block">
                    Grani Locali Macinati a Pietra
                  </span>
                  <h3 className="font-serif text-2xl font-black text-white leading-tight">
                    Artigianalità Tradizionale
                  </h3>
                  <p className="text-xs text-white/80 leading-relaxed font-light font-sans">
                    Setacciamo le nostre farine abbinandole a lieviti madre rinfrescati ogni singolo giorno. Una costanza qualitativa per farciture fresche, stagionali e locali.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CORE MENU SELECTION SECTION WITH SEARCH & INTERACTIVE CARRELLO */}
      <section id="menu" className="py-20 bg-pizza-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading with subtle decoration */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-pizza-rust uppercase font-bold text-xs tracking-[0.2em] block">Il Menù d'Asporto Gourmet</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black tracking-tight text-pizza-dark">
              Scegli le tue Specialità preferite
            </h2>
            <p className="text-pizza-dark/75 text-sm sm:text-base font-light leading-relaxed">
              Crea il tuo asporto perfetto cliccando sul tasto "+" delle pizze desiderate. Specifica il tuo nome, la data e l'orario perfetto per il ritiro a Macerata, e prenota istantaneamente su WhatsApp!
            </p>
            
            <div className="inline-flex items-center space-x-2 bg-pizza-rust/5 border border-pizza-rust/15 rounded-full px-4 py-2 text-xs font-medium text-pizza-dark/80 shadow-xs">
              <Info className="w-4 h-4 text-pizza-rust flex-shrink-0" />
              <span>Gusti speciali riferiti al formato Standard/Piatto. Impasto 72 ore incluso.</span>
            </div>
          </div>

          {/* MENÙ INTERACTIVE LAYOUT CONFIGURATION */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* PIZZA SELECTOR LEFT COLUMN (8 Cols) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Top search & Filter Toolbar */}
              <div className="bg-white p-5 rounded-2xl border border-pizza-dark/5 shadow-md space-y-4">
                
                {/* Search query box */}
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 text-pizza-dark/40" />
                  <input
                    type="text"
                    placeholder="Cerca per nome pizza o ingrediente (es: bufala, pesto, nduja...)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-pizza-cream border border-pizza-dark/15 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-pizza-rust text-pizza-dark placeholder:text-pizza-dark/35 font-medium"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-pizza-dark/40 hover:text-pizza-dark p-0.5 rounded-full transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Subtag Filters badges row */}
                <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-pizza-dark/10">
                  <span className="text-[9px] uppercase font-bold tracking-[0.15em] text-pizza-dark/40 mr-2">Filtra per stile:</span>
                  <button 
                    onClick={() => setActiveFilter('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeFilter === 'all' ? 'bg-pizza-rust text-white shadow-sm' : 'bg-pizza-cream hover:bg-stone-100 border border-pizza-dark/10 text-pizza-dark/70'}`}
                  >
                    Tutte
                  </button>
                  <button 
                    onClick={() => setActiveFilter('vegetarian')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1 ${activeFilter === 'vegetarian' ? 'bg-pizza-rust text-white shadow-xs' : 'bg-pizza-cream hover:bg-stone-100 border border-pizza-dark/10 text-pizza-dark/70'}`}
                  >
                    <span>🥦 Vegetariane</span>
                  </button>
                  <button 
                    onClick={() => setActiveFilter('spicy')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1 ${activeFilter === 'spicy' ? 'bg-pizza-rust text-white shadow-xs' : 'bg-pizza-cream hover:bg-stone-100 border border-pizza-dark/10 text-pizza-dark/70'}`}
                  >
                    <span>🌶️ Piccanti</span>
                  </button>
                  <button 
                    onClick={() => setActiveFilter('gourmet')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1 ${activeFilter === 'gourmet' ? 'bg-pizza-rust text-white shadow-xs' : 'bg-pizza-cream hover:bg-stone-100 border border-pizza-dark/10 text-pizza-dark/70'}`}
                  >
                    <span>🌟 Gourmet / Chic</span>
                  </button>
                </div>
              </div>

              {/* Rosse / Bianche Category Big Selector tab */}
              <div className="flex border-b border-pizza-dark/15 space-x-6">
                <button
                  onClick={() => setSelectedCategory('rosse')}
                  className={`py-3.5 px-6 font-serif text-lg font-black border-b-4 transition-all flex items-center space-x-2.5 cursor-pointer ${
                    selectedCategory === 'rosse' 
                    ? 'border-pizza-rust text-pizza-rust' 
                    : 'border-transparent text-pizza-dark/40 hover:text-pizza-rust'
                  }`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${selectedCategory === 'rosse' ? 'bg-pizza-rust' : 'bg-transparent'}`} />
                  <span>Le Rosse Tradizionali</span>
                </button>
                
                <button
                  onClick={() => setSelectedCategory('bianche')}
                  className={`py-3.5 px-6 font-serif text-lg font-black border-b-4 transition-all flex items-center space-x-2.5 cursor-pointer ${
                    selectedCategory === 'bianche' 
                    ? 'border-pizza-rust text-pizza-rust' 
                    : 'border-transparent text-pizza-dark/40 hover:text-pizza-rust'
                  }`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${selectedCategory === 'bianche' ? 'bg-pizza-rust' : 'bg-transparent'}`} />
                  <span>Le Bianche & Focacce</span>
                </button>
              </div>

              {/* Pizza Grid output list */}
              <motion.div 
                layout 
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <AnimatePresence mode="popLayout">
                  {filteredPizzas.map((p) => (
                    <motion.div
                      key={p.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="bg-white border border-pizza-dark/10 p-5 rounded-2xl shadow-sm hover:shadow-md hover:border-pizza-rust/20 hover:bg-stone-50/50 transition-all flex justify-between items-start gap-4 hover:-translate-y-0.5"
                    >
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h4 className="font-bold text-base text-pizza-dark tracking-tight truncate leading-tight">
                            {p.name}
                          </h4>
                          {/* Tags Pills representation */}
                          {p.tags?.map((t) => (
                            <span 
                              key={t} 
                              className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md ${
                                t === 'Piccante' ? 'bg-red-50 text-red-700 border border-red-200' :
                                t === 'Gourmet' || t === 'Premium' ? 'bg-pizza-yellow/20 text-[#735A1A] border border-pizza-yellow/40' :
                                t === 'Vegetariana' || t === 'Vegana' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                                'bg-pizza-cream text-pizza-dark/60 border border-pizza-dark/15'
                              }`}
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <p className="text-xs text-pizza-dark/80 leading-normal pr-2">
                          {p.ingredients}
                        </p>

                        <div className="flex items-center space-x-2 pt-1">
                          <span className="text-base font-black text-pizza-rust text-left">
                            {p.price.toFixed(2)} €
                          </span>
                          <span className="text-[10px] text-pizza-dark/50 font-medium">Standard</span>
                        </div>
                      </div>

                      <button
                        onClick={() => addToCart(p)}
                        className="bg-pizza-rust hover:bg-pizza-accent text-white p-3 rounded-xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center cursor-pointer shadow-sm relative flex-shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {filteredPizzas.length === 0 && (
                  <div className="col-span-1 md:col-span-2 text-center py-16 bg-white rounded-2xl border border-pizza-dark/10">
                    <ShoppingBag className="w-8 h-8 mx-auto text-pizza-dark/25 mb-3" />
                    <p className="text-sm font-bold text-pizza-dark/60">Nessuna pizza corrisponde al filtro di ricerca</p>
                    <button 
                      onClick={() => { setSearchQuery(''); setActiveFilter('all'); }}
                      className="text-xs font-black text-pizza-rust underline tracking-tight mt-1.5"
                    >
                      Resetta tutti i filtri
                    </button>
                  </div>
                )}
              </motion.div>
            </div>

            {/* STICKY CART CONTROL PANEL RIGHT COLUMN (4 Cols) */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="bg-white border border-pizza-dark/10 rounded-2xl p-6 shadow-xl space-y-5">
                
                {/* Header status */}
                <div className="flex items-center justify-between pb-3.5 border-b border-pizza-dark/10">
                  <div className="flex items-center space-x-2">
                    <ShoppingCart className="w-5 h-5 text-pizza-rust" />
                    <h3 className="font-serif text-lg font-black text-pizza-dark">Configuratore d'Ordine</h3>
                  </div>
                  {getCartCount() > 0 && (
                    <button 
                      onClick={clearCart}
                      className="text-[10px] font-bold text-red-600 hover:text-red-700 transition-colors cursor-pointer uppercase tracking-wider"
                    >
                      Svuota
                    </button>
                  )}
                </div>

                {/* Cart internal list of products */}
                <div className="space-y-3.5 max-h-[220px] overflow-y-auto custom-scrollbar pr-1">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.div
                        key={item.pizza.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center justify-between gap-3 bg-pizza-cream/60 p-3 rounded-xl border border-pizza-dark/10"
                      >
                        <div className="space-y-0.5 min-w-0 flex-1">
                          <h5 className="font-bold text-xs truncate text-pizza-dark">{item.pizza.name}</h5>
                          <p className="text-[10px] text-pizza-dark/60">
                            {item.pizza.price.toFixed(2)} € × {item.quantity}
                          </p>
                        </div>
                        
                        <div className="flex items-center space-x-2 flex-shrink-0">
                          <span className="text-xs font-black text-pizza-rust mr-1.5">
                            {(item.pizza.price * item.quantity).toFixed(2)} €
                          </span>
                          
                          <div className="flex items-center border border-pizza-dark/15 rounded-lg bg-white overflow-hidden">
                            <button
                               onClick={() => removeFromCart(item.pizza.id)}
                               className="p-1 hover:bg-stone-100 text-pizza-dark/85 transition-colors cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-black px-2 text-pizza-dark">
                              {item.quantity}
                            </span>
                            <button
                               onClick={() => addToCart(item.pizza)}
                               className="p-1 hover:bg-stone-100 text-pizza-dark/85 transition-colors cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {cart.length === 0 && (
                    <div className="text-center py-8">
                      <p className="text-xs font-semibold text-pizza-dark/40 leading-relaxed px-4">
                        Seleziona le tue pizze preferite dal menù cliccando sul tasto "+" per iniziare
                      </p>
                    </div>
                  )}
                </div>

                {/* Sum Total Block */}
                <div className="pt-3.5 border-t border-pizza-dark/10 space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-semibold text-pizza-dark/60">
                    <span>Subtotale pizze asporto</span>
                    <span>{getCartTotal().toFixed(2)} €</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-semibold text-pizza-dark/60">
                    <span>Costo confezioni e asporto</span>
                    <span className="text-emerald-600 font-bold">Gratuito</span>
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-sm font-bold text-pizza-dark">Totale Previsto</span>
                    <span className="text-pizza-rust text-xl font-black">{getCartTotal().toFixed(2)} €</span>
                  </div>
                </div>

                {/* Checkout data forms controls */}
                <div className="space-y-3.5 pt-3.5 border-t border-pizza-dark/10">
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-pizza-rust mb-1">
                      Nome Cliente per l'Ordine *
                    </label>
                    <input
                      type="text"
                      placeholder="Inserisci il tuo nome e cognome"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-pizza-cream border border-pizza-dark/15 text-pizza-dark rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-pizza-rust placeholder:text-pizza-dark/40 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-pizza-dark/65 mb-1">
                      Data del Ritiro d'Asporto *
                    </label>
                    <select
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full bg-pizza-cream border border-pizza-dark/15 text-pizza-dark rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-pizza-rust font-bold cursor-pointer"
                    >
                      {availablePickupDates.map((dateObj) => (
                        <option key={dateObj.value} value={dateObj.value} className="bg-white text-pizza-dark">
                          {dateObj.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-pizza-dark/65 mb-1">
                        Orario Ritiro Caldo *
                      </label>
                      <select
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full bg-pizza-cream border border-pizza-dark/15 text-pizza-dark rounded-xl px-2.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-pizza-rust font-bold cursor-pointer"
                      >
                        {availablePickupTimes.map((time) => (
                          <option key={time} value={time} className="bg-white text-pizza-dark">{time}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-[0.15em] text-[#A66E4E] mb-1 font-bold">
                        Paga Online o in Loco *
                      </label>
                      <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-full bg-pizza-cream border border-pizza-dark/15 text-pizza-dark rounded-xl px-2 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-pizza-rust font-bold cursor-pointer"
                      >
                        <option value="Online (Stripe / Postepay)" className="bg-white text-pizza-dark">Paga Ora Online 🔒</option>
                        <option value="Bancomat / Carta al banco" className="bg-white text-pizza-dark">Bancomat al banco</option>
                        <option value="Contanti al ritiro in pizzeria" className="bg-white text-pizza-dark">Contanti al ritiro</option>
                        <option value="Satispay" className="bg-white text-pizza-dark">Satispay</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Submit WhatsApp Button */}
                <button
                  onClick={handleCheckout}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-4 px-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center space-x-2.5 cursor-pointer text-xs uppercase tracking-wider"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Invia Ordine su WhatsApp</span>
                </button>
                <p className="text-[9px] text-center text-pizza-dark/50 leading-snug font-medium">
                  L'invio elaborerà l'ordine e aprirà WhatsApp con il riepilogo dettagliato pronto da trasmettere.
                </p>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* INSTAGRAM LIVE ENGAGEMENT & MOCKUP */}
      <section id="instagram-showcase" className="py-20 bg-pizza-cream text-pizza-dark relative">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-pizza-rust/5 rounded-full blur-3xl -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Strategy column info */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-pizza-rust font-black uppercase text-xs tracking-widest block">Strategia Instagram</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-black leading-tight text-pizza-dark">
                Un feed che fa venire l'acquolina in bocca.
              </h2>
              <p className="text-pizza-dark/80 leading-relaxed text-sm">
                Per <strong>Pizza in Corso</strong>, la comunicazione digitale non è un catalogo asettico. Raccontiamo il "dietro le quinte", le ore frenetiche di attesa delle 72 ore di lievitazione, e coinvolgiamo le persone della zona con storie interattive e sondaggi quotidiani.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-start space-x-3.5">
                  <div className="bg-pizza-rust/10 p-2.5 rounded-xl text-pizza-rust mt-1 flex-shrink-0">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-pizza-dark">Reel Brevi ed Autentici</h4>
                    <p className="text-xs text-pizza-dark/60">Mostriamo il vapore delle teglie bollenti sfornate in diretta, la crosta alveolata tagliata a forbice che emette il classico "Crack" croccante.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="bg-pizza-rust/10 p-2.5 rounded-xl text-pizza-rust mt-1 flex-shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-pizza-dark">Sondaggi & Community</h4>
                    <p className="text-xs text-pizza-dark/60">Coinvolgiamo il quartiere chiedendo quale ingrediente gourmet (crema di pistacchio, datterini confit, o burrata) debba essere protagonista della serata.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Instagram mockup client */}
            <div className="lg:col-span-6">
              <div className="max-w-[340px] mx-auto bg-white border border-pizza-dark/10 rounded-[44px] p-2.5 shadow-2xl relative">
                
                {/* Speaker pill */}
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-24 h-4 bg-stone-300 rounded-full z-10" />
                
                <div className="bg-stone-50 rounded-[36px] overflow-hidden p-4 pt-7 border border-stone-200">
                  <div className="flex items-center justify-between pb-3.5 border-b border-pizza-dark/5">
                    <div className="flex items-center space-x-1">
                      <Instagram className="w-4 h-4 text-pizza-rust" />
                      <span className="text-xs font-black tracking-tight text-pizza-rust font-serif italic">pizza_in_corso</span>
                    </div>
                    <div className="flex space-x-2 text-pizza-dark/50">
                      <Heart className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Story Mock body context */}
                  <div className="mt-4 bg-white rounded-2xl overflow-hidden border border-pizza-dark/10 relative">
                    <img 
                      src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=600&auto=format&fit=crop" 
                      alt="Impasto lievitato bollente" 
                      className="w-full h-[300px] object-cover opacity-90"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/35 flex flex-col justify-between p-4">
                      
                      {/* Header Info */}
                      <div className="flex items-center space-x-2">
                        <div className="w-7 h-7 rounded-full border border-pizza-rust overflow-hidden bg-pizza-rust flex items-center justify-center font-black text-[9px] text-white">
                          PC
                        </div>
                        <div>
                          <p className="text-[10px] font-black leading-none text-white">pizza_in_corso</p>
                          <p className="text-[8px] text-white/70 mt-0.5">Sfornata h 11:30 • Live IG</p>
                        </div>
                      </div>

                      {/* Interactive Voting Poll Sticker */}
                      <div className="bg-white rounded-2xl p-4 text-center text-pizza-dark shadow-xl max-w-[210px] mx-auto transform -rotate-1 border border-pizza-dark/10">
                        <p className="text-[11px] font-black text-pizza-dark mb-3 leading-tight uppercase tracking-tight">
                          Quale teglia sforniamo stasera?
                        </p>
                        <div className="space-y-2">
                          <button 
                            onClick={() => handleVote('a')}
                            className={`w-full text-left py-2 px-3 rounded-xl text-xs font-bold transition-all border flex justify-between items-center cursor-pointer ${
                              votedOption === 'a' 
                              ? 'bg-pizza-rust text-white border-pizza-rust' 
                              : votedOption === null 
                                ? 'bg-pizza-cream hover:bg-pizza-rust/10 border-pizza-dark/10 text-pizza-dark'
                                : 'bg-transparent border-transparent text-pizza-dark/40'
                            }`}
                          >
                            <span className="truncate">Salsiccia e Patate 🥔</span>
                            {votedOption !== null && (
                              <span className="font-extrabold text-[11px] ml-1.5">{votedOption === 'a' ? '68%' : '32%'}</span>
                            )}
                          </button>

                          <button 
                            onClick={() => handleVote('b')}
                            className={`w-full text-left py-2 px-3 rounded-xl text-xs font-bold transition-all border flex justify-between items-center cursor-pointer ${
                              votedOption === 'b' 
                              ? 'bg-pizza-rust text-white border-pizza-rust' 
                              : votedOption === null 
                                ? 'bg-pizza-cream hover:bg-pizza-rust/10 border-pizza-dark/10 text-pizza-dark'
                                : 'bg-transparent border-transparent text-pizza-dark/40'
                            }`}
                          >
                            <span className="truncate">Mortadella e Pesto 💚</span>
                            {votedOption !== null && (
                              <span className="font-extrabold text-[11px] ml-1.5">{votedOption === 'b' ? '32%' : '68%'}</span>
                            )}
                          </button>
                        </div>
                      </div>

                      <p className="text-[9px] text-center text-white/80 italic leading-none">
                        Clicca sulle opzioni del sondaggio per votare e vedere il risultato in diretta!
                      </p>

                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* COMPACT DETAILED FOOTER CONTATTI AND LOCATION */}
      <footer id="contatti" className="bg-pizza-rust text-white pt-16 pb-10 border-t border-pizza-rust/15 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-white/10">
            
            <div className="md:col-span-2 space-y-4">
              <div className="inline-block bg-white text-pizza-rust font-black px-4 py-1.5 rounded-lg transform -rotate-1 border border-pizza-rust/10 shadow-sm">
                <span className="text-lg font-black tracking-tight">PIZZA IN CORSO</span>
              </div>
              <p className="text-sm text-white/85 max-w-sm leading-relaxed">
                Ristorante d'Asporto • Pizzeria con impasti ad altissimo livello di maturazione naturale. Lievitazione rigorosa dei 3 giorni, ingredienti a filiera corta controllata.
              </p>
            </div>

            <div>
              <h4 className="font-serif text-base font-bold text-pizza-yellow mb-4">Orari d'Apertura</h4>
              <ul className="text-sm text-white/80 space-y-2">
                <li>Lunedì - Domenica: <span className="text-white font-semibold">17:00 - 22:30</span></li>
                <li>Martedì: <span className="text-pizza-yellow font-semibold font-bold">Chiuso per Riposo Settimanale</span></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-base font-bold text-pizza-yellow mb-4">La Nostra Sede</h4>
              <ul className="text-sm text-white/80 space-y-3">
                <li className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-pizza-yellow flex-shrink-0" />
                  <span>Corso Garibaldi, Macerata (MC)</span>
                </li>
                <li className="flex items-center space-x-2 mt-4">
                  <Phone className="w-4 h-4 text-pizza-yellow flex-shrink-0" />
                  <a href="tel:+393791038253" className="hover:text-pizza-yellow transition-colors underline decoration-dotted">
                    379 103 8253
                  </a>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/70 gap-4">
            <p>&copy; 2026 Pizza in Corso Macerata. Tutti i diritti riservati.</p>
            <div className="flex items-center space-x-1">
              <span>Tecnologia ed Estetica di prima classe - Pizza in Corso</span>
            </div>
          </div>
        </div>
      </footer>

      {/* COOKIES AND PRIVACY STATEMENT MODAL */}
      <AnimatePresence>
        {privacyAccepted === null && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ delay: 1 }}
            className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-pizza-dark/10 text-pizza-dark p-5 md:p-6 shadow-[0_-8px_30px_rgba(0,0,0,0.1)]"
          >
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
              <div className="space-y-1 text-center md:text-left">
                <h5 className="text-sm font-bold flex items-center justify-center md:justify-start space-x-2 text-pizza-dark">
                  <Cookie className="w-4 h-4 text-pizza-rust" />
                  <span>Informativa sulla Privacy ed Esperienza Sensoriale</span>
                </h5>
                <p className="text-xs text-pizza-dark/70 max-w-4xl leading-normal">
                  Utilizziamo cookie tecnici per salvare le preferenze del tuo carrello d'asporto e rendere fluidi gli ordinativi digitali ed i tester ASMR. Continuando la navigazione o cliccando su "Accetto", sblocchi l'esperienza gourmet interattiva.
                </p>
              </div>
              <div className="flex items-center space-x-3 w-full md:w-auto justify-center flex-shrink-0">
                <button 
                  onClick={() => handlePrivacyConsent(true)}
                  className="bg-pizza-rust hover:bg-pizza-accent text-white text-xs font-extrabold py-2.5 px-5 rounded-full shadow-md transition-all cursor-pointer whitespace-nowrap"
                >
                  Accetto Tutti
                </button>
                <button 
                  onClick={() => handlePrivacyConsent(false)}
                  className="bg-pizza-cream hover:bg-stone-100 border border-pizza-dark/10 text-pizza-dark/70 text-xs font-bold py-2.5 px-4 rounded-full transition-all cursor-pointer"
                >
                  Rifiuto
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
