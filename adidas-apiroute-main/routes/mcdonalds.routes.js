import { Router } from 'express';
import {
  getAllMcDonaldsCompanies,
  getMcDonaldsCompanyById,
  postMcDonaldsCompany,
  putMcDonaldsCompany,
  deleteMcDonaldsCompany,
  getMcDonaldsCompaniesByCountry
} from '../controllers/mcdonalds.controllers.js';

const router = Router();

router.get('/', getAllMcDonaldsCompanies);
router.post('/', postMcDonaldsCompany);
router.get('/pais/:pais', getMcDonaldsCompaniesByCountry);
router.get('/:id', getMcDonaldsCompanyById);
router.put('/:id', putMcDonaldsCompany);
router.delete('/:id', deleteMcDonaldsCompany);

export default router;