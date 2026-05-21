import mongoose from 'mongoose';
import McDonalds from '../models/mcdonalds.model.js';

const getAllMcDonaldsCompanies = async (req, res) => {
  try {
    const registros = await McDonalds.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: registros.length,
      data: registros
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error al obtener los registros de McDonald\'s'
    });
  }
};

const getMcDonaldsCompanyById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID invalido'
      });
    }

    const registro = await McDonalds.findById(id);

    if (!registro) {
      return res.status(404).json({
        success: false,
        message: 'Registro de McDonald\'s no encontrado'
      });
    }

    return res.status(200).json({
      success: true,
      data: registro
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error al obtener el registro de McDonald\'s'
    });
  }
};

const postMcDonaldsCompany = async (req, res) => {
  try {
    const nuevoRegistro = new McDonalds(req.body);
    const registroGuardado = await nuevoRegistro.save();

    return res.status(201).json({
      success: true,
      message: 'Registro de McDonald\'s creado correctamente',
      data: registroGuardado
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Error de validacion',
        errors: Object.values(error.errors).map((err) => err.message)
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Error al crear el registro de McDonald\'s'
    });
  }
};

const putMcDonaldsCompany = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID invalido'
      });
    }

    const registroActualizado = await McDonalds.findByIdAndUpdate(
      id,
      req.body,
      {
        returnDocument: 'after',
        runValidators: true
      }
    );

    if (!registroActualizado) {
      return res.status(404).json({
        success: false,
        message: 'Registro de McDonald\'s no encontrado'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Registro de McDonald\'s actualizado correctamente',
      data: registroActualizado
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Error de validacion',
        errors: Object.values(error.errors).map((err) => err.message)
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Error al actualizar el registro de McDonald\'s'
    });
  }
};

const deleteMcDonaldsCompany = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID invalido'
      });
    }

    const registroEliminado = await McDonalds.findByIdAndDelete(id);

    if (!registroEliminado) {
      return res.status(404).json({
        success: false,
        message: 'Registro de McDonald\'s no encontrado'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Registro de McDonald\'s eliminado correctamente',
      data: registroEliminado
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error al eliminar el registro de McDonald\'s'
    });
  }
};

const getMcDonaldsCompaniesByCountry = async (req, res) => {
  try {
    const { pais } = req.params;

    const registros = await McDonalds.find({
      pais: { $regex: pais, $options: 'i' }
    });

    return res.status(200).json({
      success: true,
      count: registros.length,
      data: registros
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error al filtrar registros de McDonald\'s por pais'
    });
  }
};

export {
  getAllMcDonaldsCompanies,
  getMcDonaldsCompanyById,
  postMcDonaldsCompany,
  putMcDonaldsCompany,
  deleteMcDonaldsCompany,
  getMcDonaldsCompaniesByCountry
};