const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Datos en memoria para desarrollo
const users = [
  {
    id: '1',
    name: 'Usuario Demo',
    email: 'demo@padelfinder.com',
    role: 'user'
  }
];

const courts = [
  {
    id: '1',
    name: 'Pádel Center Buenos Aires',
    description: 'Canchas profesionales de pádel con iluminación LED y vestuarios completos. Ideal para partidos nocturnos.',
    address: {
      street: 'Av. Corrientes 1234',
      city: 'Buenos Aires',
      state: 'CABA'
    },
    pricePerHour: 2500,
    facilities: ['vestuarios', 'duchas', 'bar', 'iluminacion', 'parking', 'wifi'],
    courtType: 'cristal',
    operatingHours: {
      open: '08:00',
      close: '23:00'
    },
    rating: 4.5,
    images: ['/demo/court1.jpg'],
    isActive: true
  },
  {
    id: '2',
    name: 'Pádel Premium Palermo',
    description: 'Canchas de última generación en el corazón de Palermo. Superficie de hormigón poroso.',
    address: {
      street: 'Av. Santa Fe 3256', 
      city: 'Buenos Aires',
      state: 'CABA'
    },
    pricePerHour: 3000,
    facilities: ['vestuarios', 'duchas', 'bar', 'iluminacion', 'parking'],
    courtType: 'hormigon',
    operatingHours: {
      open: '07:00',
      close: '24:00'
    },
    rating: 4.8,
    images: ['/demo/court2.jpg'],
    isActive: true
  },
  {
    id: '3',
    name: 'Pádel Club Núñez',
    description: 'Club exclusivo con canchas de césped artificial. Experiencia premium.',
    address: {
      street: 'Av. Libertador 4890',
      city: 'Buenos Aires', 
      state: 'CABA'
    },
    pricePerHour: 3500,
    facilities: ['vestuarios', 'duchas', 'bar', 'restaurant', 'parking', 'wifi'],
    courtType: 'cesped artificial',
    operatingHours: {
      open: '06:00',
      close: '22:00'
    },
    rating: 4.9,
    images: ['/demo/court3.jpg'],
    isActive: true
  }
];

const tournaments = [
  {
    id: '1',
    name: 'Torneo Inaugural PádelFinder',
    description: 'Primer torneo oficial de PádelFinder. ¡Gran premio en efectivo!',
    startDate: '2024-12-15T10:00:00',
    endDate: '2024-12-15T18:00:00',
    registrationDeadline: '2024-12-10T23:59:59',
    category: 'intermedio',
    entryFee: 5000,
    prize: 'Trofeo + $50,000 en premios',
    court: courts[0],
    currentParticipants: 15,
    maxParticipants: 32,
    isActive: true
  },
  {
    id: '2', 
    name: 'Copa Principiantes 2024',
    description: 'Torneo exclusivo para jugadores principiantes. Ambiente amigable.',
    startDate: '2024-12-20T09:00:00',
    endDate: '2024-12-20T17:00:00',
    registrationDeadline: '2024-12-15T23:59:59',
    category: 'principiante',
    entryFee: 3000,
    prize: 'Medallas y paletas profesionales',
    court: courts[1],
    currentParticipants: 8,
    maxParticipants: 16,
    isActive: true
  },
  {
    id: '3',
    name: 'Torneo Avanzado Premium',
    description: 'Para jugadores experimentados. Nivel competitivo alto.',
    startDate: '2024-12-22T08:00:00',
    endDate: '2024-12-22T20:00:00', 
    registrationDeadline: '2024-12-17T23:59:59',
    category: 'avanzado',
    entryFee: 8000,
    prize: 'Trofeo + $100,000 + Sponsors',
    court: courts[2],
    currentParticipants: 12,
    maxParticipants: 24,
    isActive: true
  }
];

// ===== RUTAS DE LA API =====

// Ruta principal
app.get('/api', (req, res) => {
  res.json({ 
    message: '🎾 ¡Bienvenido a PadelFinder API!',
    version: '1.0.0',
    status: 'active',
    mode: 'development (sin base de datos)'
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    server: 'running',
    timestamp: new Date().toISOString()
  });
});

