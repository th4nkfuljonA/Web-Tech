/* =============================================
   A-RANGE EXOTICS - Application JavaScript
   ============================================= */

// ===== CAR DATA =====
const cars = [
    {
        id: 1,
        name: "Huracán EVO",
        brand: "Lamborghini",
        brandKey: "lamborghini",
        type: "sports",
        price: 1200,
        emoji: "🏎️",
        image: "images/cars/huracan-evo.png",
        color: "#e8c84a",
        hp: 631,
        speed: "202 mph",
        acceleration: "2.9s 0-60",
        transmission: "7-Speed DCT",
        seats: 2,
        badge: "Popular",
        desc: "The Huracán EVO represents the next evolution of the iconic V10 supercar. With rear-wheel steering and torque vectoring, it delivers an unmatched driving experience."
    },
    {
        id: 2,
        name: "Cullinan",
        brand: "Rolls-Royce",
        brandKey: "rolls-royce",
        type: "suv",
        price: 2000,
        emoji: "🚙",
        image: "images/cars/cullinan.png",
        color: "#0d1b2a",
        hp: 563,
        speed: "155 mph",
        acceleration: "4.8s 0-60",
        transmission: "8-Speed Auto",
        seats: 5,
        badge: "Luxury",
        desc: "The Cullinan is the Rolls-Royce of SUVs — quite literally. Effortless everywhere, it brings unmatched luxury to any terrain."
    },
    {
        id: 3,
        name: "911 Turbo S",
        brand: "Porsche",
        brandKey: "porsche",
        type: "sports",
        price: 850,
        emoji: "🚗",
        image: "images/cars/911-turbo-s.png",
        color: "#333333",
        hp: 640,
        speed: "205 mph",
        acceleration: "2.6s 0-60",
        transmission: "8-Speed PDK",
        seats: 4,
        badge: "",
        desc: "The ultimate 911. The Turbo S combines everyday usability with supercar-crushing performance, all wrapped in an iconic silhouette."
    },
    {
        id: 4,
        name: "G63 AMG",
        brand: "Mercedes-Benz",
        brandKey: "mercedes-benz",
        type: "suv",
        price: 950,
        emoji: "🚙",
        image: "images/cars/g63-amg.png",
        color: "#1a1a1a",
        hp: 577,
        speed: "137 mph",
        acceleration: "4.5s 0-60",
        transmission: "9-Speed Auto",
        seats: 5,
        badge: "Iconic",
        desc: "The Mercedes-Benz G63 AMG combines iconic boxy design with a handcrafted AMG 4.0L V8 Biturbo engine. 577 HP of pure luxury off-road capability."
    },
    {
        id: 5,
        name: "F8 Tributo",
        brand: "Ferrari",
        brandKey: "ferrari",
        type: "sports",
        price: 1300,
        emoji: "🏎️",
        image: "images/cars/f8-tributo.png",
        color: "#ff2800",
        hp: 710,
        speed: "211 mph",
        acceleration: "2.9s 0-60",
        transmission: "7-Speed DCT",
        seats: 2,
        badge: "Exotic",
        desc: "A tribute to Ferrari's illustrious V8 heritage. The F8 Tributo is the most powerful V8 in Ferrari history, delivering pure driving excitement."
    }
];

