"use strict";

const {StatusCodes, ReasonPhrases} = require("http-status-codes");

/**
 * AppError encapsula los errores de negocio lanzados por los servicios
 * Incluye el código Http que debe de propagarse al controlador
 */

class  AppError extends Error {

   /**
    * 
    * @param {string} message 
    * @param {number} statusCode 
    * @param {Error} originalError 
    */
    constructor(
        message = ReasonPhrases.INTERNAL_SERVER_ERROR,
        statusCode= StatusCodes.INTERNAL_SERVER_ERROR,
        originalError
    ) {
        super(message);
        this.name="AppError";
        this.statusCode =statusCode;
        this.originalError = originalError;
    }
}

module.exports= AppError;