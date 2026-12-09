const express = require("express");
const roleAssignRoute = express.Router();

const {
    getRoleAssign,
    addRoleAssign,
    deleteRoleAssign,
    updateRoleAssign
} = require("./roleAssign.controller");

const roleAssignValidation = require("./roleAssign.validation");

roleAssignRoute.get("/viewroleassign", getRoleAssign);

roleAssignRoute.post("/addroleassign", roleAssignValidation, addRoleAssign);

roleAssignRoute.delete("/deleteroleassign/:user_id/:role_id", deleteRoleAssign);

roleAssignRoute.patch("/updateroleassign/:user_id/:role_id", roleAssignValidation, updateRoleAssign);

module.exports = roleAssignRoute;