// ===== TRANSLATIONS =====
const translations = {
    en: {
        heroTagline: "PREMIUM LUXURY EXPERIENCES",
        heroTitle: 'Drive Your <span class="gold">Dream</span>',
        heroDesc: "Experience the world's most exclusive vehicles. From Lamborghinis to Rolls-Royces, your next adventure starts here.",
        browseShowroom: "Browse Showroom",
        learnMore: "Learn More",
        statCars: "Exotic Cars",
        statClients: "Happy Clients",
        statSupport: "Support",
        showroomTitle: 'Our <span class="gold">Showroom</span>',
        showroomSubtitle: "Browse our collection of the world's finest automobiles",
        searchPlaceholder: "Search cars...",
        allBrands: "All Brands",
        allTypes: "All Types",
        allPrices: "All Prices",
        sports: "Sports",
        suv: "SUV",
        sedan: "Sedan",
        convertible: "Convertible",
        noResults: "No cars match your search. Try adjusting your filters.",
        aboutTitle: 'About <span class="gold">A-Range Exotics</span>',
        aboutP1: "A-Range Exotics is the premier destination for luxury and exotic car rentals. We provide an unparalleled driving experience with our hand-picked fleet of the world's most desirable automobiles.",
        aboutP2: "Whether it's a weekend getaway, a special occasion, or simply the thrill of driving a supercar, we make it effortless. Our concierge service ensures every detail is taken care of.",
        featureInsurance: "Full Insurance",
        featureInsuranceDesc: "Comprehensive coverage on every rental",
        featureDelivery: "Door-to-Door Delivery",
        featureDeliveryDesc: "We bring the car to you",
        featureSupport: "24/7 Concierge",
        featureSupportDesc: "Always available to assist you",
        contactTitle: 'Get In <span class="gold">Touch</span>',
        contactSubtitle: "Have questions? We'd love to hear from you.",
        yourName: "Your Name",
        yourEmail: "Your Email",
        subject: "Subject",
        yourMessage: "Your Message",
        sendMessage: "Send Message",
        location: "Location",
        phone: "Phone",
        emailLabel: "Email",
        footerDesc: "Premium luxury & exotic car rental experiences.",
        loginTitle: "Welcome Back",
        loginSubtitle: "Log in to your A-Range account",
        password: "Password",
        loginBtn: "Log In",
        noAccount: 'Don\'t have an account? <a href="#" onclick="switchModal(\'loginModal\',\'signupModal\')">Sign Up</a>',
        signupTitle: "Create Account",
        signupSubtitle: "Join A-Range Exotics today",
        firstName: "First Name",
        lastName: "Last Name",
        confirmPassword: "Confirm Password",
        signupBtn: "Create Account",
        haveAccount: 'Already have an account? <a href="#" onclick="switchModal(\'signupModal\',\'loginModal\')">Log In</a>',
        bookingTitle: "Book Your Ride",
        viewDetails: "View Details",
        rentNow: "Rent Now",
        perDay: "/day",
        pickupDate: "Pick-up Date",
        returnDate: "Return Date",
        pickupLocation: "Pick-up Location",
        total: "Total",
        confirmBooking: "Confirm Booking",
        days: "days",
        cartTitle: "Your Cart",
        cartEmpty: "Your cart is empty",
        cartTotal: "Total",
        addToCart: "Add to Cart",
        removeFromCart: "Remove",
        proceedCheckout: "Proceed to Checkout",
        clearCart: "Clear Cart",
        checkoutTitle: "Checkout",
        checkoutSubtitle: "Review your rentals and complete your order",
        orderSummary: "Order Summary",
        placeOrder: "Place Order",
        addedToCart: "added to cart!",
        cartCleared: "Cart cleared",
        orderPlaced: "Order placed successfully! Check your email for confirmation.",
        pickupDateLabel: "Pick-up",
        returnDateLabel: "Return",
        locationLabel: "Location",
        chatbotTitle: "A-Range Bot",
        chatbotGreeting: "Hi! How can I help you today?",
        faqAge: "You must be at least 25 years old to rent our vehicles.",
        faqDeposit: "A security deposit of $1,000 to $5,000 is required depending on the vehicle.",
        faqInsurance: "Full comprehensive insurance is included with all rentals.",
        faqDelivery: "Yes, we offer door-to-door delivery within a 50-mile radius.",
        faqSupport: "Please contact us at info@arangeexotics.com or call (555) 123-4567."
    },
    es: {
        heroTagline: "EXPERIENCIAS DE LUJO PREMIUM",
        heroTitle: 'Conduce Tu <span class="gold">Sue\u00f1o</span>',
        heroDesc: "Experimenta los veh\u00edculos m\u00e1s exclusivos del mundo. Desde Lamborghinis hasta Rolls-Royces, tu pr\u00f3xima aventura comienza aqu\u00ed.",
        browseShowroom: "Ver Showroom",
        learnMore: "Saber M\u00e1s",
        statCars: "Autos Ex\u00f3ticos",
        statClients: "Clientes Felices",
        statSupport: "Soporte",
        showroomTitle: 'Nuestro <span class="gold">Showroom</span>',
        showroomSubtitle: "Explora nuestra colecci\u00f3n de los mejores autom\u00f3viles",
        searchPlaceholder: "Buscar autos...",
        allBrands: "Todas las Marcas",
        allTypes: "Todos los Tipos",
        allPrices: "Todos los Precios",
        sports: "Deportivo",
        suv: "SUV",
        sedan: "Sed\u00e1n",
        convertible: "Convertible",
        noResults: "No se encontraron autos. Intenta ajustar los filtros.",
        aboutTitle: 'Sobre <span class="gold">A-Range Exotics</span>',
        aboutP1: "A-Range Exotics es el destino principal para alquiler de autos de lujo y ex\u00f3ticos. Ofrecemos una experiencia de conducci\u00f3n incomparable con nuestra flota seleccionada.",
        aboutP2: "Ya sea una escapada de fin de semana, una ocasi\u00f3n especial o simplemente la emoci\u00f3n de conducir un superauto, lo hacemos sin esfuerzo.",
        featureInsurance: "Seguro Completo",
        featureInsuranceDesc: "Cobertura integral en cada alquiler",
        featureDelivery: "Entrega a Domicilio",
        featureDeliveryDesc: "Llevamos el auto hasta ti",
        featureSupport: "Soporte 24/7",
        featureSupportDesc: "Siempre disponibles para ayudarte",
        contactTitle: 'Ponte en <span class="gold">Contacto</span>',
        contactSubtitle: "\u00bfTienes preguntas? Nos encantar\u00eda saber de ti.",
        yourName: "Tu Nombre",
        yourEmail: "Tu Email",
        subject: "Asunto",
        yourMessage: "Tu Mensaje",
        sendMessage: "Enviar Mensaje",
        location: "Ubicaci\u00f3n",
        phone: "Tel\u00e9fono",
        emailLabel: "Correo",
        footerDesc: "Experiencias premium de alquiler de autos de lujo.",
        loginTitle: "Bienvenido",
        loginSubtitle: "Inicia sesi\u00f3n en tu cuenta",
        password: "Contrase\u00f1a",
        loginBtn: "Iniciar Sesi\u00f3n",
        noAccount: '\u00bfNo tienes cuenta? <a href="#" onclick="switchModal(\'loginModal\',\'signupModal\')">Reg\u00edstrate</a>',
        signupTitle: "Crear Cuenta",
        signupSubtitle: "\u00danete a A-Range Exotics hoy",
        firstName: "Nombre",
        lastName: "Apellido",
        confirmPassword: "Confirmar Contrase\u00f1a",
        signupBtn: "Crear Cuenta",
        haveAccount: '\u00bfYa tienes cuenta? <a href="#" onclick="switchModal(\'signupModal\',\'loginModal\')">Inicia Sesi\u00f3n</a>',
        bookingTitle: "Reserva Tu Auto",
        viewDetails: "Ver Detalles",
        rentNow: "Alquilar",
        perDay: "/d\u00eda",
        pickupDate: "Fecha de Recogida",
        returnDate: "Fecha de Devoluci\u00f3n",
        pickupLocation: "Lugar de Recogida",
        total: "Total",
        confirmBooking: "Confirmar Reserva",
        days: "d\u00edas",
        cartTitle: "Tu Carrito",
        cartEmpty: "Tu carrito est\u00e1 vac\u00edo",
        cartTotal: "Total",
        addToCart: "Agregar al Carrito",
        removeFromCart: "Eliminar",
        proceedCheckout: "Ir al Pago",
        clearCart: "Vaciar Carrito",
        checkoutTitle: "Pago",
        checkoutSubtitle: "Revisa tus alquileres y completa tu pedido",
        orderSummary: "Resumen del Pedido",
        placeOrder: "Realizar Pedido",
        addedToCart: "\u00a1agregado al carrito!",
        cartCleared: "Carrito vaciado",
        orderPlaced: "\u00a1Pedido realizado con \u00e9xito! Revisa tu correo para la confirmaci\u00f3n.",
        pickupDateLabel: "Recogida",
        returnDateLabel: "Devoluci\u00f3n",
        locationLabel: "Ubicaci\u00f3n",
        chatbotTitle: "Bot A-Range",
        chatbotGreeting: "\u00a1Hola! \u00bfC\u00f3mo puedo ayudarte hoy?",
        faqAge: "Debes tener al menos 25 a\u00f1os para alquilar nuestros veh\u00edculos.",
        faqDeposit: "Se requiere un dep\u00f3sito de seguridad de $1,000 a $5,000 dependiendo del veh\u00edculo.",
        faqInsurance: "Seguro integral completo est\u00e1 incluido con todos los alquileres.",
        faqDelivery: "S\u00ed, ofrecemos entrega a domicilio dentro de un radio de 50 millas.",
        faqSupport: "Comun\u00edcate con nosotros en info@arangeexotics.com o llama al (555) 123-4567."
    },
    ar: {
        heroTagline: "\u062a\u062c\u0627\u0631\u0628 \u0641\u0627\u062e\u0631\u0629 \u0645\u0645\u064a\u0632\u0629",
        heroTitle: '\u0642\u064f\u062f <span class="gold">\u062d\u0644\u0645\u0643</span>',
        heroDesc: "\u0627\u0633\u062a\u0645\u062a\u0639 \u0628\u0623\u0641\u062e\u0645 \u0627\u0644\u0633\u064a\u0627\u0631\u0627\u062a \u0641\u064a \u0627\u0644\u0639\u0627\u0644\u0645. \u0645\u0646 \u0644\u0627\u0645\u0628\u0648\u0631\u063a\u064a\u0646\u064a \u0625\u0644\u0649 \u0631\u0648\u0644\u0632\u0631\u0648\u064a\u0633\u060c \u0645\u063a\u0627\u0645\u0631\u062a\u0643 \u0627\u0644\u0642\u0627\u062f\u0645\u0629 \u062a\u0628\u062f\u0623 \u0647\u0646\u0627.",
        browseShowroom: "\u062a\u0635\u0641\u062d \u0627\u0644\u0645\u0639\u0631\u0636",
        learnMore: "\u0627\u0639\u0631\u0641 \u0627\u0644\u0645\u0632\u064a\u062f",
        statCars: "\u0633\u064a\u0627\u0631\u0627\u062a \u0641\u0627\u062e\u0631\u0629",
        statClients: "\u0639\u0645\u0644\u0627\u0621 \u0633\u0639\u062f\u0627\u0621",
        statSupport: "\u062f\u0639\u0645",
        showroomTitle: '<span class="gold">\u0645\u0639\u0631\u0636\u0646\u0627</span>',
        showroomSubtitle: "\u062a\u0635\u0641\u062d \u0645\u062c\u0645\u0648\u0639\u062a\u0646\u0627 \u0645\u0646 \u0623\u0641\u062e\u0645 \u0627\u0644\u0633\u064a\u0627\u0631\u0627\u062a",
        searchPlaceholder: "\u0627\u0628\u062d\u062b \u0639\u0646 \u0633\u064a\u0627\u0631\u0627\u062a...",
        allBrands: "\u062c\u0645\u064a\u0639 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062a",
        allTypes: "\u062c\u0645\u064a\u0639 \u0627\u0644\u0623\u0646\u0648\u0627\u0639",
        allPrices: "\u062c\u0645\u064a\u0639 \u0627\u0644\u0623\u0633\u0639\u0627\u0631",
        sports: "\u0631\u064a\u0627\u0636\u064a",
        suv: "SUV",
        sedan: "\u0633\u064a\u062f\u0627\u0646",
        convertible: "\u0645\u0643\u0634\u0648\u0641\u0629",
        noResults: "\u0644\u0627 \u062a\u0648\u062c\u062f \u0646\u062a\u0627\u0626\u062c. \u062d\u0627\u0648\u0644 \u062a\u0639\u062f\u064a\u0644 \u0627\u0644\u0641\u0644\u0627\u062a\u0631.",
        aboutTitle: '\u0639\u0646 <span class="gold">A-Range Exotics</span>',
        aboutP1: "A-Range Exotics \u0647\u064a \u0627\u0644\u0648\u062c\u0647\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 \u0644\u062a\u0623\u062c\u064a\u0631 \u0627\u0644\u0633\u064a\u0627\u0631\u0627\u062a \u0627\u0644\u0641\u0627\u062e\u0631\u0629. \u0646\u0642\u062f\u0645 \u062a\u062c\u0631\u0628\u0629 \u0642\u064a\u0627\u062f\u0629 \u0644\u0627 \u0645\u062b\u064a\u0644 \u0644\u0647\u0627.",
        aboutP2: "\u0633\u0648\u0627\u0621 \u0643\u0627\u0646\u062a \u0639\u0637\u0644\u0629 \u0646\u0647\u0627\u064a\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0623\u0648 \u0645\u0646\u0627\u0633\u0628\u0629 \u062e\u0627\u0635\u0629\u060c \u0646\u062c\u0639\u0644\u0647\u0627 \u0633\u0647\u0644\u0629.",
        featureInsurance: "\u062a\u0623\u0645\u064a\u0646 \u0634\u0627\u0645\u0644",
        featureInsuranceDesc: "\u062a\u063a\u0637\u064a\u0629 \u0643\u0627\u0645\u0644\u0629 \u0644\u0643\u0644 \u0625\u064a\u062c\u0627\u0631",
        featureDelivery: "\u062a\u0648\u0635\u064a\u0644 \u0644\u0644\u0628\u0627\u0628",
        featureDeliveryDesc: "\u0646\u0648\u0635\u0644 \u0627\u0644\u0633\u064a\u0627\u0631\u0629 \u0625\u0644\u064a\u0643",
        featureSupport: "\u062f\u0639\u0645 24/7",
        featureSupportDesc: "\u0645\u062a\u0627\u062d\u0648\u0646 \u062f\u0627\u0626\u0645\u0627\u064b \u0644\u0645\u0633\u0627\u0639\u062f\u062a\u0643",
        contactTitle: '<span class="gold">\u062a\u0648\u0627\u0635\u0644</span> \u0645\u0639\u0646\u0627',
        contactSubtitle: "\u0647\u0644 \u0644\u062f\u064a\u0643 \u0623\u0633\u0626\u0644\u0629\u061f \u0646\u062d\u0628 \u0623\u0646 \u0646\u0633\u0645\u0639 \u0645\u0646\u0643.",
        yourName: "\u0627\u0633\u0645\u0643",
        yourEmail: "\u0628\u0631\u064a\u062f\u0643 \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a",
        subject: "\u0627\u0644\u0645\u0648\u0636\u0648\u0639",
        yourMessage: "\u0631\u0633\u0627\u0644\u062a\u0643",
        sendMessage: "\u0625\u0631\u0633\u0627\u0644",
        location: "\u0627\u0644\u0645\u0648\u0642\u0639",
        phone: "\u0627\u0644\u0647\u0627\u062a\u0641",
        emailLabel: "\u0627\u0644\u0628\u0631\u064a\u062f",
        footerDesc: "\u062a\u062c\u0627\u0631\u0628 \u0625\u064a\u062c\u0627\u0631 \u0633\u064a\u0627\u0631\u0627\u062a \u0641\u0627\u062e\u0631\u0629.",
        loginTitle: "\u0645\u0631\u062d\u0628\u0627\u064b \u0628\u0639\u0648\u062f\u062a\u0643",
        loginSubtitle: "\u0633\u062c\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0625\u0644\u0649 \u062d\u0633\u0627\u0628\u0643",
        password: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631",
        loginBtn: "\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644",
        noAccount: '\u0644\u064a\u0633 \u0644\u062f\u064a\u0643 \u062d\u0633\u0627\u0628\u061f <a href="#" onclick="switchModal(\'loginModal\',\'signupModal\')">\u0633\u062c\u0644 \u0627\u0644\u0622\u0646</a>',
        signupTitle: "\u0625\u0646\u0634\u0627\u0621 \u062d\u0633\u0627\u0628",
        signupSubtitle: "\u0627\u0646\u0636\u0645 \u0625\u0644\u0649 A-Range Exotics",
        firstName: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0648\u0644",
        lastName: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u062e\u064a\u0631",
        confirmPassword: "\u062a\u0623\u0643\u064a\u062f \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631",
        signupBtn: "\u0625\u0646\u0634\u0627\u0621 \u062d\u0633\u0627\u0628",
        haveAccount: '\u0644\u062f\u064a\u0643 \u062d\u0633\u0627\u0628\u061f <a href="#" onclick="switchModal(\'signupModal\',\'loginModal\')">\u0633\u062c\u0644 \u0627\u0644\u062f\u062e\u0648\u0644</a>',
        bookingTitle: "\u0627\u062d\u062c\u0632 \u0633\u064a\u0627\u0631\u062a\u0643",
        viewDetails: "\u0639\u0631\u0636 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644",
        rentNow: "\u0627\u0633\u062a\u0623\u062c\u0631 \u0627\u0644\u0622\u0646",
        perDay: "/\u064a\u0648\u0645",
        pickupDate: "\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645",
        returnDate: "\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0625\u0631\u062c\u0627\u0639",
        pickupLocation: "\u0645\u0643\u0627\u0646 \u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645",
        total: "\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a",
        confirmBooking: "\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u062d\u062c\u0632",
        days: "\u0623\u064a\u0627\u0645",
        cartTitle: "\u0633\u0644\u0629 \u0627\u0644\u062a\u0633\u0648\u0642",
        cartEmpty: "\u0633\u0644\u0629 \u0627\u0644\u062a\u0633\u0648\u0642 \u0641\u0627\u0631\u063a\u0629",
        cartTotal: "\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a",
        addToCart: "\u0623\u0636\u0641 \u0644\u0644\u0633\u0644\u0629",
        removeFromCart: "\u0625\u0632\u0627\u0644\u0629",
        proceedCheckout: "\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0634\u0631\u0627\u0621",
        clearCart: "\u062a\u0641\u0631\u064a\u063a \u0627\u0644\u0633\u0644\u0629",
        checkoutTitle: "\u0627\u0644\u062f\u0641\u0639",
        checkoutSubtitle: "\u0631\u0627\u062c\u0639 \u0625\u064a\u062c\u0627\u0631\u0627\u062a\u0643 \u0648\u0623\u0643\u0645\u0644 \u0637\u0644\u0628\u0643",
        orderSummary: "\u0645\u0644\u062e\u0635 \u0627\u0644\u0637\u0644\u0628",
        placeOrder: "\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0637\u0644\u0628",
        addedToCart: "\u0623\u0636\u064a\u0641 \u0644\u0644\u0633\u0644\u0629!",
        cartCleared: "\u062a\u0645 \u062a\u0641\u0631\u064a\u063a \u0627\u0644\u0633\u0644\u0629",
        orderPlaced: "\u062a\u0645 \u062a\u0642\u062f\u064a\u0645 \u0627\u0644\u0637\u0644\u0628 \u0628\u0646\u062c\u0627\u062d! \u062a\u062d\u0642\u0642 \u0645\u0646 \u0628\u0631\u064a\u062f\u0643 \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a.",
        pickupDateLabel: "\u0627\u0644\u0627\u0633\u062a\u0644\u0627\u0645",
        returnDateLabel: "\u0627\u0644\u0625\u0631\u062c\u0627\u0639",
        locationLabel: "\u0627\u0644\u0645\u0648\u0642\u0639",
        chatbotTitle: "\u0628\u0648\u062a A-Range",
        chatbotGreeting: "\u0645\u0631\u062d\u0628\u0627\u064b! \u0643\u064a\u0641 \u064a\u0645\u0643\u0646\u0646\u064a \u0645\u0633\u0627\u0639\u062f\u062a\u0643 \u0627\u0644\u064a\u0648\u0645\u061f",
        faqAge: "\u064a\u062c\u0628 \u0623\u0646 \u0644\u0627 \u064a\u0642\u0644 \u0639\u0645\u0631\u0643 \u0639\u0646 25 \u0639\u0627\u0645\u064b\u0627 \u0644\u0627\u0633\u062a\u0626\u062c\u0627\u0631 \u0633\u064a\u0627\u0631\u0627\u062a\u0646\u0627.",
        faqDeposit: "\u0645\u0637\u0644\u0648\u0628 \u062a\u0623\u0645\u064a\u0646 \u064a\u062a\u0631\u0627\u0648\u062d \u0628\u064a\u0646 1000$ \u0625\u0644\u0649 5000$ \u062d\u0633\u0628 \u0627\u0644\u0633\u064a\u0627\u0631\u0627\u062a.",
        faqInsurance: "\u0627\u0644\u062a\u0623\u0645\u064a\u0646 \u0627\u0644\u0634\u0627\u0645\u0644 \u0627\u0644\u0643\u0627\u0645\u0644 \u0645\u062a\u0636\u0645\u0646 \u0641\u064a \u062c\u0645\u064a\u0639 \u0627\u0644\u0625\u064a\u062c\u0627\u0631\u0627\u062a.",
        faqDelivery: "\u0646\u0639\u0645\u060c \u0646\u0642\u062f\u0645 \u062e\u062f\u0645\u0629 \u0627\u0644\u062a\u0648\u0635\u064a\u0644 \u062d\u062a\u0649 \u0628\u0627\u0628 \u0627\u0644\u0645\u0646\u0632\u0644 \u0636\u0645\u0646 \u0645\u0633\u0627\u0641\u0629 50 \u0645\u064a\u0644\u0627\u064b.",
        faqSupport: "\u064a\u0631\u062c\u0649 \u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627 \u0639\u0644\u0649 info@arangeexotics.com \u0623\u0648 \u0627\u0644\u0627\u062a\u0635\u0627\u0644 \u0628\u0640 (555) 123-4567."
    }
};

