const mongoose = require('mongoose');
const RoleSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    code: {
      type: String,
      required: true,
    },
    weight: {
      type: Number,
      required: true,
    },
    description: {
      type: String
    },
    // Key use for can Delete validation. It will be default false.
    canDel:{
      type:Boolean,
      default:true,
      required:true,
      alias: 'canDelete'
    },
    isUnq: {
      type: Boolean,
      default: false,
      alias: 'isUnique'
    },
    deletedAt:{
      type:Date,
    }
  },
  {
    timestamps: true,
  }
);

const Role = mongoose.model('role', RoleSchema,'role');

module.exports = Role;
