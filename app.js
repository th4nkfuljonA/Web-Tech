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
        image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=400&fit=crop",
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
        name: "SF90 Stradale",
        brand: "Ferrari",
        brandKey: "ferrari",
        type: "sports",
        price: 1500,
        emoji: "🏎️",
        image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600&h=400&fit=crop",
        color: "#dc143c",
        hp: 986,
        speed: "211 mph",
        acceleration: "2.5s 0-60",
        transmission: "8-Speed DCT",
        seats: 2,
        badge: "New",
        desc: "Ferrari's first plug-in hybrid supercar delivers nearly 1000 horsepower. The SF90 Stradale redefines what a road-legal Ferrari can do."
    },
    {
        id: 3,
        name: "911 Turbo S",
        brand: "Porsche",
        brandKey: "porsche",
        type: "sports",
        price: 800,
        emoji: "🚗",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop",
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
        name: "720S Spider",
        brand: "McLaren",
        brandKey: "mclaren",
        type: "convertible",
        price: 1100,
        emoji: "🏎️",
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=600&h=400&fit=crop",
        color: "#ff6600",
        hp: 710,
        speed: "212 mph",
        acceleration: "2.8s 0-60",
        transmission: "7-Speed SSG",
        seats: 2,
        badge: "Hot",
        desc: "The 720S Spider offers the full McLaren supercar experience with the roof down. Its retractable hardtop transforms the car in just 11 seconds."
    },
    {
        id: 5,
        name: "Ghost",
        brand: "Rolls-Royce",
        brandKey: "rolls-royce",
        type: "sedan",
        price: 950,
        emoji: "🚘",
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&h=400&fit=crop",
        color: "#1a1a2e",
        hp: 563,
        speed: "155 mph",
        acceleration: "4.6s 0-60",
        transmission: "8-Speed Auto",
        seats: 5,
        badge: "Luxury",
        desc: "The Ghost is the most technologically advanced Rolls-Royce ever. A minimalist design philosophy meets uncompromising luxury in every detail."
    },
    {
        id: 6,
        name: "Continental GT",
        brand: "Bentley",
        brandKey: "bentley",
        type: "sports",
        price: 700,
        emoji: "🚗",
        image: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=600&h=400&fit=crop",
        color: "#2d5a27",
        hp: 542,
        speed: "198 mph",
        acceleration: "3.5s 0-60",
        transmission: "8-Speed DCT",
        seats: 4,
        badge: "",
        desc: "The Continental GT is the definitive grand tourer. Hand-crafted luxury meets breathtaking W12 performance for the ultimate road trip companion."
    },
    {
        id: 7,
        name: "Urus",
        brand: "Lamborghini",
        brandKey: "lamborghini",
        type: "suv",
        price: 900,
        emoji: "🚙",
        image: "https://images.unsplash.com/photo-1620891549027-942fdc95d3f5?w=600&h=400&fit=crop",
        color: "#ffd700",
        hp: 641,
        speed: "190 mph",
        acceleration: "3.5s 0-60",
        transmission: "8-Speed Auto",
        seats: 5,
        badge: "SUV",
        desc: "The world's first Super Sport Utility Vehicle. The Urus combines Lamborghini DNA with the versatility of an SUV for an unprecedented driving experience."
    },
    {
        id: 8,
        name: "F8 Tributo",
        brand: "Ferrari",
        brandKey: "ferrari",
        type: "sports",
        price: 1300,
        emoji: "🏎️",
        image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&h=400&fit=crop",
        color: "#ff2800",
        hp: 710,
        speed: "211 mph",
        acceleration: "2.9s 0-60",
        transmission: "7-Speed DCT",
        seats: 2,
        badge: "",
        desc: "A tribute to Ferrari's illustrious V8 heritage. The F8 Tributo is the most powerful V8 in Ferrari history, delivering pure driving excitement."
    },
    {
        id: 9,
        name: "Cullinan",
        brand: "Rolls-Royce",
        brandKey: "rolls-royce",
        type: "suv",
        price: 1100,
        emoji: "🚙",
        image: "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=600&h=400&fit=crop",
        color: "#0d1b2a",
        hp: 563,
        speed: "155 mph",
        acceleration: "4.8s 0-60",
        transmission: "8-Speed Auto",
        seats: 5,
        badge: "Luxury",
        desc: "The Cullinan is the Rolls-Royce of SUVs — quite literally. Effortless everywhere, it brings unmatched luxury to any terrain."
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
        locationLabel: "Location"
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
        locationLabel: "Ubicaci\u00f3n"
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
        locationLabel: "\u0627\u0644\u0645\u0648\u0642\u0639"
    }
};

let currentLang = 'en';
let currentFontSize = 2;
let isLoggedIn = false;
let currentUser = null;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    renderCars(cars);
    setupEventListeners();
    updateNavOnScroll();
});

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

function confirmBooking(e, carId) {
    e.preventDefault();
    const car = cars.find(c => c.id === carId);
    closeModal('bookingModal');
    showToast(`Booking confirmed for ${car.brand} ${car.name}! Check your email for details.`);
}

// ===== AUTH =====
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    isLoggedIn = true;
    currentUser = { email };
    closeModal('loginModal');
    updateAuthUI();
    showToast(`Welcome back! Logged in as ${email}`);
}

function handleSignup(e) {
    e.preventDefault();
    closeModal('signupModal');
    showToast('Account created successfully! Welcome to A-Range Exotics.');
    isLoggedIn = true;
    updateAuthUI();
}

function updateAuthUI() {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');

    if (isLoggedIn) {
        loginBtn.textContent = 'My Account';
        loginBtn.onclick = () => showToast('Account dashboard coming soon!');
        signupBtn.textContent = 'Log Out';
        signupBtn.className = 'btn-outline';
        signupBtn.onclick = () => {
            isLoggedIn = false;
            currentUser = null;
            loginBtn.textContent = 'Log In';
            loginBtn.onclick = () => openModal('loginModal');
            signupBtn.textContent = 'Sign Up';
            signupBtn.className = 'btn-primary';
            signupBtn.onclick = () => openModal('signupModal');
            showToast('Logged out successfully.');
        };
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
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');

    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartEmpty.textContent = t.cartEmpty;
        cartFooter.style.display = 'none';
        itemsContainer.innerHTML = '';
        itemsContainer.appendChild(cartEmpty);
        return;
    }

    cartEmpty.style.display = 'none';
    cartFooter.style.display = 'block';

    let total = 0;
    itemsContainer.innerHTML = cart.map(item => {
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
                    <input type="text" required placeholder="Jon">
                </div>
                <div class="form-group">
                    <label>${t.lastName}</label>
                    <input type="text" required placeholder="Avalos">
                </div>
            </div>
            <button type="submit" class="btn-primary btn-full btn-lg">${t.placeOrder}</button>
        </form>
    `;

    openModal('checkoutModal');
}

function placeOrder(e) {
    e.preventDefault();
    const t = translations[currentLang];
    cart = [];
    saveCart();
    renderCart();
    closeModal('checkoutModal');
    showToast(t.orderPlaced);
}

// ===== TOAST =====
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}
