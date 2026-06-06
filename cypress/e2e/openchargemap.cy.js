const poiSchema = {
  "title": "POI Schema",
  "type": "array",
  "items": {
    "type": "object",
    "required": [
      "IsRecentlyVerified",
      "DateLastVerified",
      "ID",
      "UUID",
      "DataProviderID",
      "OperatorID",
      "UsageTypeID",
      "UsageCost",
      "AddressInfo",
      "Connections",
      "NumberOfPoints",
      "StatusTypeID",
      "DateLastStatusUpdate",
      "DataQualityLevel",
      "DateCreated",
      "SubmissionStatusTypeID"
    ],
    "properties": {
      "IsRecentlyVerified": { "type": "boolean" },
      "DateLastVerified": { "type": "string", "format": "date-time" },
      "ID": { "type": "integer" },
      "UUID": { "type": "string" },
      "DataProviderID": { "type": "integer" },
      "OperatorID": { "type": "integer" },
      "UsageTypeID": { "type": "integer" },
      "UsageCost": { "type": "string" },
      "AddressInfo": {
        "type": "object",
        "required": [
          "ID",
          "Title",
          "AddressLine1",
          "Town",
          "StateOrProvince",
          "Postcode",
          "CountryID",
          "Latitude",
          "Longitude",
          "DistanceUnit"
        ],
        "properties": {
          "ID": { "type": "integer" },
          "Title": { "type": "string" },
          "AddressLine1": { "type": "string" },
          "Town": { "type": "string" },
          "StateOrProvince": { "type": "string" },
          "Postcode": { "type": "string" },
          "CountryID": { "type": "integer" },
          "Latitude": { "type": "number" },
          "Longitude": { "type": "number" },
          "DistanceUnit": { "type": "integer" }
        }
      },
      "Connections": {
        "type": "array",
        "items": {
          "type": "object",
          "required": [
            "ID",
            "ConnectionTypeID",
            "StatusTypeID",
            "LevelID",
            "PowerKW",
            "CurrentTypeID",
            "Quantity"
          ],
          "properties": {
            "ID": { "type": "integer" },
            "ConnectionTypeID": { "type": "integer" },
            "StatusTypeID": { "type": "integer" },
            "LevelID": { "type": "integer" },
            "PowerKW": { "type": "integer" },
            "CurrentTypeID": { "type": "integer" },
            "Quantity": { "type": "integer" },
            "Comments": { "type": "string" }
          }
        }
      },
      "NumberOfPoints": { "type": "integer" },
      "StatusTypeID": { "type": "integer" },
      "DateLastStatusUpdate": { "type": "string", "format": "date-time" },
      "DataQualityLevel": { "type": "integer" },
      "DateCreated": { "type": "string", "format": "date-time" },
      "SubmissionStatusTypeID": { "type": "integer" }
    }
  }
};
const referencedataSchema = {
  "title": "schema for referencedata endpoint",
  "type": "object",
  "required": [
    "ChargerTypes",
    "ConnectionTypes"
  ],
  "properties": {
    "ChargerTypes": {
      "type": "array",
      "items": {
        "type": "object",
        "required": [
          "ID",
          "Title",
          "IsFastChargeCapable"
        ],
        "properties": {
          "ID": {
            "type": "integer"
          },
          "Title": {
            "type": "string"
          },
          "IsFastChargeCapable": {
            "type": "boolean"
          },
          "Comments": {
            "type": "string"
          }
        }
      }
    },
    "ConnectionTypes": {
      "type": "array",
      "items": {
        "type": "object",
        "required": [
          "ID",
          "Title"
        ],
        "properties": {
          "ID": {
            "type": "integer"
          },
          "Title": {
            "type": "string"
          },
          "FormalName": {
            "type": "string"
          },
          "IsDiscontinued": {
            "type": "boolean"
          },
          "IsObsolete": {
            "type": "boolean"
          }
        }
      }
    }
  }
};
const DOMAIN = "https://api.openchargemap.io/v3";
const KEY = "55e61207-0276-4297-bd9d-695177178c69";

context("openchargemap tests", () => {
  it("Test cases for openchargemap API", () => {
    cy.request("GET", DOMAIN+"/poi/?key="+KEY+"&verbose=false&output=json&maxresults=500&compact=true&boundingbox=(-31.399970522242057,-64.32412511045787),(-31.32122605839865,-64.22105962924442)").then((response) => {
      expect(response.status).to.eq(200)
      expect(response.duration).to.be.lessThan(1000)
      expect(response.body).to.be.jsonSchema(poiSchema);
    })
    cy.request("GET", DOMAIN+"/referencedata/?key="+KEY+"&output=json&verbose=false&compact=true").then((response) => {
      expect(response.status).to.eq(200)
      expect(response.duration).to.be.lessThan(1000)
      expect(response.body).to.be.jsonSchema(referencedataSchema);
    })
  })
})