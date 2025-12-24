// Base de datos de productos
const baseDatosProductos = [
    {
        id: 1,
        nombre: "Laptop HP Pavilion 15",
        categoria: "laptops",
        precio: 899.99,
        descripcion: "Laptop potente con procesador Intel Core i7, 16GB RAM, SSD 512GB, pantalla Full HD de 15.6 pulgadas. Ideal para trabajo y entretenimiento.",
        icono: "💻",
        comentarios: [
            {
                usuario: "Carlos M.",
                fecha: "2024-12-15",
                texto: "Excelente laptop, muy rápida y con gran capacidad. Perfecta para mi trabajo diario."
            },
            {
                usuario: "Ana García",
                fecha: "2024-12-10",
                texto: "Muy satisfecha con la compra. La pantalla es brillante y el rendimiento es excepcional."
            }
        ]
    },
    {
        id: 2,
        nombre: "MacBook Air M2",
        categoria: "laptops",
        precio: 1299.99,
        descripcion: "La nueva MacBook Air con chip M2, 8GB RAM, SSD 256GB. Diseño ultradelgado y potencia extraordinaria para profesionales creativos.",
        icono: "💻",
        comentarios: [
            {
                usuario: "Luis R.",
                fecha: "2024-12-18",
                texto: "La mejor inversión que he hecho. El chip M2 es increíblemente rápido."
            }
        ]
    },
    {
        id: 3,
        nombre: "Dell XPS 13",
        categoria: "laptops",
        precio: 1099.99,
        descripcion: "Ultrabook premium con procesador Intel i5, 16GB RAM, SSD 512GB, pantalla InfinityEdge 13.3 pulgadas. Diseño elegante y portátil.",
        icono: "💻",
        comentarios: []
    },
    {
        id: 4,
        nombre: "iPhone 15 Pro",
        categoria: "smartphones",
        precio: 999.99,
        descripcion: "El nuevo iPhone 15 Pro con chip A17 Pro, cámara de 48MP, titanio aeroespacial y puerto USB-C. Tecnología de punta en tus manos.",
        icono: "📱",
        comentarios: [
            {
                usuario: "María S.",
                fecha: "2024-12-20",
                texto: "La cámara es impresionante, las fotos nocturnas son espectaculares."
            },
            {
                usuario: "Pedro L.",
                fecha: "2024-12-17",
                texto: "Vale cada centavo. El rendimiento y la calidad son superiores."
            }
        ]
    },
    {
        id: 5,
        nombre: "Samsung Galaxy S24 Ultra",
        categoria: "smartphones",
        precio: 1199.99,
        descripcion: "Smartphone premium con pantalla AMOLED 6.8', cámara de 200MP, S Pen incluido, batería de 5000mAh. La mejor experiencia Android.",
        icono: "📱",
        comentarios: [
            {
                usuario: "Roberto F.",
                fecha: "2024-12-19",
                texto: "El S Pen es muy útil para tomar notas. Excelente dispositivo."
            }
        ]
    },
    {
        id: 6,
        nombre: "Google Pixel 8 Pro",
        categoria: "smartphones",
        precio: 899.99,
        descripcion: "Smartphone con IA avanzada, cámara profesional, chip Tensor G3, pantalla OLED de 6.7'. Fotografía computacional de última generación.",
        icono: "📱",
        comentarios: []
    },
    {
        id: 7,
        nombre: "AirPods Pro (2da Gen)",
        categoria: "accesorios",
        precio: 249.99,
        descripcion: "Auriculares inalámbricos con cancelación activa de ruido, audio espacial personalizado, resistencia al agua IPX4. Sonido premium.",
        icono: "🎧",
        comentarios: [
            {
                usuario: "Sandra M.",
                fecha: "2024-12-21",
                texto: "La cancelación de ruido es increíble. Los uso todo el día sin problemas."
            }
        ]
    },
    {
        id: 8,
        nombre: "Sony WH-1000XM5",
        categoria: "accesorios",
        precio: 399.99,
        descripcion: "Audífonos over-ear con la mejor cancelación de ruido del mercado, 30 horas de batería, sonido Hi-Res, cómodos para uso prolongado.",
        icono: "🎧",
        comentarios: [
            {
                usuario: "Javier P.",
                fecha: "2024-12-16",
                texto: "Los mejores audífonos que he probado. La calidad de sonido es excepcional."
            }
        ]
    },
    {
        id: 9,
        nombre: "Logitech MX Master 3S",
        categoria: "accesorios",
        precio: 99.99,
        descripcion: "Mouse ergonómico inalámbrico para profesionales, sensor de 8000 DPI, silencioso, batería de larga duración, compatible con múltiples dispositivos.",
        icono: "🖱️",
        comentarios: []
    },
    {
        id: 10,
        nombre: "Teclado Mecánico Keychron K2",
        categoria: "accesorios",
        precio: 89.99,
        descripcion: "Teclado mecánico compacto 75%, switches Hot-swappable, RGB personalizable, compatible con Windows y Mac. Ideal para programadores.",
        icono: "⌨️",
        comentarios: [
            {
                usuario: "Diego A.",
                fecha: "2024-12-14",
                texto: "Excelente para programar. Los switches son muy satisfactorios."
            }
        ]
    },
    {
        id: 11,
        nombre: "iPad Pro 12.9 M2",
        categoria: "tablets",
        precio: 1099.99,
        descripcion: "Tablet profesional con chip M2, pantalla Liquid Retina XDR, Apple Pencil compatible, ideal para creativos y profesionales.",
        icono: "📱",
        comentarios: [
            {
                usuario: "Lucía V.",
                fecha: "2024-12-13",
                texto: "Perfecta para diseño gráfico. La pantalla es impresionante."
            }
        ]
    },
    {
        id: 12,
        nombre: "Samsung Galaxy Tab S9",
        categoria: "tablets",
        precio: 849.99,
        descripcion: "Tablet Android premium con pantalla AMOLED de 11', S Pen incluido, resistente al agua IP68, perfecta para entretenimiento y productividad.",
        icono: "📱",
        comentarios: []
    },
    {
        id: 13,
        nombre: "Webcam Logitech C920",
        categoria: "accesorios",
        precio: 79.99,
        descripcion: "Webcam Full HD 1080p con enfoque automático, micrófono estéreo integrado, ideal para videollamadas profesionales y streaming.",
        icono: "📷",
        comentarios: [
            {
                usuario: "Carmen R.",
                fecha: "2024-12-12",
                texto: "Muy buena calidad de imagen para videoconferencias."
            }
        ]
    },
    {
        id: 14,
        nombre: "Monitor LG UltraWide 34'",
        categoria: "accesorios",
        precio: 499.99,
        descripcion: "Monitor ultrawide curvo de 34 pulgadas, resolución QHD, HDR10, ideal para multitarea y edición de video.",
        icono: "🖥️",
        comentarios: []
    },
    {
        id: 15,
        nombre: "SSD Samsung 980 Pro 1TB",
        categoria: "accesorios",
        precio: 149.99,
        descripcion: "SSD NVMe M.2 de alto rendimiento, velocidades de hasta 7000 MB/s, ideal para gaming y profesionales que necesitan velocidad.",
        icono: "💾",
        comentarios: [
            {
                usuario: "Tomás H.",
                fecha: "2024-12-11",
                texto: "La velocidad es brutal. Mi PC arranca en segundos."
            }
        ]
    }
];

// Variable para almacenar productos añadidos por el usuario
let productosPersonalizados = [];

// Estado de sesión del usuario
let usuarioLogueado = false;
let datosUsuario = {
    usuario: "",
    correo: ""
};