// ===== API CONFIGURATION =====
const API_BASE = 'api';

let currentLang = 'en';
let currentFontSize = 2;
let isLoggedIn = false;
let currentUser = null;

// ===== API HELPER =====
async function apiCall(endpoint, options = {}) {
    try {
        const url = `${API_BASE}/${endpoint}`;
        const config = {
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            ...options
        };
        const response = await fetch(url, config);
        const data = await response.json();
        if (!response.ok) {
            throw { status: response.status, ...data };
        }
        return data;
    } catch (err) {
        if (err.status) throw err;
        console.warn(`API call to ${endpoint} failed (server may be offline):`, err.message);
        throw { offline: true, message: 'API server is not available' };
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', async () => {
    // Try to load cars from the API, fall back to hardcoded data
    await loadCarsFromAPI();
    renderCars(cars);
    setupEventListeners();
    updateNavOnScroll();
    // Try to restore user session
    await restoreSession();
});

// ===== LOAD CARS FROM API =====
async function loadCarsFromAPI() {
    try {
        const apiCars = await apiCall('cars/index.php');
        if (Array.isArray(apiCars) && apiCars.length > 0) {
            // Map API car data to the frontend format, merging with local data for images/extras
            apiCars.forEach(apiCar => {
                // Try to find a matching local car by name
                const existingIndex = cars.findIndex(c =>
                    c.name.toLowerCase().includes(apiCar.model.toLowerCase()) ||
                    apiCar.model.toLowerCase().includes(c.name.toLowerCase())
                );
                if (existingIndex !== -1) {
                    // Update local car with API data (price, specs from DB)
                    cars[existingIndex].apiId = apiCar.id;
                    cars[existingIndex].price = parseFloat(apiCar.daily_rate);
                } else {
                    // Add new car from API that isn't in local data
                    cars.push({
                        id: 100 + parseInt(apiCar.id),
                        apiId: apiCar.id,
                        name: apiCar.model,
                        brand: apiCar.make,
                        brandKey: apiCar.make.toLowerCase().replace(/\s+/g, '-'),
                        type: apiCar.category.toLowerCase().includes('suv') ? 'suv' : 'sports',
                        price: parseFloat(apiCar.daily_rate),
                        emoji: '🏎️',
                        image: `api/${apiCar.image_url}`,
                        color: '#333333',
                        hp: 0,
                        speed: 'N/A',
                        acceleration: 'N/A',
                        transmission: 'Auto',
                        seats: 2,
                        badge: 'API',
                        desc: `${apiCar.make} ${apiCar.model} — ${apiCar.engine_specs}`
                    });
                }
            });
            console.log('✅ Cars loaded from API and merged with local data');
        }
    } catch (err) {
        console.log('ℹ️ Using hardcoded car data (API unavailable)');
    }
}