// ===== AUTENTICACIÓN =====
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  
  if (!name || !email || !password) {
    return res.status(400).json({
      status: 'error',
      message: 'Nombre, email y contraseña son requeridos'
    });
  }

  const newUser = {
    id: String(users.length + 1),
    name,
    email,
    role: 'user',
    createdAt: new Date().toISOString()
  };

  users.push(newUser);

  res.status(201).json({
    status: 'success',
    message: 'Usuario registrado exitosamente',
    token: 'demo-jwt-token-' + Date.now(),
    data: {
      user: newUser
    }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      status: 'error',
      message: 'Email y contraseña son requeridos'
    });
  }

  // Usuario demo - en producción validaríamos contra base de datos
  const user = {
    id: '1',
    name: 'Usuario Demo',
    email: email,
    role: 'user'
  };

  res.json({
    status: 'success',
    message: 'Login exitoso',
    token: 'demo-jwt-token-12345',
    data: {
      user
    }
  });
});

app.get('/api/auth/profile', (req, res) => {
  // Simulamos autenticación con token
  const user = {
    id: '1',
    name: 'Usuario Demo',
    email: 'demo@padelfinder.com',
    role: 'user',
    phone: '+54 11 1234-5678'
  };

  res.json({
    status: 'success',
    data: {
      user
    }
  });
});

// ===== CANCHAS =====
app.get('/api/courts', (req, res) => {
  const { city, minPrice, maxPrice, courtType } = req.query;
  
  let filteredCourts = courts.filter(court => court.isActive);

  // Filtros
  if (city) {
    filteredCourts = filteredCourts.filter(court => 
      court.address.city.toLowerCase().includes(city.toLowerCase())
    );
  }

  if (minPrice) {
    filteredCourts = filteredCourts.filter(court => 
      court.pricePerHour >= parseInt(minPrice)
    );
  }

  if (maxPrice) {
    filteredCourts = filteredCourts.filter(court => 
      court.pricePerHour <= parseInt(maxPrice)
    );
  }

  if (courtType) {
    filteredCourts = filteredCourts.filter(court => 
      court.courtType === courtType
    );
  }

  res.json({
    status: 'success',
    results: filteredCourts.length,
    data: {
      courts: filteredCourts
    }
  });
});

app.get('/api/courts/:id', (req, res) => {
  const court = courts.find(c => c.id === req.params.id);
  
  if (!court) {
    return res.status(404).json({
      status: 'error',
      message: 'Cancha no encontrada'
    });
  }

  res.json({
    status: 'success',
    data: {
      court
    }
  });
});

// ===== TORNEOS =====
app.get('/api/tournaments', (req, res) => {
  const { category } = req.query;
  
  let filteredTournaments = tournaments.filter(t => t.isActive);

  if (category) {
    filteredTournaments = filteredTournaments.filter(t => 
      t.category === category
    );
  }

  res.json({
    status: 'success',
    results: filteredTournaments.length,
    data: {
      tournaments: filteredTournaments
    }
  });
});

app.get('/api/tournaments/:id', (req, res) => {
  const tournament = tournaments.find(t => t.id === req.params.id);
  
  if (!tournament) {
    return res.status(404).json({
      status: 'error',
      message: 'Torneo no encontrado'
    });
  }

  res.json({
    status: 'success',
    data: {
      tournament
    }
  });
});

// ===== RESERVAS =====
app.post('/api/bookings', (req, res) => {
  const { courtId, date, startTime, duration } = req.body;

  const court = courts.find(c => c.id === courtId);
  if (!court) {
    return res.status(404).json({
      status: 'error',
      message: 'Cancha no encontrada'
    });
  }

  const booking = {
    id: 'booking-' + Date.now(),
    court,
    date,
    startTime,
    duration,
    totalPrice: court.pricePerHour * (duration / 60),
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };

  res.status(201).json({
    status: 'success',
    message: 'Reserva creada exitosamente',
    data: {
      booking
    }
  });
});

// Manejo de errores 404
app.use('*', (req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Ruta no encontrada'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log('🎉 ==========================================');
  console.log('🎾   PADELFINDER BACKEND - EJECUTÁNDOSE');
  console.log('🎉 ==========================================');
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`🔧 Modo: Desarrollo (sin base de datos)`);
  console.log(`📊 Datos: ${courts.length} canchas, ${tournaments.length} torneos`);
  console.log('✅ ¡Backend listo para usar!');
  console.log('');
  console.log('🔗 Rutas disponibles:');
  console.log(`   📍 http://localhost:${PORT}/api`);
  console.log(`   🏟️  http://localhost:${PORT}/api/courts`);
  console.log(`   🎾 http://localhost:${PORT}/api/tournaments`);
  console.log(`   👤 http://localhost:${PORT}/api/auth/login`);
  console.log('🎉 ==========================================');
  
});
app.use('/api/dashboard', require('./routes/dashboardRoutes'));

app.use('/api/tournaments', require('./routes/tournamentRoutes'));