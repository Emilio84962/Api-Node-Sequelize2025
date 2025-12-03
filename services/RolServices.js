"use strict";

const bcrypt = require("bcrypt");
const {StatusCodes} = require("http-status-codes");

const AppError = require("./AppError");

const {Rol} = require("../models");

class RolServices{
    /**
     * Obtiene  la lista completa de usuarios
     * @returns {Promise<Array>}
     */
    async list(){
        return Rol.findAll({order: ["id"]});
    }

     /***
     * busca un rol  por id
     * @param {number|string} id
     * @returns {Promise<Object>} 
     */


     async getById(id){
        const rol = await Rol.findByPk(id);
        if(!rol){
            throw new AppError("Rol no encontrado", StatusCodes.NOT_FOUND);
        }
        return rol;


    }


    

}