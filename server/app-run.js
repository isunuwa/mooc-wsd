import app from "./app.js";

Deno.serve(app.fetch);

// $ curl -H "Database-Token: 9e814b0c-d88" https://database.cs.aalto.fi/api/databases
// {"database":"db6a431526836d41","username":"db6a431526836d41","password":"db9e22cbc051ef4e"}
