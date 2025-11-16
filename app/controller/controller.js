/*
 * File:   controller.js
 * Author: Fabio Jr. Rossi.
 *
 * File with functions needed to manipulate the data.
 */

const boardModel = require("../model/model.js"); // Import data model.

// This function return a json string format of the stored data.
exports.findAll = () => {
  const value = `{"clientId":"${boardModel.clientId}","relayFall":${boardModel.relayFall},"relayFilter":${boardModel.relayFilter},
                  "relayHydro":${boardModel.relayHydro},"relayHot":${boardModel.relayHot},"rgbColor":${boardModel.rgbColor},
                  "rgbStrobe":${boardModel.rgbStrobe},"sensorOne":${boardModel.sensorOne},"sensorTwo":${boardModel.sensorTwo}}`;
  return value;
};

// This function convert json data received from client and store them in the model variables.
exports.convertJson = (data) => {
  const json = JSON.parse(data); // Convert data to json object.
  if (json.hasOwnProperty("clientId")) {
    // If have this property in the json object.
    boardModel.clientId = json.clientId; // Store clientId data json to the clientId model variable.
  } // The same below, using other variables.
  if (json.hasOwnProperty("relayFall")) {
    boardModel.relayFall = json.relayFall;
  }
  if (json.hasOwnProperty("relayFilter")) {
    boardModel.relayFilter = json.relayFilter;
  }
  if (json.hasOwnProperty("relayHydro")) {
    boardModel.relayHydro = json.relayHydro;
  }
  if (json.hasOwnProperty("relayHot")) {
    boardModel.relayHot = json.relayHot;
  }
  if (json.hasOwnProperty("rgbColor")) {
    boardModel.rgbColor = json.rgbColor;
  }
  if (json.hasOwnProperty("rgbStrobe")) {
    boardModel.rgbStrobe = json.rgbStrobe;
  }
  if (json.hasOwnProperty("sensorOne")) {
    boardModel.sensorOne = json.sensorOne;
  }
  if (json.hasOwnProperty("sensorTwo")) {
    boardModel.sensorTwo = json.sensorTwo;
  }
};
