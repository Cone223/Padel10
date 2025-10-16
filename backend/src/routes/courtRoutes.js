const express = require('express');
const {
  getAllCourts,
  getNearbyCourts,
  getCourt,
  createCourt,
  updateCourt,
  deleteCourt,
  addReview,
  getMyCourts,
  getCourtAvailability
} = require('../controllers/courtController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

// Rutas públicas
router.get('/', getAllCourts);
router.get('/nearby', getNearbyCourts);
router.get('/:id', getCourt);
router.get('/:id/availability', getCourtAvailability);

// Todas las rutas debajo de esta línea están protegidas
router.use(protect);

router.get('/my-courts', restrictTo('owner', 'admin'), getMyCourts);
router.post('/', restrictTo('owner', 'admin'), createCourt);
router.patch('/:id', restrictTo('owner', 'admin'), updateCourt);
router.delete('/:id', restrictTo('owner', 'admin'), deleteCourt);
router.post('/:id/reviews', addReview);

module.exports = router;