// ===== SESSION RESTORE =====
async function restoreSession() {
    // Check localStorage first
    const savedUser = localStorage.getItem('arangeUser');
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
            isLoggedIn = true;
            updateAuthUI();
        } catch (e) {
            localStorage.removeItem('arangeUser');
        }
    }
    // Also try the PHP session
    try {
        const user = await apiCall('auth/me.php');
        if (user && user.id) {
            currentUser = user;
            isLoggedIn = true;
            localStorage.setItem('arangeUser', JSON.stringify(user));
            updateAuthUI();
        }
    } catch (err) {
        // Session not active or API offline — no problem
    }
}

// ===== RENDER CARS =====
function renderCars(carList) {
    const grid = document.getElementById('carGrid');
    const noResults = document.getElementById('noResults');
    const t = translations[currentLang];

    if (carList.length === 0) {
        grid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';
    grid.innerHTML = carList.map(car => `
        <div class="car-card" onclick="showCarDetail(${car.id})">
            <div class="car-image">
                <img src="${car.image}" alt="${car.brand} ${car.name}" loading="lazy">
                ${car.badge ? `<span class="car-badge">${car.badge}</span>` : ''}
            </div>
            <div class="car-info">
                <p class="car-brand">${car.brand}</p>
                <h3 class="car-name">${car.name}</h3>
                <div class="car-specs">
                    <span class="car-spec"><i class="fas fa-bolt"></i> ${car.hp} HP</span>
                    <span class="car-spec"><i class="fas fa-tachometer-alt"></i> ${car.speed}</span>
                    <span class="car-spec"><i class="fas fa-stopwatch"></i> ${car.acceleration}</span>
                </div>
                <div class="car-footer">
                    <span class="car-price">$${car.price.toLocaleString()} <span>${t.perDay}</span></span>
                    <div class="car-actions">
                        <button class="btn-cart-add" onclick="event.stopPropagation(); addToCart(${car.id})" title="${t.addToCart}">
                            <i class="fas fa-cart-plus"></i>
                        </button>
                        <button class="btn-primary btn-sm" onclick="event.stopPropagation(); openBooking(${car.id})">${t.rentNow}</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== SEARCH & FILTER =====
function filterCars() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const brand = document.getElementById('brandFilter').value;
    const type = document.getElementById('typeFilter').value;
    const price = document.getElementById('priceFilter').value;

    let filtered = cars.filter(car => {
        const matchesSearch = car.name.toLowerCase().includes(search) ||
                            car.brand.toLowerCase().includes(search);
        const matchesBrand = brand === 'all' || car.brandKey === brand;
        const matchesType = type === 'all' || car.type === type;

        let matchesPrice = true;
        if (price === '0-500') matchesPrice = car.price <= 500;
        else if (price === '500-1000') matchesPrice = car.price > 500 && car.price <= 1000;
        else if (price === '1000+') matchesPrice = car.price > 1000;

        return matchesSearch && matchesBrand && matchesType && matchesPrice;
    });

    renderCars(filtered);
}

// ===== CAR DETAIL MODAL =====
function showCarDetail(carId) {
    const car = cars.find(c => c.id === carId);
    if (!car) return;

    const t = translations[currentLang];
    const content = document.getElementById('carDetailContent');

    content.innerHTML = `
        <div class="car-detail-image">
            <img src="${car.image}" alt="${car.brand} ${car.name}">
        </div>
        <div class="car-detail-info">
            <p class="car-detail-brand">${car.brand}</p>
            <h2>${car.name}</h2>
            <p class="car-detail-desc">${car.desc}</p>
            <div class="detail-specs">
                <div class="detail-spec"><i class="fas fa-bolt"></i> ${car.hp} HP</div>
                <div class="detail-spec"><i class="fas fa-tachometer-alt"></i> ${car.speed}</div>
                <div class="detail-spec"><i class="fas fa-stopwatch"></i> ${car.acceleration}</div>
                <div class="detail-spec"><i class="fas fa-cog"></i> ${car.transmission}</div>
                <div class="detail-spec"><i class="fas fa-users"></i> ${car.seats} Seats</div>
                <div class="detail-spec"><i class="fas fa-car"></i> ${car.type.charAt(0).toUpperCase() + car.type.slice(1)}</div>
            </div>
            <p class="detail-price">$${car.price.toLocaleString()} <span>${t.perDay}</span></p>
            <div class="detail-actions">
                <button class="btn-primary btn-lg" onclick="closeModal('carDetailModal'); openBooking(${car.id});">${t.rentNow}</button>
                <button class="btn-outline btn-lg" onclick="addToCart(${car.id}); closeModal('carDetailModal');"><i class="fas fa-cart-plus"></i> ${t.addToCart}</button>
            </div>
        </div>
    `;

    openModal('carDetailModal');
}

// ===== BOOKING =====
function openBooking(carId) {
    const car = cars.find(c => c.id === carId);
    if (!car) return;

    const t = translations[currentLang];
    const content = document.getElementById('bookingContent');

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dayAfter = new Date();
    dayAfter.setDate(dayAfter.getDate() + 2);

    const formatDate = (d) => d.toISOString().split('T')[0];

    content.innerHTML = `
        <div class="booking-summary">
            <img class="booking-car-img" src="${car.image}" alt="${car.brand} ${car.name}">
            <div>
                <p class="booking-car-name">${car.brand} ${car.name}</p>
                <p class="booking-car-price">$${car.price.toLocaleString()} ${t.perDay}</p>
            </div>
        </div>
        <form onsubmit="confirmBooking(event, ${car.id})">
            <div class="form-row">
                <div class="form-group">
                    <label>${t.pickupDate}</label>
                    <input type="date" id="pickupDate" value="${formatDate(tomorrow)}" min="${formatDate(tomorrow)}" required onchange="updateTotal(${car.price})">
                </div>
                <div class="form-group">
                    <label>${t.returnDate}</label>
                    <input type="date" id="returnDate" value="${formatDate(dayAfter)}" min="${formatDate(dayAfter)}" required onchange="updateTotal(${car.price})">
                </div>
            </div>
            <div class="form-group">
                <label>${t.pickupLocation}</label>
                <select required>
                    <option>Beverly Hills, CA</option>
                    <option>Miami, FL</option>
                    <option>Las Vegas, NV</option>
                    <option>New York, NY</option>
                </select>
            </div>
            <div class="booking-total">
                <span class="booking-total-label">${t.total} (1 ${t.days})</span>
                <span class="booking-total-price" id="bookingTotal">$${car.price.toLocaleString()}</span>
            </div>
            <button type="submit" class="btn-primary btn-full">${t.confirmBooking}</button>
        </form>
    `;

    openModal('bookingModal');
}

function updateTotal(pricePerDay) {
    const pickup = new Date(document.getElementById('pickupDate').value);
    const returnD = new Date(document.getElementById('returnDate').value);

    if (returnD <= pickup) return;

    const days = Math.ceil((returnD - pickup) / (1000 * 60 * 60 * 24));
    const total = days * pricePerDay;
    const t = translations[currentLang];

    const totalLabel = document.querySelector('.booking-total-label');
    const totalPrice = document.getElementById('bookingTotal');

    if (totalLabel) totalLabel.textContent = `${t.total} (${days} ${t.days})`;
    if (totalPrice) totalPrice.textContent = `$${total.toLocaleString()}`;
}

async function confirmBooking(e, carId) {
    e.preventDefault();
    const car = cars.find(c => c.id === carId);
    if (!car) return;

    const startDate = document.getElementById('pickupDate').value;
    const endDate = document.getElementById('returnDate').value;

    // Try to create a rental via the API if logged in
    if (isLoggedIn && car.apiId) {
        try {
            const result = await apiCall('rentals/create.php', {
                method: 'POST',
                body: JSON.stringify({
                    car_id: car.apiId,
                    start_date: startDate,
                    end_date: endDate
                })
            });
            closeModal('bookingModal');
            showToast(`Booking confirmed for ${car.brand} ${car.name}! Rental #${result.rental_id} — $${result.total_price.toLocaleString()} for ${result.days_rented} days.`);
            return;
        } catch (err) {
            if (err.status === 401) {
                closeModal('bookingModal');
                showToast('Please log in to book a car.');
                openModal('loginModal');
                return;
            }
            // If API fails for other reasons, fall through to local confirmation
            console.warn('Rental API failed, using local confirmation:', err);
        }
    }

    closeModal('bookingModal');
    showToast(`Booking confirmed for ${car.brand} ${car.name}! Check your email for details.`);
}

// ===== AUTH =====
async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const user = await apiCall('auth/login.php', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
        isLoggedIn = true;
        currentUser = user;
        localStorage.setItem('arangeUser', JSON.stringify(user));
        closeModal('loginModal');
        updateAuthUI();
        if (user.role === 'admin') {
            showToast(`Welcome, ${user.full_name || email}! Admin Portal unlocked.`);
            // Auto-scroll to the portal so admins see it immediately.
            setTimeout(() => {
                const portal = document.getElementById('admin-portal');
                if (portal) portal.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        } else {
            showToast(`Welcome back, ${user.full_name || email}!`);
        }
    } catch (err) {
        if (err.offline) {
            // Fallback: mock login when API is unavailable.
            isLoggedIn = true;
            const role = (email === 'admin@arangeexotics.com') ? 'admin' : 'user';
            currentUser = { email, full_name: email.split('@')[0], role: role };
            localStorage.setItem('arangeUser', JSON.stringify(currentUser));
            closeModal('loginModal');
            updateAuthUI();
            if (role === 'admin') {
                showToast(`Welcome, ${currentUser.full_name}! Admin Portal unlocked (offline mode).`);
                setTimeout(() => {
                    const portal = document.getElementById('admin-portal');
                    if (portal) portal.scrollIntoView({ behavior: 'smooth' });
                }, 300);
            } else {
                showToast(`Welcome back! Logged in as ${email} (offline mode)`);
            }
        } else {
            showToast(err.error || 'Login failed. Please check your credentials.');
        }
    }
}

// Pre-fill the login form with the demo admin credentials. Wired up to the
// "Fill" button inside the admin hint shown in the login modal.
function fillAdminCredentials() {
    const e = document.getElementById('loginEmail');
    const p = document.getElementById('loginPassword');
    if (e) e.value = 'admin@arangeexotics.com';
    if (p) p.value = 'admin123';
    if (e) e.focus();
}

async function handleSignup(e) {
    e.preventDefault();
    const firstName = document.getElementById('signupFirstName').value;
    const lastName = document.getElementById('signupLastName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;

    if (password !== confirmPassword) {
        showToast('Passwords do not match!');
        return;
    }

    const full_name = `${firstName} ${lastName}`.trim();

    try {
        const user = await apiCall('auth/register.php', {
            method: 'POST',
            body: JSON.stringify({ full_name, email, password })
        });
        isLoggedIn = true;
        currentUser = user;
        localStorage.setItem('arangeUser', JSON.stringify(user));
        closeModal('signupModal');
        updateAuthUI();
        showToast(`Account created! Welcome, ${user.full_name || firstName}!`);
    } catch (err) {
        if (err.offline) {
            // Fallback: mock signup when API is unavailable
            isLoggedIn = true;
            currentUser = { full_name, email };
            localStorage.setItem('arangeUser', JSON.stringify(currentUser));
            closeModal('signupModal');
            updateAuthUI();
            showToast(`Account created! Welcome, ${firstName}! (offline mode)`);
        } else {
            showToast(err.error || 'Signup failed. Please try again.');
        }
    }
}

async function handleLogout() {
    try {
        await apiCall('auth/logout.php', { method: 'POST' });
    } catch (err) {
        // Logout locally even if API fails
    }
    isLoggedIn = false;
    currentUser = null;
    localStorage.removeItem('arangeUser');
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    loginBtn.textContent = 'Log In';
    loginBtn.onclick = () => openModal('loginModal');
    signupBtn.textContent = 'Sign Up';
    signupBtn.className = 'btn-primary';
    signupBtn.onclick = () => openModal('signupModal');
    updateAdminAccessUI();
    showToast('Logged out successfully.');
}

function updateAuthUI() {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');

    if (isLoggedIn) {
        const displayName = currentUser?.full_name || currentUser?.email || 'User';
        loginBtn.textContent = displayName;
        loginBtn.onclick = () => {
            renderUserDashboard();
            openModal('userDashboardModal');
        };
        signupBtn.textContent = 'Log Out';
        signupBtn.className = 'btn-outline';
        signupBtn.onclick = handleLogout;
    }
    updateAdminAccessUI();
}

// Show or hide the Admin Portal nav link & section based on the current
// session role. Acts as the client-side counterpart to require_admin() on
// the server — a malicious user could still call the API directly, but the
// PHP endpoints will reject any non-admin request.
function updateAdminAccessUI() {
    const navItem = document.getElementById('adminNavItem');
    const portal = document.getElementById('admin-portal');
    const hero = document.getElementById('hero');
    const about = document.getElementById('about');
    const isAdmin = !!(isLoggedIn && currentUser && currentUser.role === 'admin');

    if (navItem) navItem.style.display = isAdmin ? '' : 'none';
    if (portal) portal.style.display = isAdmin ? '' : 'none';

    if (isAdmin) {
        if (portal && hero) {
            hero.parentNode.insertBefore(portal, hero);
        }
        loadAdminCars();
    } else {
        if (portal && about) {
            about.parentNode.insertBefore(portal, about);
        }
        // Reset comparison selection when access is revoked.
        compareSelection = [];
        updateCompareToolbar();
    }
}

// ===== MODALS =====
function openModal(id) {
    document.getElementById(id).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
    document.body.style.overflow = '';
}

function switchModal(from, to) {
    closeModal(from);
    setTimeout(() => openModal(to), 200);
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Close modal on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(m => {
            m.classList.remove('active');
        });
        document.body.style.overflow = '';
    }
});

// ===== NAVIGATION =====
function setupEventListeners() {
    // Search & Filter
    document.getElementById('searchInput').addEventListener('input', filterCars);
    document.getElementById('brandFilter').addEventListener('change', filterCars);
    document.getElementById('typeFilter').addEventListener('change', filterCars);
    document.getElementById('priceFilter').addEventListener('change', filterCars);

    // Cart
    document.getElementById('cartBtn').addEventListener('click', toggleCart);
    document.getElementById('cartClose').addEventListener('click', toggleCart);
    document.getElementById('cartOverlay').addEventListener('click', toggleCart);
    updateCartBadge();

    // Auth buttons
    document.getElementById('loginBtn').addEventListener('click', () => openModal('loginModal'));
    document.getElementById('signupBtn').addEventListener('click', () => openModal('signupModal'));

    // Accessibility panel
    document.getElementById('accessibilityBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        document.getElementById('accessibilityPanel').classList.toggle('active');
        document.getElementById('langPanel').classList.remove('active');
    });

    // Language panel
    document.getElementById('langBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        document.getElementById('langPanel').classList.toggle('active');
        document.getElementById('accessibilityPanel').classList.remove('active');
    });

    // Close panels on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.accessibility-panel') && !e.target.closest('#accessibilityBtn')) {
            document.getElementById('accessibilityPanel').classList.remove('active');
        }
        if (!e.target.closest('.lang-panel') && !e.target.closest('#langBtn')) {
            document.getElementById('langPanel').classList.remove('active');
        }
    });

    // Hamburger menu
    document.getElementById('hamburger').addEventListener('click', () => {
        document.getElementById('navLinks').classList.toggle('open');
    });

    // Nav links - close mobile menu and update active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            document.getElementById('navLinks').classList.remove('open');
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Contact form
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Message sent! We\'ll get back to you shortly.');
        e.target.reset();
    });

    // Scroll spy
    window.addEventListener('scroll', () => {
        updateNavOnScroll();
        highlightActiveSection();
    });
}

function updateNavOnScroll() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

function highlightActiveSection() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
}

// ===== ACCESSIBILITY =====
function changeFontSize(direction) {
    if (direction === 0) {
        currentFontSize = 2;
    } else {
        currentFontSize = Math.max(1, Math.min(5, currentFontSize + direction));
    }

    document.documentElement.className = '';
    if (document.getElementById('contrastToggle').checked) {
        document.body.classList.add('high-contrast');
    }
    if (document.getElementById('dyslexiaToggle').checked) {
        document.body.classList.add('dyslexia-font');
    }
    document.documentElement.classList.add(`font-size-${currentFontSize}`);
}

function toggleContrast() {
    document.body.classList.toggle('high-contrast');
}

function toggleDyslexia() {
    document.body.classList.toggle('dyslexia-font');
}

