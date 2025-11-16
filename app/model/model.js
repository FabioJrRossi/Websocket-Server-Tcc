/*
 * File:   model.js
 * Author: Fabio Jr. Rossi.
 *
 * File with data model for the project without database.
 */

// Object of data.
let controlSchema = {
  clientId: "Root",
  relayFall: false,
  relayFilter: false,
  relayHydro: false,
  relayHot: false,
  rgbColor: 1,
  rgbStrobe: false,
  sensorOne: 0,
  sensorTwo: 0,
};

// Exporting the data model.
module.exports = controlSchema;
