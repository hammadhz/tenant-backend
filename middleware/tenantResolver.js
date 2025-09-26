export function tenantResolver(req, res, next) {
  const host = req.headers.host; // e.g. pizzahut.localhost:3000
  const tenant = host.split(".")[0]; // pizzahut
  req.tenant = tenant;
  next();
}