// ===== LANGUAGE =====
function setLanguage(lang) {
    currentLang = lang;
    const t = translations[lang];

    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            el.innerHTML = t[key];
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) {
            el.placeholder = t[key];
        }
    });

    // Update language button options
    document.querySelectorAll('.lang-option').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.lang-option[onclick="setLanguage('${lang}')"]`)?.classList.add('active');

    // Update lang button text
    const langNames = { en: 'EN', es: 'ES', ar: 'AR' };
    document.getElementById('langBtn').innerHTML = `<i class="fas fa-globe"></i> ${langNames[lang]}`;

    // Set RTL for Arabic
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // Re-render cars with new language
    filterCars();

    // Close panel
    document.getElementById('langPanel').classList.remove('active');
}

// ===== SHOPPING CART =====
let cart = JSON.parse(localStorage.getItem('arangeCart') || '[]');

function saveCart() {
    localStorage.setItem('arangeCart', JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    badge.textContent = cart.length;
    badge.style.display = cart.length > 0 ? 'flex' : 'none';
}

function addToCart(carId) {
    const car = cars.find(c => c.id === carId);
    if (!car) return;

    const t = translations[currentLang];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dayAfter = new Date();
    dayAfter.setDate(dayAfter.getDate() + 2);

    const formatDate = (d) => d.toISOString().split('T')[0];

    cart.push({
        cartItemId: Date.now(),
        carId: car.id,
        pickupDate: formatDate(tomorrow),
        returnDate: formatDate(dayAfter),
        location: 'Beverly Hills, CA',
        days: 1
    });

    saveCart();
    renderCart();
    showToast(`${car.brand} ${car.name} ${t.addedToCart}`);
}

function removeFromCart(cartItemId) {
    cart = cart.filter(item => item.cartItemId !== cartItemId);
    saveCart();
    renderCart();
}

function clearCart() {
    const t = translations[currentLang];
    cart = [];
    saveCart();
    renderCart();
    showToast(t.cartCleared);
}

function renderCart() {
    const t = translations[currentLang];
    const itemsContainer = document.getElementById('cartItems');
    let cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');

    if (!cartEmpty) {
        cartEmpty = document.createElement('p');
        cartEmpty.className = 'cart-empty';
        cartEmpty.id = 'cartEmpty';
        cartEmpty.setAttribute('data-i18n', 'cartEmpty');
        cartEmpty.textContent = t.cartEmpty || 'Your cart is empty';
    }

    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartFooter.style.display = 'none';
        itemsContainer.innerHTML = '';
        itemsContainer.appendChild(cartEmpty);
        return;
    }

    cartEmpty.style.display = 'none';
    cartFooter.style.display = 'block';

    let total = 0;
    const itemsHtml = cart.map(item => {
        const car = cars.find(c => c.id === item.carId);
        if (!car) return '';

        const pickup = new Date(item.pickupDate);
        const returnD = new Date(item.returnDate);
        const days = Math.max(1, Math.ceil((returnD - pickup) / (1000 * 60 * 60 * 24)));
        item.days = days;
        const itemTotal = days * car.price;
        total += itemTotal;

        return `
            <div class="cart-item">
                <img class="cart-item-img" src="${car.image}" alt="${car.brand} ${car.name}">
                <div class="cart-item-info">
                    <p class="cart-item-name">${car.brand} ${car.name}</p>
                    <p class="cart-item-details">${days} ${t.days} &middot; $${car.price.toLocaleString()}${t.perDay}</p>
                    <div class="cart-item-dates">
                        <label>${t.pickupDateLabel}
                            <input type="date" value="${item.pickupDate}" min="${new Date().toISOString().split('T')[0]}"
                                onchange="updateCartItemDate(${item.cartItemId}, 'pickupDate', this.value)">
                        </label>
                        <label>${t.returnDateLabel}
                            <input type="date" value="${item.returnDate}" min="${item.pickupDate}"
                                onchange="updateCartItemDate(${item.cartItemId}, 'returnDate', this.value)">
                        </label>
                    </div>
                    <div class="cart-item-location">
                        <select onchange="updateCartItemLocation(${item.cartItemId}, this.value)">
                            <option ${item.location === 'Beverly Hills, CA' ? 'selected' : ''}>Beverly Hills, CA</option>
                            <option ${item.location === 'Miami, FL' ? 'selected' : ''}>Miami, FL</option>
                            <option ${item.location === 'Las Vegas, NV' ? 'selected' : ''}>Las Vegas, NV</option>
                            <option ${item.location === 'New York, NY' ? 'selected' : ''}>New York, NY</option>
                        </select>
                    </div>
                    <p class="cart-item-total">$${itemTotal.toLocaleString()}</p>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.cartItemId})" title="${t.removeFromCart}">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
    }).join('');

    itemsContainer.innerHTML = itemsHtml;
    // Prevent the empty message from being permanently lost from the DOM
    itemsContainer.appendChild(cartEmpty);

    document.getElementById('cartTotalPrice').textContent = `$${total.toLocaleString()}`;
    saveCart();
}

function updateCartItemDate(cartItemId, field, value) {
    const item = cart.find(i => i.cartItemId === cartItemId);
    if (!item) return;
    item[field] = value;
    if (new Date(item.returnDate) <= new Date(item.pickupDate)) {
        const next = new Date(item.pickupDate);
        next.setDate(next.getDate() + 1);
        item.returnDate = next.toISOString().split('T')[0];
    }
    saveCart();
    renderCart();
}

function updateCartItemLocation(cartItemId, value) {
    const item = cart.find(i => i.cartItemId === cartItemId);
    if (item) {
        item.location = value;
        saveCart();
    }
}

