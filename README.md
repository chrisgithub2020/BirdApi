**API FOR MANAGING SPECIES OF BIRD**\
*To create a bird*\
   [*] Endpoint: createBird \
   [*] Body: details about the bird\

*To update bird Details*\
   [*] Endpoint: updateBird\
   [*] data: {filter: {id: "secretId"}, update: {update to be made}}\

*To get details of a specific bird*\
   [*] Endpoint: getBirdDetails/:id \
   This takes a path parameter and used to fetch the details of the bird with that id\

*To delete a bird*\
   [*] Endpoint: deleteBird/:id \
   This takes a path parameter (id), uniquely identifies a bird and deletes that particular bird\
