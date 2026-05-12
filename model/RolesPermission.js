const mongoose = require("mongoose");

const PermissionRoleSchema = mongoose.Schema(
  {
    permissionId: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: "Permission",
      required: true,
    },
    roleId: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: "Role",
    },
    userId: {
      type: mongoose.SchemaTypes.ObjectId,
    },
    // to prevent deletion of roles & permission in admin
    canDel: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const PermissionRole = mongoose.model(
  "RolesPermission",
  PermissionRoleSchema,
  "roles_permission"
);

module.exports = PermissionRole;