function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    const isOpen = sidebar.classList.contains('open');
    if (isOpen) {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    } else {
        renderCart();
        sidebar.classList.add('open');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function openCheckout() {
    toggleCart();
    const t = translations[currentLang];
    const content = document.getElementById('checkoutContent');

    let total = 0;
    const itemsHtml = cart.map(item => {
        const car = cars.find(c => c.id === item.carId);
        if (!car) return '';
        const days = item.days || 1;
        const itemTotal = days * car.price;
        total += itemTotal;

        return `
            <div class="checkout-item">
                <img src="${car.image}" alt="${car.brand} ${car.name}">
                <div class="checkout-item-info">
                    <p class="checkout-item-name">${car.brand} ${car.name}</p>
                    <p class="checkout-item-meta">${days} ${t.days} &middot; ${item.location}</p>
                    <p class="checkout-item-meta">${t.pickupDateLabel}: ${item.pickupDate} &rarr; ${t.returnDateLabel}: ${item.returnDate}</p>
                </div>
                <p class="checkout-item-price">$${itemTotal.toLocaleString()}</p>
            </div>
        `;
    }).join('');

    content.innerHTML = `
        <div class="checkout-items">${itemsHtml}</div>
        <div class="checkout-total">
            <span>${t.cartTotal}</span>
            <span class="checkout-total-price">$${total.toLocaleString()}</span>
        </div>
        <form onsubmit="placeOrder(event)">
            <div class="form-group">
                <label>${t.emailLabel}</label>
                <input type="email" required placeholder="you@example.com">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>${t.firstName}</label>
                    <input type="text" required placeholder="John">
                </div>
                <div class="form-group">
                    <label>${t.lastName}</label>
                    <input type="text" required placeholder="Doe">
                </div>
            </div>
            <button type="submit" class="btn-primary btn-full btn-lg">${t.placeOrder}</button>
        </form>
    `;

    openModal('checkoutModal');
}

async function placeOrder(e) {
    e.preventDefault();
    try {
        const t = translations[currentLang];

        // Try to create rentals via the API for each cart item
        if (isLoggedIn) {
            let allSuccess = true;
            for (const item of cart) {
                const car = cars.find(c => c.id === item.carId);
                if (car && car.apiId) {
                    try {
                        await apiCall('rentals/create.php', {
                            method: 'POST',
                            body: JSON.stringify({
                                car_id: car.apiId,
                                start_date: item.pickupDate,
                                end_date: item.returnDate
                            })
                        });
                    } catch (err) {
                        console.warn(`Failed to create rental for ${car.name}:`, err);
                        allSuccess = false;
                    }
                }
            }
            if (!allSuccess) {
                console.log('Some rentals may not have been saved to the database.');
            }
        }

        // Save to local order history
        const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
        const orderDate = new Date().toISOString().split('T')[0];
        const customerEmail = e.target.querySelector('input[type="email"]').value;
        const customerName = e.target.querySelectorAll('input[type="text"]')[0].value + ' ' + e.target.querySelectorAll('input[type="text"]')[1].value;
        
        let orderTotal = 0;
        const itemsForInvoice = cart.map(item => {
            const car = cars.find(c => c.id === item.carId);
            const days = item.days || 1;
            const itemTotal = days * (car ? car.price : 0);
            orderTotal += itemTotal;
            return {
                carName: car ? `${car.brand} ${car.name}` : 'Unknown Car',
                days: days,
                pickupDate: item.pickupDate,
                returnDate: item.returnDate,
                location: item.location,
                pricePerDay: car ? car.price : 0,
                itemTotal: itemTotal
            };
        });

        const newOrder = {
            orderId,
            orderDate,
            customerName,
            customerEmail,
            items: itemsForInvoice,
            total: orderTotal
        };

        let userOrders = JSON.parse(localStorage.getItem('arangeOrders') || '[]');
        userOrders.push(newOrder);
        localStorage.setItem('arangeOrders', JSON.stringify(userOrders));

        // Render Invoice
        renderInvoice(newOrder);

        cart = [];
        saveCart();
        renderCart();
        closeModal('checkoutModal');
        openModal('invoiceModal');
    } catch (err) {
        alert("Error placing order: " + err.message + "\n" + err.stack);
    }
}

// ===== TOAST =====
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== CHATBOT =====
function toggleChatbot() {
    const win = document.getElementById('chatbotWindow');
    win.classList.toggle('active');
    
    // Initialize quick replies if not done already
    const repliesContainer = document.getElementById('chatbotQuickReplies');
    if (repliesContainer.innerHTML.trim() === '<!-- Populated by JS -->') {
        renderQuickReplies();
    }
}

function renderQuickReplies() {
    const t = translations[currentLang];
    const repliesContainer = document.getElementById('chatbotQuickReplies');
    
    const queries = [
        { label: currentLang === 'es' ? 'Requisitos de edad' : currentLang === 'ar' ? '\u0645\u062a\u0637\u0644\u0628\u0627\u062a \u0627\u0644\u0639\u0645\u0631' : 'Age Requirements', key: 'faqAge' },
        { label: currentLang === 'es' ? 'Dep\u00f3sito requerido' : currentLang === 'ar' ? '\u0627\u0644\u0648\u062f\u064a\u0639\u0629 \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629' : 'Deposit Required', key: 'faqDeposit' },
        { label: currentLang === 'es' ? 'Seguro' : currentLang === 'ar' ? '\u0627\u0644\u062a\u0623\u0645\u064a\u0646' : 'Insurance', key: 'faqInsurance' },
        { label: currentLang === 'es' ? 'Entrega' : currentLang === 'ar' ? '\u0627\u0644\u062a\u0648\u0635\u064a\u0644' : 'Delivery', key: 'faqDelivery' },
        { label: currentLang === 'es' ? 'Contacto' : currentLang === 'ar' ? '\u0627\u062a\u0635\u0644 \u0628\u0646\u0627' : 'Contact Support', key: 'faqSupport' }
    ];
    
    repliesContainer.innerHTML = queries.map(q => 
        `<button class="quick-reply-btn" onclick="handleQuickReply('${q.label}', '${q.key}')">${q.label}</button>`
    ).join('');
}

function sendChatMessage(text, isUser = false) {
    const msgs = document.getElementById('chatbotMessages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${isUser ? 'user-msg' : 'bot-msg'}`;
    const p = document.createElement('p');
    p.textContent = text;
    msgDiv.appendChild(p);
    msgs.appendChild(msgDiv);
    
    msgs.scrollTop = msgs.scrollHeight;
}

function handleQuickReply(clickedText, faqKey) {
    const t = translations[currentLang];
    
    // User message
    sendChatMessage(clickedText, true);
    
    // Hide quick replies temporarily
    const repliesContainer = document.getElementById('chatbotQuickReplies');
    repliesContainer.style.display = 'none';
    
    // Bot reply after delay
    setTimeout(() => {
        sendChatMessage(t[faqKey]);
        repliesContainer.style.display = 'flex';
    }, 600);
}

// Re-render quick replies when language changes
const originalSetLanguage = setLanguage;
setLanguage = function(lang) {
    originalSetLanguage(lang);
    const repliesContainer = document.getElementById('chatbotQuickReplies');
    if (repliesContainer && repliesContainer.innerHTML.trim() !== '<!-- Populated by JS -->') {
        renderQuickReplies();
    }
};

/* =============================================
   ADMIN PORTAL  (Security & Admin)
   ---------------------------------------------
   Restricted CRUD over /api/cars/* + a side-by-
   side comparison tool. All write endpoints are
   guarded server-side by require_admin() in
   api/utils.php; the UI here only mirrors that.
   ============================================= */

// Local cache of cars as known to the server (the canonical /api/cars list,
// not the merged frontend `cars` array). This is what the admin table renders.
let adminCars = [];
let compareSelection = []; // array of car ids (max 2)

async function refreshAdminCars() {
    await loadAdminCars(true);
    showToast('Fleet refreshed.');
}

async function loadAdminCars(force = false) {
    const tbody = document.getElementById('adminCarsTbody');
    if (!tbody) return;

    try {
        const list = await apiCall('cars/index.php');
        adminCars = Array.isArray(list) ? list : [];
        renderAdminCars();
    } catch (err) {
        if (err.offline) {
            // Fallback: use hardcoded cars for the admin portal in offline mode
            adminCars = cars.map(c => ({
                id: c.id,
                make: c.brand,
                model: c.name,
                category: c.type,
                daily_rate: c.price,
                engine_specs: c.engine_specs || `${c.hp} HP | ${c.speed}`,
                image_url: c.image,
                hp: c.hp,
                speed: c.speed,
                acceleration: c.acceleration,
                transmission: c.transmission,
                seats: c.seats,
                badge: c.badge || '',
                desc: c.desc,
                color: c.color || '#333333'
            }));
            renderAdminCars();
        } else {
            tbody.innerHTML = `<tr><td colspan="8" class="admin-empty">${err.error || 'Failed to load fleet.'}</td></tr>`;
        }
    }
}

function renderAdminCars() {
    const tbody = document.getElementById('adminCarsTbody');
    if (!tbody) return;

    if (adminCars.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="admin-empty">No cars in the fleet yet. Add one above.</td></tr>`;
        updateCompareToolbar();
        return;
    }

    tbody.innerHTML = adminCars.map(car => {
        const id = parseInt(car.id, 10);
        const checked = compareSelection.includes(id) ? 'checked' : '';
        const rate = parseFloat(car.daily_rate);
        return `
            <tr data-car-id="${id}">
                <td>
                    <input type="checkbox" class="admin-compare-cb" data-id="${id}" ${checked}
                           onchange="toggleCompareSelection(${id}, this.checked)">
                </td>
                <td>${id}</td>
                <td>${escapeHtml(car.make)}</td>
                <td>${escapeHtml(car.model)}</td>
                <td>${escapeHtml(car.category)}</td>
                <td>$${rate.toLocaleString()}</td>
                <td class="admin-specs-cell">${escapeHtml(car.engine_specs)}</td>
                <td class="admin-actions">
                    <button class="btn-outline btn-sm" onclick="openEditCarModal(${id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-danger btn-sm" onclick="handleDeleteCar(${id})" title="Delete">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');

    updateCompareToolbar();
}

// Defensive HTML escaping for any value rendered into innerHTML on the admin
// table. Server-side sanitization is the primary defense; this is belt &
// braces for values that pre-date the sanitization layer.
function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}

async function handleAddCar(e) {
    e.preventDefault();

    let image_url = '';
    const fileInput = document.getElementById('newCarImage');
    if (fileInput.files && fileInput.files[0]) {
        image_url = await getBase64(fileInput.files[0]);
    }

    const payload = {
        make:         document.getElementById('newCarMake').value,
        model:        document.getElementById('newCarModel').value,
        category:     document.getElementById('newCarCategory').value,
        daily_rate:   document.getElementById('newCarRate').value,
        engine_specs: document.getElementById('newCarSpecs').value,
        image_url:    image_url,
        hp:           document.getElementById('newCarHp').value,
        speed:        document.getElementById('newCarSpeed').value,
        acceleration: document.getElementById('newCarAcceleration').value,
        transmission: document.getElementById('newCarTransmission').value,
        seats:        document.getElementById('newCarSeats').value,
        badge:        document.getElementById('newCarBadge').value,
        desc:         document.getElementById('newCarDesc').value,
        color:        document.getElementById('newCarColor').value
    };

    try {
        const created = await apiCall('cars/create.php', {
            method: 'POST',
            body: JSON.stringify(payload)
        });
        showToast(`Added ${created.make} ${created.model} to the fleet.`);
        document.getElementById('addCarForm').reset();
        await loadAdminCars();
    } catch (err) {
        if (err.offline) {
            // Offline fallback: Add to local arrays
            const newCar = {
                id: Date.now(),
                name: payload.model,
                brand: payload.make,
                brandKey: payload.make.toLowerCase().replace(/\s+/g, '-'),
                type: payload.category.toLowerCase(),
                price: parseFloat(payload.daily_rate),
                emoji: "🏎️",
                image: payload.image_url,
                color: payload.color || '#333',
                hp: parseInt(payload.hp) || 0,
                speed: payload.speed,
                acceleration: payload.acceleration,
                transmission: payload.transmission,
                seats: parseInt(payload.seats) || 2,
                badge: payload.badge,
                desc: payload.desc,
                engine_specs: payload.engine_specs
            };
            cars.push(newCar);
            showToast(`Added ${payload.make} ${payload.model} to the fleet (offline mode).`);
            document.getElementById('addCarForm').reset();
            loadAdminCars();
            filterCars();
        } else if (err.status === 401 || err.status === 403) {
            showToast('Admin access required.');
        } else {
            showToast(err.error || 'Failed to add car.');
        }
    }
}

function openEditCarModal(carId) {
    const car = adminCars.find(c => parseInt(c.id, 10) === carId);
    if (!car) return;
    document.getElementById('editCarId').value      = car.id;
    document.getElementById('editCarMake').value    = car.make || '';
    document.getElementById('editCarModel').value   = car.model || '';
    document.getElementById('editCarCategory').value = car.category || '';
    document.getElementById('editCarRate').value    = car.daily_rate || '';
    document.getElementById('editCarSpecs').value   = car.engine_specs || '';
    document.getElementById('editCarImage').value   = '';
    document.getElementById('editCarImageOriginal').value = car.image_url || car.image || '';
    document.getElementById('editCarHp').value      = car.hp || '';
    document.getElementById('editCarSpeed').value   = car.speed || '';
    document.getElementById('editCarAcceleration').value = car.acceleration || '';
    document.getElementById('editCarTransmission').value = car.transmission || '';
    document.getElementById('editCarSeats').value   = car.seats || '';
    document.getElementById('editCarBadge').value   = car.badge || '';
    document.getElementById('editCarDesc').value    = car.desc || '';
    document.getElementById('editCarColor').value   = car.color || '#333333';
    openModal('editCarModal');
}

async function handleEditCar(e) {
    e.preventDefault();
    const id = parseInt(document.getElementById('editCarId').value, 10);
    if (!id) return;

    let image_url = document.getElementById('editCarImageOriginal').value;
    const fileInput = document.getElementById('editCarImage');
    if (fileInput.files && fileInput.files[0]) {
        image_url = await getBase64(fileInput.files[0]);
    }

    const payload = {
        id,
        make:         document.getElementById('editCarMake').value,
        model:        document.getElementById('editCarModel').value,
        category:     document.getElementById('editCarCategory').value,
        daily_rate:   document.getElementById('editCarRate').value,
        engine_specs: document.getElementById('editCarSpecs').value,
        image_url:    image_url,
        hp:           document.getElementById('editCarHp').value,
        speed:        document.getElementById('editCarSpeed').value,
        acceleration: document.getElementById('editCarAcceleration').value,
        transmission: document.getElementById('editCarTransmission').value,
        seats:        document.getElementById('editCarSeats').value,
        badge:        document.getElementById('editCarBadge').value,
        desc:         document.getElementById('editCarDesc').value,
        color:        document.getElementById('editCarColor').value
    };

    try {
        await apiCall('cars/update.php', {
            method: 'POST',
            body: JSON.stringify(payload)
        });
        closeModal('editCarModal');
        showToast('Car updated.');
        await loadAdminCars();
    } catch (err) {
        if (err.offline) {
            // Offline fallback: Update local arrays
            const carIndex = cars.findIndex(c => c.id === id);
            if (carIndex !== -1) {
                cars[carIndex] = {
                    ...cars[carIndex],
                    name: payload.model,
                    brand: payload.make,
                    brandKey: payload.make.toLowerCase().replace(/\s+/g, '-'),
                    type: payload.category.toLowerCase(),
                    price: parseFloat(payload.daily_rate),
                    image: payload.image_url,
                    color: payload.color || '#333',
                    hp: parseInt(payload.hp) || 0,
                    speed: payload.speed,
                    acceleration: payload.acceleration,
                    transmission: payload.transmission,
                    seats: parseInt(payload.seats) || 2,
                    badge: payload.badge,
                    desc: payload.desc,
                    engine_specs: payload.engine_specs
                };
            }
            closeModal('editCarModal');
            showToast('Car updated (offline mode).');
            loadAdminCars();
            filterCars();
        } else if (err.status === 401 || err.status === 403) {
            showToast('Admin access required.');
        } else {
            showToast(err.error || 'Failed to update car.');
        }
    }
}

async function handleDeleteCar(carId) {
    const car = adminCars.find(c => parseInt(c.id, 10) === carId);
    const label = car ? `${car.make} ${car.model}` : `car #${carId}`;
    if (!confirm(`Are you sure you want to delete ${label}? This cannot be undone.`)) {
        return;
    }
    try {
        await apiCall('cars/delete.php', {
            method: 'POST',
            body: JSON.stringify({ id: carId })
        });
        compareSelection = compareSelection.filter(id => id !== carId);
        showToast(`${label} removed from the fleet.`);
        await loadAdminCars();
    } catch (err) {
        if (err.status === 401 || err.status === 403) {
            showToast('Admin access required.');
        } else {
            showToast(err.error || 'Failed to delete car.');
        }
    }
}

// ----- Comparison tool -----

function toggleCompareSelection(carId, isChecked) {
    if (isChecked) {
        if (compareSelection.length >= 2) {
            // Cap selection at 2; uncheck the box the user just ticked.
            const cb = document.querySelector(`.admin-compare-cb[data-id="${carId}"]`);
            if (cb) cb.checked = false;
            showToast('Pick exactly two cars to compare. Untick one first.');
            return;
        }
        if (!compareSelection.includes(carId)) compareSelection.push(carId);
    } else {
        compareSelection = compareSelection.filter(id => id !== carId);
    }
    updateCompareToolbar();
}

function updateCompareToolbar() {
    const countEl = document.getElementById('compareCount');
    const btn = document.getElementById('compareBtn');
    if (countEl) countEl.textContent = `${compareSelection.length} selected`;
    if (btn) btn.disabled = compareSelection.length !== 2;
}

function openCompareModal() {
    if (compareSelection.length !== 2) {
        showToast('Select exactly two cars to compare.');
        return;
    }
    const [a, b] = compareSelection.map(id =>
        adminCars.find(c => parseInt(c.id, 10) === id)
    );
    if (!a || !b) {
        showToast('Selected cars are no longer available.');
        return;
    }

    const rateA = parseFloat(a.daily_rate);
    const rateB = parseFloat(b.daily_rate);
    const diff = Math.abs(rateA - rateB);
    const cheaper = rateA < rateB ? a : b;

    const row = (label, valA, valB) => `
        <tr>
            <th>${escapeHtml(label)}</th>
            <td>${escapeHtml(String(valA))}</td>
            <td>${escapeHtml(String(valB))}</td>
        </tr>`;

    document.getElementById('compareContent').innerHTML = `
        <div class="compare-grid">
            <table class="compare-table">
                <thead>
                    <tr>
                        <th></th>
                        <th>${escapeHtml(a.make)} ${escapeHtml(a.model)}</th>
                        <th>${escapeHtml(b.make)} ${escapeHtml(b.model)}</th>
                    </tr>
                </thead>
                <tbody>
                    ${row('Category',     a.category,                       b.category)}
                    ${row('Daily Rate',   '$' + rateA.toLocaleString(),     '$' + rateB.toLocaleString())}
                    ${row('Engine Specs', a.engine_specs,                   b.engine_specs)}
                    ${row('Car ID',       a.id,                             b.id)}
                </tbody>
            </table>
            <p class="compare-summary">
                <i class="fas fa-coins"></i>
                ${rateA === rateB
                    ? 'Both cars rent for the same daily rate.'
                    : `<strong>${escapeHtml(cheaper.make)} ${escapeHtml(cheaper.model)}</strong> is $${diff.toLocaleString()}/day cheaper.`}
            </p>
        </div>
    `;
    openModal('compareModal');
}

/* =============================================
   USER DASHBOARD & INVOICE
   ============================================= */

function renderUserDashboard() {
    const content = document.getElementById('userDashboardContent');
    let userOrders = JSON.parse(localStorage.getItem('arangeOrders') || '[]');
    
    // If we only want orders for the logged-in user, filter by email.
    if (currentUser && currentUser.email) {
        userOrders = userOrders.filter(o => o.customerEmail === currentUser.email);
    }
    
    if (userOrders.length === 0) {
        content.innerHTML = `<div class="dashboard-empty">You have no rental history yet.</div>`;
        return;
    }

    // Sort by most recent first
    userOrders.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));

    content.innerHTML = userOrders.map(order => `
        <div class="rental-card">
            <div class="rental-card-info">
                <h4>Order #${order.orderId}</h4>
                <p>Date: ${order.orderDate}</p>
                <p>Items: ${order.items.map(i => i.carName).join(', ')}</p>
            </div>
            <div class="rental-card-total">
                $${order.total.toLocaleString()}
                <br>
                <button class="btn-outline btn-sm" onclick='viewInvoiceFromDashboard(${JSON.stringify(order)})' style="margin-top: 8px;">View Receipt</button>
            </div>
        </div>
    `).join('');
}

