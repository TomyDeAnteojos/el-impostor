// ===== Word Data for Each Package =====
const PACKAGES_DATA = {
    "animales-naturaleza": {
        name: "Animales y naturaleza",
        icon: "🦁",
        words: [
            "León", "Tigre", "Elefante", "Jirafa", "Cebra", "Mono", "Gorila", "Oso", "Lobo", "Zorro",
            "Águila", "Halcón", "Búho", "Pavo real", "Flamenco", "Pingüino", "Delfín", "Ballena", "Tiburón", "Pulpo",
            "Mariposa", "Abeja", "Hormiga", "Araña", "Serpiente", "Cocodrilo", "Tortuga", "Rana", "Caballo", "Vaca",
            "Árbol", "Bosque", "Río", "Montaña", "Volcán", "Cascada", "Playa", "Desierto", "Selva", "Pradera"
        ]
    },
    "comida-bebida": {
        name: "Comida y bebida",
        icon: "🍕",
        words: [
            "Pizza", "Hamburguesa", "Tacos", "Sushi", "Pasta", "Paella", "Ensalada", "Sopa", "Asado", "Empanada",
            "Pan", "Croissant", "Donut", "Pastel", "Helado", "Chocolate", "Galleta", "Brownie", "Flan", "Churros",
            "Café", "Té", "Limonada", "Coca-Cola", "Cerveza", "Vino", "Jugo", "Batido", "Agua", "Leche",
            "Manzana", "Banana", "Naranja", "Fresa", "Uva", "Sandía", "Melón", "Piña", "Mango", "Kiwi"
        ]
    },
    "misterio-navideno": {
        name: "Misterio navideño",
        icon: "🎄",
        words: [
            "Santa Claus", "Reno", "Trineo", "Duende", "Árbol de Navidad", "Estrella", "Guirnalda", "Muérdago",
            "Regalo", "Calcetín", "Chimenea", "Nieve", "Muñeco de nieve", "Villancico", "Pesebre", "Belén",
            "Nochebuena", "Cena navideña", "Pan dulce", "Turrón", "Champagne", "Brindis", "Luces", "Adorno",
            "Campana", "Corona navideña", "Jengibre", "Bastón de caramelo", "Cascabel", "Polo Norte"
        ]
    },
    "vida-cotidiana": {
        name: "Vida cotidiana",
        icon: "🏠",
        words: [
            "Despertador", "Ducha", "Cepillo de dientes", "Desayuno", "Trabajo", "Oficina", "Reunión", "Almuerzo",
            "Siesta", "Gimnasio", "Supermercado", "Cocinar", "Cenar", "Televisión", "Sofá", "Cama", "Dormir",
            "Limpiar", "Lavar ropa", "Planchar", "Barrer", "Aspiradora", "Basura", "Reciclaje", "Jardín",
            "Mascota", "Vecino", "Correo", "Paquete", "Factura", "Médico", "Farmacia", "Banco", "Cajero"
        ]
    },
    "catolicismo": {
        name: "Catolicismo",
        icon: "✝️",
        words: [
            "Biblia", "Iglesia", "Misa", "Sacerdote", "Papa", "Vaticano", "Cruz", "Rosario", "Oración", "Confesión",
            "Comunión", "Bautismo", "Confirmación", "Matrimonio", "Adviento", "Cuaresma", "Pascua", "Pentecostés",
            "Ángel", "Santo", "Virgen María", "Jesús", "Apóstol", "Evangelio", "Parábola", "Milagro", "Bendición",
            "Cielo", "Campana", "Altar", "Vela", "Incienso", "Cáliz", "Hostia", "Catedral", "Monasterio"
        ]
    },
    "anime": {
        name: "Anime",
        icon: "🎌",
        words: [
            "Naruto", "Goku", "Luffy", "Eren", "Light Yagami", "Sailor Moon", "Pikachu", "Totoro", "Spirited Away",
            "One Piece", "Dragon Ball", "Attack on Titan", "Death Note", "Demon Slayer", "My Hero Academia",
            "Fullmetal Alchemist", "Sword Art Online", "Tokyo Ghoul", "Jujutsu Kaisen", "Chainsaw Man",
            "Studio Ghibli", "Shonen", "Shojo", "Isekai", "Mecha", "Cosplay", "Manga", "Otaku", "Senpai", "Kawaii"
        ]
    },
    "heroes": {
        name: "Héroes",
        icon: "🦸",
        words: [
            "Superman", "Batman", "Spider-Man", "Iron Man", "Capitán América", "Thor", "Hulk", "Wonder Woman",
            "Aquaman", "Flash", "Green Lantern", "Black Panther", "Doctor Strange", "Scarlet Witch", "Vision",
            "Wolverine", "Deadpool", "X-Men", "Avengers", "Justice League", "Thanos", "Joker", "Lex Luthor",
            "Magneto", "Loki", "Venom", "Catwoman", "Harley Quinn", "Robin", "Nightwing", "Batgirl", "Supergirl"
        ]
    },
    "cine-television": {
        name: "Cine y televisión",
        icon: "🎬",
        words: [
            "Hollywood", "Oscar", "Director", "Actor", "Actriz", "Guion", "Cámara", "Acción", "Escena", "Película",
            "Serie", "Temporada", "Episodio", "Netflix", "Disney", "Palomitas", "Cine", "Estreno", "Trailer",
            "Star Wars", "Harry Potter", "El Señor de los Anillos", "Matrix", "Titanic", "Avatar", "Jurassic Park",
            "Game of Thrones", "Breaking Bad", "Friends", "The Office", "Stranger Things", "The Crown"
        ]
    },
    "cuerpo-salud": {
        name: "Cuerpo y salud",
        icon: "❤️",
        words: [
            "Corazón", "Cerebro", "Pulmón", "Hígado", "Riñón", "Estómago", "Intestino", "Hueso", "Músculo", "Sangre",
            "Ojo", "Oído", "Nariz", "Boca", "Diente", "Lengua", "Mano", "Pie", "Rodilla", "Codo",
            "Doctor", "Enfermera", "Hospital", "Medicina", "Vacuna", "Vitamina", "Ejercicio", "Dieta", "Yoga", "Meditación",
            "Fiebre", "Gripe", "Alergia", "Fractura", "Cirugía", "Ambulancia", "Estetoscopio", "Termómetro"
        ]
    },
    "deportes": {
        name: "Deportes",
        icon: "⚽",
        words: [
            "Fútbol", "Baloncesto", "Tenis", "Béisbol", "Golf", "Natación", "Atletismo", "Boxeo", "Ciclismo", "Esquí",
            "Voleibol", "Rugby", "Hockey", "Surf", "Skate", "Gimnasia", "Maratón", "Triatlón", "Escalada", "Karate",
            "Messi", "Ronaldo", "LeBron", "Federer", "Usain Bolt", "Michael Jordan", "Pelé", "Maradona",
            "Mundial", "Olimpiadas", "Champions League", "NBA", "Wimbledon", "Super Bowl", "Estadio", "Medalla"
        ]
    },
    "escuela": {
        name: "Escuela",
        icon: "📚",
        words: [
            "Profesor", "Estudiante", "Aula", "Pizarra", "Tiza", "Escritorio", "Mochila", "Cuaderno", "Lápiz", "Bolígrafo",
            "Libro", "Examen", "Tarea", "Nota", "Diploma", "Graduación", "Recreo", "Cafetería", "Biblioteca", "Laboratorio",
            "Matemáticas", "Historia", "Geografía", "Ciencias", "Física", "Química", "Biología", "Literatura", "Inglés", "Arte",
            "Director", "Secretaria", "Uniforme", "Campana", "Horario", "Calendario", "Vacaciones", "Excursión"
        ]
    },
    "fantasia": {
        name: "Fantasía",
        icon: "🧙",
        words: [
            "Dragón", "Unicornio", "Hada", "Mago", "Bruja", "Elfo", "Enano", "Orco", "Troll", "Gigante",
            "Castillo", "Reino", "Princesa", "Príncipe", "Rey", "Reina", "Caballero", "Espada", "Escudo", "Corona",
            "Varita mágica", "Poción", "Hechizo", "Conjuro", "Amuleto", "Tesoro", "Mapa del tesoro", "Cueva", "Bosque encantado",
            "Criatura mágica", "Portal", "Dimensión", "Profecía", "Leyenda", "Mito", "Grimorio", "Caldero"
        ]
    },
    "gente-famosa": {
        name: "Gente famosa",
        icon: "⭐",
        words: [
            "Elon Musk", "Bill Gates", "Steve Jobs", "Jeff Bezos", "Mark Zuckerberg", "Albert Einstein", "Leonardo da Vinci",
            "Pablo Picasso", "Vincent van Gogh", "Frida Kahlo", "William Shakespeare", "Gabriel García Márquez",
            "Beyoncé", "Taylor Swift", "Shakira", "Madonna", "Michael Jackson", "Elvis Presley", "The Beatles",
            "Oprah Winfrey", "Ellen DeGeneres", "Donald Trump", "Barack Obama", "Nelson Mandela", "Mahatma Gandhi",
            "Marilyn Monroe", "Audrey Hepburn", "Cleopatra", "Napoleón", "Julio César", "Cristóbal Colón"
        ]
    },
    "juegos": {
        name: "Juegos",
        icon: "🎮",
        words: [
            "Mario", "Zelda", "Pokémon", "Minecraft", "Fortnite", "Call of Duty", "FIFA", "GTA", "Tetris", "Pac-Man",
            "PlayStation", "Xbox", "Nintendo", "PC Gaming", "Control", "Joystick", "VR", "Multijugador", "Online",
            "Ajedrez", "Damas", "Monopoly", "Uno", "Jenga", "Scrabble", "Póker", "Blackjack", "Dominó", "Dados",
            "Escape Room", "Paintball", "Láser tag", "Arcade", "Pinball", "Ruleta", "Bingo", "Lotería"
        ]
    },
    "marcas": {
        name: "Marcas",
        icon: "™️",
        words: [
            "Apple", "Google", "Microsoft", "Amazon", "Facebook", "Samsung", "Nike", "Adidas", "Coca-Cola", "Pepsi",
            "McDonald's", "Burger King", "Starbucks", "Netflix", "Spotify", "Disney", "Toyota", "Mercedes-Benz", "BMW", "Tesla",
            "Gucci", "Louis Vuitton", "Chanel", "Zara", "H&M", "IKEA", "Lego", "Nintendo", "Sony", "LinkedIn",
            "Twitter", "Instagram", "TikTok", "WhatsApp", "YouTube", "Uber", "Airbnb", "PayPal", "Visa", "Mastercard"
        ]
    },
    "moda-ropa": {
        name: "Moda y ropa",
        icon: "👗",
        words: [
            "Vestido", "Camisa", "Pantalón", "Jeans", "Falda", "Chaqueta", "Abrigo", "Suéter", "Camiseta", "Blusa",
            "Zapatos", "Zapatillas", "Tacones", "Botas", "Sandalias", "Sombrero", "Gorra", "Bufanda", "Guantes", "Cinturón",
            "Reloj", "Collar", "Pulsera", "Anillo", "Aretes", "Bolso", "Mochila", "Billetera", "Gafas de sol", "Corbata",
            "Bikini", "Traje de baño", "Pijama", "Ropa interior", "Calcetines", "Traje", "Smoking", "Vestido de novia"
        ]
    },
    "mundo-lugares": {
        name: "Mundo y lugares",
        icon: "🌍",
        words: [
            "París", "Londres", "Nueva York", "Tokio", "Roma", "Barcelona", "Dubái", "Sídney", "Río de Janeiro", "Buenos Aires",
            "Torre Eiffel", "Big Ben", "Estatua de la Libertad", "Coliseo", "Machu Picchu", "Pirámides de Egipto", "Gran Muralla China",
            "Océano Pacífico", "Mar Mediterráneo", "Amazonas", "Everest", "Sahara", "Gran Cañón", "Niágara", "Aurora Boreal",
            "Europa", "Asia", "América", "África", "Oceanía", "Antártida", "Caribe", "Alpes", "Himalaya", "Polo Norte"
        ]
    },
    "musica": {
        name: "Música",
        icon: "🎵",
        words: [
            "Guitarra", "Piano", "Batería", "Violín", "Saxofón", "Trompeta", "Flauta", "Bajo", "Arpa", "Acordeón",
            "Rock", "Pop", "Jazz", "Reggaetón", "Hip Hop", "Clásica", "Electrónica", "Salsa", "Cumbia", "Bachata",
            "Concierto", "Festival", "Karaoke", "DJ", "Micrófono", "Amplificador", "Álbum", "Canción", "Letra", "Melodía",
            "Spotify", "YouTube Music", "Disco de oro", "Grammy", "Billboard", "Radio", "Podcast", "Auriculares"
        ]
    },
    "personajes": {
        name: "Personajes",
        icon: "🎭",
        words: [
            "Mickey Mouse", "Bugs Bunny", "Tom y Jerry", "Scooby-Doo", "Bob Esponja", "Patricio", "Shrek", "Donkey",
            "Elsa", "Anna", "Simba", "Woody", "Buzz Lightyear", "Nemo", "Dory", "Minions", "Grinch", "Olaf",
            "Homer Simpson", "Bart Simpson", "Peter Griffin", "Rick y Morty", "Finn", "Jake", "Mordecai", "Rigby",
            "Hello Kitty", "Garfield", "Snoopy", "Charlie Brown", "Winnie the Pooh", "Peppa Pig", "Dora", "Diego"
        ]
    },
    "tecnologia": {
        name: "Tecnología",
        icon: "💻",
        words: [
            "Computadora", "Laptop", "Smartphone", "Tablet", "Smartwatch", "Auriculares", "Cámara", "Drone", "Robot", "IA",
            "Internet", "WiFi", "Bluetooth", "USB", "HDMI", "Batería", "Cargador", "Pantalla", "Teclado", "Mouse",
            "Software", "Hardware", "App", "Sistema operativo", "Navegador", "Buscador", "Redes sociales", "Cloud", "Servidor",
            "Programación", "Código", "Algoritmo", "Hacker", "Ciberseguridad", "Realidad virtual", "5G", "Bitcoin", "Blockchain"
        ]
    },
    "trabajos-oficios": {
        name: "Trabajos y oficios",
        icon: "👷",
        words: [
            "Médico", "Enfermera", "Abogado", "Ingeniero", "Arquitecto", "Profesor", "Chef", "Policía", "Bombero", "Piloto",
            "Científico", "Periodista", "Fotógrafo", "Diseñador", "Programador", "Contador", "Electricista", "Plomero", "Carpintero", "Mecánico",
            "Dentista", "Veterinario", "Psicólogo", "Farmacéutico", "Economista", "Actor", "Músico", "Atleta", "Modelo", "Influencer",
            "Empresario", "Político", "Militar", "Astronauta", "Escritor", "Artista", "Agricultor", "Pescador", "Chef", "Barista"
        ]
    },
    "transportes": {
        name: "Transportes",
        icon: "🚗",
        words: [
            "Auto", "Camión", "Motocicleta", "Bicicleta", "Autobús", "Taxi", "Uber", "Tren", "Metro", "Tranvía",
            "Avión", "Helicóptero", "Barco", "Crucero", "Yate", "Velero", "Submarino", "Cohete", "Nave espacial",
            "Ambulancia", "Camión de bomberos", "Patrulla", "Limusina", "Jeep", "Todoterreno", "Descapotable", "Deportivo",
            "Patineta", "Patines", "Scooter", "Segway", "Globo aerostático", "Paracaídas", "Teleférico", "Funicular"
        ]
    },
    "verano": {
        name: "Verano",
        icon: "☀️",
        words: [
            "Playa", "Mar", "Océano", "Olas", "Arena", "Concha", "Cangrejo", "Estrella de mar", "Coral", "Palmera",
            "Sol", "Bronceado", "Protector solar", "Sombrilla", "Toalla", "Bikini", "Traje de baño", "Chanclas", "Gafas de sol",
            "Helado", "Sandía", "Limonada", "Piscina", "Flotador", "Snorkel", "Buceo", "Surf", "Kayak", "Jet ski",
            "Camping", "Fogata", "Barbacoa", "Vacaciones", "Festival", "Feria", "Parque acuático", "Hamaca", "Siesta"
        ]
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PACKAGES_DATA;
}
