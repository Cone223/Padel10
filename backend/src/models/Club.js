// backend/src/models/Club.js - NUEVO ARCHIVO
const clubSchema = new mongoose.Schema({
  name: { type: String, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subdomain: { type: String, unique: true }, // ej: "mi-club.padelfinder.com"
  branding: {
    logo: String,
    primaryColor: { type: String, default: '#16a34a' },
    secondaryColor: String
  },
  settings: {
    timeSlotDuration: { type: Number, default: 60 }, // minutos
    maxBookingDays: { type: Number, default: 30 },
    cancellationPolicy: { type: String, default: '2h' }
  },
  paymentSettings: {
    mercadopagoAccessToken: String,
    comissionPercentage: { type: Number, default: 0 }
  },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });