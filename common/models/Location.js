const {DataTypes} = require('sequelize');

const locationModel = {
    address_id: {
        type: DataTypes.NUMBER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    address: {
        type: DataTypes.STRING,
        allowNull: false
    },
    status: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    is_deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    cretead_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    updated_at: {
        type: DataTypes.DATE
    }
}

module.exports = {
  initialize: (sequelize) => {
    this.model = sequelize.define("location", locationModel);
  },

  createLocation: (location) => {
    return this.model.create(location);
  },

  updateLocation: (location) => {
    return this.model.update(location)
  }
};