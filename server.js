var http = require("http");
var fs = require("fs");
var path = require("path");

var port = process.env.PORT || 8000;
var root = __dirname;
var types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml"
};

function send(response, status, body, type) {
  response.writeHead(status, {
    "Content-Type": type || "text/plain; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(body);
}

http.createServer(function(request, response) {
  var cleanUrl = decodeURIComponent(request.url.split("?")[0]);
  var filePath = cleanUrl === "/" ? "index.html" : cleanUrl.replace(/^\/+/, "");
  var absolute = path.resolve(root, filePath);

  if (absolute.indexOf(root) !== 0) {
    send(response, 403, "Forbidden");
    return;
  }

  fs.readFile(absolute, function(error, data) {
    if (error) {
      send(response, 404, "Not found");
      return;
    }
    send(response, 200, data, types[path.extname(absolute)] || "application/octet-stream");
  });
}).listen(port, "127.0.0.1", function() {
  console.log("InsureTwin demo running at http://127.0.0.1:" + port);
});