window.viewInvoiceFromDashboard = function(order) {
    renderInvoice(order);
    closeModal('userDashboardModal');
    openModal('invoiceModal');
};

function renderInvoice(order) {
    const content = document.getElementById('invoiceContent');
    
    const itemsHtml = order.items.map(item => `
        <tr>
            <td>
                <strong>${item.carName}</strong><br>
                <small>${item.pickupDate} to ${item.returnDate} (${item.location})</small>
            </td>
            <td>${item.days}</td>
            <td>$${item.pricePerDay.toLocaleString()}</td>
            <td>$${item.itemTotal.toLocaleString()}</td>
        </tr>
    `).join('');

    content.innerHTML = `
        <div class="invoice-header">
            <div class="logo-text">&#9830; A-RANGE <span>EXOTICS</span></div>
            <div class="invoice-details">
                <strong>INVOICE</strong><br>
                Order #: ${order.orderId}<br>
                Date: ${order.orderDate}
            </div>
        </div>
        
        <div class="invoice-customer">
            <strong>Billed To:</strong><br>
            ${order.customerName}<br>
            ${order.customerEmail}
        </div>
        
        <table class="invoice-table">
            <thead>
                <tr>
                    <th>Description</th>
                    <th>Days</th>
                    <th>Rate</th>
                    <th>Total</th>
                </tr>
            </thead>
            <tbody>
                ${itemsHtml}
            </tbody>
        </table>
        
        <div class="invoice-total">
            Total Amount: $${order.total.toLocaleString()}
        </div>
        <p style="text-align:center; font-size: 0.8rem; color: #888; margin-top: 30px;">Thank you for your business!</p>
    `;
}

function printInvoice() {
    window.print();
}
